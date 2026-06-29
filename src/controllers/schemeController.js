import { checkEligibility } from "../utils/schemeEngine.js";
import { model } from "../config/gemini.js";

export const getEligibleSchemes = async (req, res) => {
  try {
    const user = req.body;

    // 1. Find eligible schemes
    const eligibleSchemes = checkEligibility(user);

    // 2. Collect missing docs
    const allRequiredDocs = eligibleSchemes.flatMap(
      (s) => s.requiredDocs
    );

    const prompt = `
User Details:
Age: ${user.age}
State: ${user.state}
Income: ${user.income}
Occupation: ${user.occupation}

Eligible Schemes:
${eligibleSchemes.map((s) => s.name).join(", ")}

Explain in simple Hindi:
1. Why user is eligible
2. Benefits
3. Required documents
4. How to apply step by step
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiAdvice = response.text();

    res.json({
      eligibleSchemes,
      aiAdvice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};