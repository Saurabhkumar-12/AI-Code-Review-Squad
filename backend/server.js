import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Import specialized agents
import { analyzeSecurity } from './agents/securityAgent.js';
import { analyzeStyle } from './agents/styleAgent.js';
import { analyzeTestCoverage } from './agents/testCoverageAgent.js';
import { analyzeArchitecture } from './agents/architectureAgent.js';
// Import lead orchestrator
import { consolidateReviews } from './agents/orchestratorAgent.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ESM Helpers for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Support larger diff inputs

// API: Code review endpoint
app.post('/api/review', async (req, res) => {
  const { diff, repoContext } = req.body;

  if (!diff || typeof diff !== 'string' || diff.trim() === '') {
    return res.status(400).json({ error: 'A non-empty git diff string is required.' });
  }

  console.log(`[Server] Received code review request. Diff length: ${diff.length} characters.`);

  // Wrapper function to invoke agents concurrently with safety catches
  const runAgentSafe = async (name, agentFunction) => {
    try {
      console.log(`[Server] Starting ${name} Agent scan...`);
      const result = await agentFunction(diff, repoContext || '');
      console.log(`[Server] Completed ${name} Agent scan. Findings: ${result.findings?.length || 0}`);
      return { agent: name, findings: result.findings || [] };
    } catch (error) {
      console.error(`[Server] Error in ${name} Agent:`, error.message);
      // Fallback: return empty findings to ensure overall request does not fail
      return { agent: name, findings: [] };
    }
  };

  try {
    // 1. Run the 4 specialized agents concurrently using Promise.all
    const agentsResults = await Promise.all([
      runAgentSafe('Security', analyzeSecurity),
      runAgentSafe('Style', analyzeStyle),
      runAgentSafe('Test Coverage', analyzeTestCoverage),
      runAgentSafe('Architecture', analyzeArchitecture),
    ]);

    // 2. Consolidate results via the Orchestrator agent
    console.log('[Server] Concurrently fetched all agent reviews. Merging via Orchestrator...');
    const mergedReview = await consolidateReviews(agentsResults);
    console.log('[Server] Consolidation complete. Sending response.');

    // 3. Return consolidated review
    return res.json(mergedReview);

  } catch (error) {
    console.error('[Server] Critical error in review orchestration:', error);
    return res.status(500).json({ error: 'Internal server error while orchestrating reviews.' });
  }
});

// Serve frontend static assets in production/unified mode
const frontendDistPath = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDistPath)) {
  console.log(`[Server] Serving static frontend files from ${frontendDistPath}`);
  app.use(express.static(frontendDistPath));

  // Fallback to index.html for SPA routing
  app.get('*', (req, res, next) => {
    // Exclude /api routes from static fallback
    if (req.path.startsWith('/api/')) {
      return next();
    }
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
} else {
  console.warn(`[Server] Warning: Frontend build folder not found at '${frontendDistPath}'. Serving API only.`);
}

// Start the server
app.listen(PORT, () => {
  console.log(`[Server] AI Code Review Squad API running at http://localhost:${PORT}`);
});
