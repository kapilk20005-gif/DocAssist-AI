import { model } from "../config/gemini.js";

export const chatWithAI = async (req, res) => {
  try {
    const { message, userContext } = req.body;

    const prompt = `
You are DocAssist-AI, a government document assistant.

User Context:
${JSON.stringify(userContext)}

User Question:
${message}

Rules:
- Give simple Hindi + English mix answer
- Provide step-by-step guidance
- Mention required documents
- If possible, give official process in India
- Be practical and concise
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    res.json({
      reply: response.text(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};