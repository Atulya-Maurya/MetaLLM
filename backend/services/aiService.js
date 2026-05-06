const { OpenAI } = require('openai');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Anthropic = require('@anthropic-ai/sdk');
const { Mistral } = require('@mistralai/mistralai');

// Helper for timing
const measureTime = async (promise) => {
  const start = Date.now();
  try {
    const result = await promise;
    return { success: true, result, durationMs: Date.now() - start };
  } catch (error) {
    return { success: false, error: error.message, durationMs: Date.now() - start };
  }
};

// Calculate basic score based on length and keywords match
const calculateScore = (content, prompt) => {
  if (!content) return 0;

  let score = 0;

  // Length score (up to 50 points)
  const length = content.length;
  score += Math.min(50, length / 20); // 1 point per 20 chars

  // Keyword matching score (up to 50 points)
  const promptWords = prompt.toLowerCase().split(/\s+/).filter(w => w.length > 3);
  const contentLower = content.toLowerCase();

  let matchCount = 0;
  promptWords.forEach(word => {
    if (contentLower.includes(word)) {
      matchCount++;
    }
  });

  if (promptWords.length > 0) {
    score += Math.min(50, (matchCount / promptWords.length) * 50);
  }

  return Math.round(score);
};

exports.queryModels = async (prompt, selectedModels = ['OpenAI', 'Gemini', 'Claude', 'Mistral']) => {
  const promises = [];

  // OpenAI
  if (selectedModels.includes('OpenAI')) {
    promises.push(
      measureTime((async () => {
        if (!process.env.OPENAI_API_KEY) throw new Error("API Key missing");
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const response = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
        });
        return { model: 'OpenAI', content: response.choices[0].message.content };
      })())
    );
  }

  // Gemini
  // if (selectedModels.includes('Gemini')) {
  //   promises.push(
  //     measureTime((async () => {
  //       if (!process.env.GEMINI_API_KEY) throw new Error("API Key missing");
  //       const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  //       const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  //       const result = await model.generateContent(prompt);
  //       return { model: 'Gemini', content: result.response.text() };
  //     })())
  //   );
  // }

  // Claude
  // if (selectedModels.includes('Claude')) {
  // promises.push(
  //   measureTime((async () => {
  //     if (!process.env.ANTHROPIC_API_KEY) throw new Error("API Key missing");
  //     const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  //     const message = await anthropic.messages.create({
  //       model: 'claude-3-haiku-20240307',
  //       max_tokens: 1024,
  //       messages: [{ role: 'user', content: prompt }],
  //     });
  //     return { model: 'Claude', content: message.content[0].text };
  //   })())
  // );
  // }

  // Mistral
  // if (selectedModels.includes('Mistral')) {
  //   promises.push(
  //     measureTime((async () => {
  //       if (!process.env.MISTRAL_API_KEY) throw new Error("API Key missing");
  //       const mistral = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
  //       const response = await mistral.chat.complete({
  //         model: 'mistral-tiny',
  //         messages: [{ role: 'user', content: prompt }],
  //       });
  //       return { model: 'Mistral', content: response.choices[0].message.content };
  //     })())
  //   );
  // }

  const results = await Promise.all(promises);

  // Format results and add mock responses if API fails/key missing
  const formattedResponses = results.map((res, index) => {
    const modelName = selectedModels[index];

    let content = "";
    if (res.success) {
      content = res.result.content;
    } else {
      // Fallback for missing keys during dev
      content = `[Mock Response] This is a simulated response from ${modelName} for the prompt: "${prompt}".\n\nError encountered: ${res.error}`;
    }

    const score = calculateScore(content, prompt);

    return {
      model: modelName,
      content,
      durationMs: res.durationMs,
      score
    };
  });

  // Sort by score descending
  formattedResponses.sort((a, b) => b.score - a.score);

  return formattedResponses;
};

exports.generateSummary = async (prompt, responses) => {
  // Use mock summary if no keys are available
  if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
    return "This is a mocked summary of all the AI responses. They generally agreed on the topic but had different levels of detail.";
  }

  const summaryPrompt = `
    A user asked: "${prompt}"
    
    Here are responses from different AI models:
    ${responses.map(r => `[${r.model}]: ${r.content.substring(0, 300)}...`).join('\n\n')}
    
    Please provide a concise summary (max 3 sentences) comparing these responses, highlighting any consensus or key differences.
  `;

  try {
    if (process.env.GEMINI_API_KEY) {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      const result = await model.generateContent(summaryPrompt);
      return result.response.text();
    } else {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: summaryPrompt }],
      });
      return response.choices[0].message.content;
    }
  } catch (err) {
    return "Could not generate summary due to API error.";
  }
};
