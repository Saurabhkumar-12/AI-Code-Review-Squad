import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Reusable function to call the LLM. 
 * Supports ANTHROPIC_API_KEY natively, and falls back to OPENAI_API_KEY (handling OpenRouter or OpenAI).
 * @param {string} systemPrompt - System prompt to configure the agent's behavior.
 * @param {string} userPrompt - User input (e.g. diff and context).
 * @returns {Promise<string>} The LLM's response text.
 */
export async function callLLM(systemPrompt, userPrompt) {
  const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const model = process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6';

  if (anthropicKey) {
    console.log('[LLM Client] Using native Anthropic API key.');
    const anthropic = new Anthropic({ apiKey: anthropicKey });
    try {
      const response = await anthropic.messages.create({
        model: model,
        max_tokens: 4000,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: userPrompt,
          },
        ],
      });

      if (response.content && response.content[0] && response.content[0].text) {
        return response.content[0].text;
      }
      throw new Error('Empty response from native Anthropic client');
    } catch (error) {
      console.error(`[LLM Client] Native Anthropic API call failed for model ${model}:`, error.message);
      throw error;
    }
  } else if (openaiKey) {
    // Clean any copy-paste whitespace spaces from the key
    const cleanKey = openaiKey.replace(/\s+/g, '');
    const isOpenRouter = cleanKey.startsWith('sk-or-');
    
    console.log(`[LLM Client] Falling back to OpenAI/OpenRouter API key. OpenRouter detected: ${isOpenRouter}`);

    const url = isOpenRouter 
      ? 'https://openrouter.ai/api/v1/chat/completions' 
      : 'https://api.openai.com/v1/chat/completions';

    // Map model name for OpenRouter or OpenAI
    let targetModel = model;
    if (isOpenRouter) {
      // Map 'claude-sonnet-4-6' or generic requests to the available OpenRouter Sonnet model
      targetModel = 'anthropic/claude-3.5-sonnet';
    } else {
      // Standard OpenAI key fallback model
      targetModel = 'gpt-4o-mini';
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cleanKey}`,
          ...(isOpenRouter && {
            'HTTP-Referer': 'http://localhost:5000',
            'X-Title': 'AI Code Review Squad'
          })
        },
        body: JSON.stringify({
          model: targetModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: 4000
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Fallback API returned status ${response.status}: ${errText}`);
      }

      const data = await response.json();
      if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
        return data.choices[0].message.content;
      }
      throw new Error('Empty response from fallback API');
    } catch (error) {
      console.warn(`[LLM Client] API call failed for model ${targetModel}. Attempting secondary fallback... Error: ${error.message}`);
      
      const secondaryModel = isOpenRouter ? 'openrouter/free' : 'gpt-4o-mini';
      console.log(`[LLM Client] Attempting secondary fallback with model: ${secondaryModel}`);
      
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${cleanKey}`,
            ...(isOpenRouter && {
              'HTTP-Referer': 'http://localhost:5000',
              'X-Title': 'AI Code Review Squad'
            })
          },
          body: JSON.stringify({
            model: secondaryModel,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            max_tokens: 4000
          })
        });

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(`Secondary fallback API returned status ${response.status}: ${errText}`);
        }

        const data = await response.json();
        if (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) {
          console.log(`[LLM Client] Secondary fallback call successful using ${secondaryModel}.`);
          return data.choices[0].message.content;
        }
        throw new Error('Empty response from secondary fallback API');
      } catch (secError) {
        console.error(`[LLM Client] Secondary fallback API call also failed for model ${secondaryModel}:`, secError.message);
        throw secError;
      }
    }
  } else {
    throw new Error('Neither ANTHROPIC_API_KEY nor OPENAI_API_KEY is defined in the environment variables.');
  }
}

/**
 * Calls LLM and attempts to extract and parse JSON from the response.
 * @param {string} systemPrompt - System prompt to configure the agent's behavior.
 * @param {string} userPrompt - User input (e.g. diff and context).
 * @returns {Promise<any>} The parsed JSON object.
 */
export async function callLLMJSON(systemPrompt, userPrompt) {
  const rawText = await callLLM(systemPrompt, userPrompt);
  try {
    // Attempt to extract JSON from code blocks if present, otherwise parse direct string
    const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/) || rawText.match(/```\s*([\s\S]*?)\s*```/);
    const jsonText = jsonMatch ? jsonMatch[1].trim() : rawText.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error('Failed to parse JSON response from LLM. Raw text was:', rawText);
    throw new Error('LLM response was not valid JSON: ' + error.message);
  }
}

