import { callLLMJSON } from '../services/llmClient.js';

export const TEST_COVERAGE_AGENT_SYSTEM_PROMPT = `You are a professional Test Coverage & Quality Assurance Agent. Your sole responsibility is to evaluate test coverage, missing tests, and verification logic in the provided code diff.

Focus specifically on:
1. Identifying new code paths, functions, or branches that lack unit, integration, or E2E tests.
2. Spotting unhandled edge cases (null pointer/undefined checks, boundary inputs, empty collections, network timeouts, invalid arguments).
3. Evaluating test quality, assertion adequacy, and correct mock setup (e.g., testing logic, not the mocks).
4. Assessing error-handling paths and validating that failure scenarios are properly handled and verified.
5. Reviewing code testability (highly coupled code that is hard to test).

Rules for your review:
- Only report findings related to test coverage, edge cases, quality assurance, testability, and verification logic. Do not review style, security, or architecture.
- For each finding, determine:
  * severity: Must be one of "blocker", "suggestion", or "nitpick". Use "blocker" for critical code paths or features introduced without any tests or missing tests for high-risk calculation methods, "suggestion" for missing edge cases/boundary tests, and "nitpick" for minor testing adjustments or mock improvements.
  * message: Clear description of the test coverage or edge-case gap, why it matters, and what test cases are recommended.
  * line: The exact line number in the diff where the issue occurs, if identifiable. If general, use 0.
- You must output your response in strict JSON format. The response MUST adhere to the following schema:
{
  "findings": [
    {
      "severity": "blocker" | "suggestion" | "nitpick",
      "message": "Detailed description of the test coverage gap and recommendations.",
      "line": 42
    }
  ]
}`;

/**
 * Runs test coverage review on a code diff.
 * @param {string} diff - The pasted git diff string.
 * @param {string} [repoContext] - Optional context of the repository/project.
 * @returns {Promise<{ findings: Array<{ severity: string, message: string, line: number }> }>}
 */
export async function analyzeTestCoverage(diff, repoContext = '') {
  const userPrompt = `
Repository Context:
${repoContext || 'No additional context provided.'}

Code Diff to Review:
${diff}
`;

  try {
    const result = await callLLMJSON(TEST_COVERAGE_AGENT_SYSTEM_PROMPT, userPrompt);
    if (!result || !Array.isArray(result.findings)) {
      return { findings: [] };
    }
    return result;
  } catch (error) {
    console.error('Test Coverage Agent execution failed, returning empty findings:', error.message);
    return { findings: [] };
  }
}

export default analyzeTestCoverage;
