import User from "../models/User.js";
import Document from "../models/Document.js";

export const getAnalytics = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const docs = await Document.countDocuments();

    const verifiedDocs = await Document.countDocuments({
      verified: true,
    });

    res.json({
      totalUsers: users,
      totalDocuments: docs,
      verifiedDocuments: verifiedDocs,
      readiness: Math.floor((verifiedDocs / (docs || 1)) * 100),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};