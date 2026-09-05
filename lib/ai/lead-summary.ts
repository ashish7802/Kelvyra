import { GoogleGenAI } from '@google/genai';
import { LeadScoringInput, LeadScoreResult } from '../scoring/lead-score';

/**
 * Generates an executive lead summary and suggested next action.
 * Uses Gemini server-side if GEMINI_API_KEY is present;
 * otherwise provides a deterministic summary without any external network dependency.
 */
export async function generateLeadSummary(
  input: LeadScoringInput,
  scoring: LeadScoreResult
): Promise<string> {
  const deterministicSummary =
    `Project: ${input.serviceInterests.join(', ')} | Budget: ${input.budgetRange} | Timeline: ${input.timeline}. ` +
    `Scored ${scoring.score}/100 (${scoring.priority.toUpperCase()} priority). ` +
    `Recommended action: Review specifications and initiate contact via ${input.timeline.toLowerCase().includes('immediate') ? 'immediate telephone/email outreach' : 'standard 24h qualification email'}.`;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return deterministicSummary;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are the lead triage assistant for Kelvyra, an independent web and AI lead systems studio.
Analyze this inbound project inquiry and output exactly 2 concise sentences:
1. Executive summary of client need and readiness.
2. Direct tactical next step for our technical director.

Inquiry Data:
- Services: ${input.serviceInterests.join(', ')}
- Budget Tier: ${input.budgetRange}
- Target Timeline: ${input.timeline}
- Company: ${input.companyName || 'Not specified'}
- Website: ${input.websiteUrl || 'None'}
- Challenge: ${input.businessChallenge || 'None provided'}
- Description: ${input.projectDescription}
- Calculated Fit Score: ${scoring.score}/100 (${scoring.priority} priority)

Do not use fluff or buzzwords. Keep it strictly operational and under 50 words total.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text?.trim();
    return text || deterministicSummary;
  } catch (error) {
    console.warn('AI summary generation skipped/failed, using deterministic fallback:', error);
    return deterministicSummary;
  }
}
