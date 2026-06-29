import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import Document from "../models/Document.js";
import { extractTextFromImage } from "../utils/ocr.js";

// Upload Document
export const uploadDocument = async (req, res) => {
  try {
    const userId = req.user.id;

    const fileBuffer = req.file.buffer;

    // 1. Upload to Cloudinary
    const uploadFromBuffer = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "docassist" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        streamifier.createReadStream(fileBuffer).pipe(stream);
      });

    const result = await uploadFromBuffer();

    // 2. OCR Extraction
    const text = await extractTextFromImage(fileBuffer);

    // 3. Simple Document Detection
    let docType = "Unknown";

    if (text.includes("INCOME")) docType = "Income Certificate";
    if (text.includes("AADHAAR")) docType = "Aadhaar Card";
    if (text.includes("Permanent Account")) docType = "PAN Card";

    // 4. Save to DB
    const doc = await Document.create({
      userId,
      fileUrl: result.secure_url,
      extractedText: text,
      docType,
    });

    res.json({
      message: "Document uploaded successfully",
      document: doc,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};