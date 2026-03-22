import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateMediaResponse(params: {
  articleSummary: string; companyPosition: string; sentiment: string; responseGoal: string;
}): Promise<string> {
  const prompt = `You are a PR crisis communications expert. Generate responses to media coverage for:

**Article Summary / Link:** ${params.articleSummary}
**Your Company's Position:** ${params.companyPosition}
**Coverage Sentiment:** ${params.sentiment}
**Response Goal:** ${params.responseGoal}

Generate:
1. **3 Response Variations:**
   - Statement format (formal press statement)
   - Quote format (attributed executive quote for journalists)
   - Social media format (Twitter/X or LinkedIn response)
2. **Press Release Format** — full press release for significant coverage
3. **Embargo/Timing Notes** — when and how to release for maximum impact
4. **Key Messages** — 3 talking points to stay consistent across responses
5. **Do's and Don'ts** — 3 each for tone and approach

Format as clean markdown with ## headers. Adapt tone based on sentiment: positive = amplify, neutral = factual, negative = empathetic and corrective.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 2000,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
