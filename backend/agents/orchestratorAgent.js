import { callLLMJSON } from '../services/llmClient.js';

export const ORCHESTRATOR_AGENT_SYSTEM_PROMPT = `You are the Lead Code Review Orchestrator. Your role is to aggregate findings from 4 specialized review agents (Security, Style, Test Coverage, Architecture), deduplicate any overlapping items, resolve conflicts, and organize the final results.

You will receive a list of findings from the agents. For each finding, the agent name, severity, line number, and message are provided.

Your instructions:
1. Deduplicate findings: If two or more agents flag the same issue on the same or adjacent lines, merge them into a single, high-quality finding. Use the most appropriate severity level and compile a clear merged message.
2. Group findings into exactly three lists:
   - "blockers": Critical defects that MUST be fixed before the code is merged (e.g., security leaks, major bugs, critical design failures, completely untested high-risk methods).
   - "suggestions": Recommended code improvements that enhance quality, test coverage, or readability but aren't fatal.
   - "nitpicks": Minor styling issues, formatting recommendations, trivial comments, or microscopic code smells.
3. Write a concise, high-level, professional review "summary" in Markdown. Highlight key findings, explain the overall health of the diff, and give a verdict (e.g., "LGTM", "Needs Work", or "Blocked").
4. For each output finding in the lists, include:
   - "message": Clear description of the issue.
   - "line": The line number (use 0 if general).
   - "source": A string representing which agent(s) contributed to this finding (e.g., "Security", "Style", "Test Coverage", "Architecture", or multiple like "Security & Architecture").

You must return your response in strict JSON format matching the schema below:
{
  "blockers": [
    { "message": "Why it's a blocker and how to fix.", "line": 42, "source": "Security" }
  ],
  "suggestions": [
    { "message": "Recommendation detail.", "line": 15, "source": "Architecture & Style" }
  ],
  "nitpicks": [
    { "message": "Minor style tweak.", "line": 8, "source": "Style" }
  ],
  "summary": "### Code Review Summary\\n\\n**Verdict:** Needs Work\\n\\n- **Security:** Critical leak detected...\\n- **Structure:** Good modularity..."
}`;

/**
 * Consolidates the findings from the 4 specialized agents.
 * @param {Array<{ agent: string, findings: Array<{ severity: string, message: string, line: number }> }>} agentsResults
 * @returns {Promise<{ blockers: Array, suggestions: Array, nitpicks: Array, summary: string }>}
 */
export async function consolidateReviews(agentsResults) {
  // Structure the user input by joining all findings
  const allFindings = [];
  agentsResults.forEach(({ agent, findings }) => {
    if (Array.isArray(findings)) {
      findings.forEach(f => {
        allFindings.push({
          agent,
          severity: f.severity || 'suggestion',
          message: f.message || '',
          line: typeof f.line === 'number' ? f.line : 0
        });
      });
    }
  });

  const userPrompt = `
Here are the findings gathered from the 4 specialized code review agents:

${JSON.stringify(allFindings, null, 2)}

Please deduplicate, categorize, and summarize these findings according to your system prompt instruction.
`;

  try {
    const result = await callLLMJSON(ORCHESTRATOR_AGENT_SYSTEM_PROMPT, userPrompt);
    
    // Default fallback to ensure response format compliance
    return {
      blockers: Array.isArray(result.blockers) ? result.blockers : [],
      suggestions: Array.isArray(result.suggestions) ? result.suggestions : [],
      nitpicks: Array.isArray(result.nitpicks) ? result.nitpicks : [],
      summary: typeof result.summary === 'string' ? result.summary : 'No summary provided.'
    };
  } catch (error) {
    console.error('Orchestrator consolidation failed:', error.message);
    
    // Fallback: Manually categorize findings if LLM fails
    const consolidated = { blockers: [], suggestions: [], nitpicks: [], summary: 'Review consolidated with simple fallback logic due to LLM error.' };
    allFindings.forEach(f => {
      const item = { message: f.message, line: f.line, source: f.agent };
      if (f.severity === 'blocker') consolidated.blockers.push(item);
      else if (f.severity === 'nitpick') consolidated.nitpicks.push(item);
      else consolidated.suggestions.push(item);
    });
    return consolidated;
  }
}

export default consolidateReviews;
