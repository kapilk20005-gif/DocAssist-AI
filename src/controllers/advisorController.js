import Document from "../models/Document.js";
import { documentRules } from "../data/documentRules.js";
import { model } from "../config/gemini.js";

// Missing Document Advisor
export const getMissingDocuments = async (req, res) => {
  try {
    const userId = req.user.id;
    const { goal } = req.body;

    // 1. Get user documents
    const docs = await Document.find({ userId });

    const userDocs = docs.map((d) => d.docType);

    // 2. Required docs for goal
    const requiredDocs = documentRules[goal] || [];

    // 3. Find missing docs
    const missing = requiredDocs.filter(
      (doc) => !userDocs.includes(doc)
    );

    // 4. Gemini AI explanation
    const prompt = `
User goal: ${goal}

Available documents:
${userDocs.join(", ")}

Missing documents:
${missing.join(", ")}

Give:
1. Simple explanation
2. Steps to obtain missing documents in India
3. Official guidance
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiText = response.text();

    res.json({
      goal,
      available: userDocs,
      required: requiredDocs,
      missing,
      aiAdvice: aiText,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};