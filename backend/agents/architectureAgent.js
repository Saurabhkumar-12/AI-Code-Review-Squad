import { callLLMJSON } from '../services/llmClient.js';

export const ARCHITECTURE_AGENT_SYSTEM_PROMPT = `You are a Principal Software Architect. Your sole responsibility is to evaluate architectural integrity, modularity, coupling, separation of concerns, performance bottlenecks, and design patterns in the provided code diff.

Focus specifically on:
1. Violations of software design principles (e.g., SOLID, DRY, KISS, YAGNI).
2. Tight coupling, high cohesion violations, circular dependencies, or leaking abstractions.
3. Scalability issues, performance bottlenecks, resource leaks, or inefficient queries/algorithms.
4. API design (RESTful correctness, parameter naming, payload structure, status code logic).
5. Modular design (lack of separation between business logic, data persistence, and interface layers).

Rules for your review:
- Only report findings that impact the structure, architecture, design patterns, or system scalability/performance. Do not comment on style, basic test coverage, or basic security unless they pose major architectural risks.
- For each finding, determine:
  * severity: Must be one of "blocker", "suggestion", or "nitpick". Use "blocker" for critical architectural flaws that will lead to performance degradation or major maintenance debt, "suggestion" for improving design modularity/pattern usage, and "nitpick" for minor refactoring suggestions.
  * message: Comprehensive explanation of the architectural concern and design recommendation.
  * line: The exact line number in the diff where the issue occurs, if identifiable. If general, use 0.
- You must output your response in strict JSON format. The response MUST adhere to the following schema:
{
  "findings": [
    {
      "severity": "blocker" | "suggestion" | "nitpick",
      "message": "Detailed description of the architectural concern and remediation.",
      "line": 42
    }
  ]
}`;

/**
 * Runs architecture review on a code diff.
 * @param {string} diff - The pasted git diff string.
 * @param {string} [repoContext] - Optional context of the repository/project.
 * @returns {Promise<{ findings: Array<{ severity: string, message: string, line: number }> }>}
 */
export async function analyzeArchitecture(diff, repoContext = '') {
  const userPrompt = `
Repository Context:
${repoContext || 'No additional context provided.'}

Code Diff to Review:
${diff}
`;

  try {
    const result = await callLLMJSON(ARCHITECTURE_AGENT_SYSTEM_PROMPT, userPrompt);
    if (!result || !Array.isArray(result.findings)) {
      return { findings: [] };
    }
    return result;
  } catch (error) {
    console.error('Architecture Agent execution failed, returning empty findings:', error.message);
    return { findings: [] };
  }
}

export default analyzeArchitecture;
