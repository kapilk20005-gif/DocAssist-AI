import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    docType: String, // Aadhaar, PAN, etc.

    fileUrl: String, // Cloudinary URL

    extractedText: String, // OCR text

    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Document", documentSchema);