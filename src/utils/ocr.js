import Tesseract from "tesseract.js";

export const extractTextFromImage = async (buffer) => {
  try {
    const {
      data: { text },
    } = await Tesseract.recognize(buffer, "eng");

    return text;
  } catch (error) {
    console.log(error);
    return "";
  }
};