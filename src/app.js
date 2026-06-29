import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import advisorRoutes from "./routes/advisorRoutes.js";
import schemeRoutes from "./routes/schemeRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

console.log("authRoutes:", authRoutes);
console.log("userRoutes:", userRoutes);
console.log("documentRoutes:", documentRoutes);
console.log("advisorRoutes:", advisorRoutes);
console.log("schemeRoutes:", schemeRoutes);
console.log("chatRoutes:", chatRoutes);
console.log("adminRoutes:", adminRoutes);

// App.use bhi wapas add karo
app.use("/api/auth", authRoutes);
// app.use("/api/user", userRoutes);
// app.use("/api/user", userRoutes);
// app.use("/api/documents", documentRoutes);
// app.use("/api/advisor", advisorRoutes);
// app.use("/api/schemes", schemeRoutes);
// app.use("/api/chat", chatRoutes);
// app.use("/api/admin", adminRoutes);

export default app;