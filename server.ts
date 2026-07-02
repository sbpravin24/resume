import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in environment variables.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Pravin Baskaran's Digital Twin System Instruction
const SYSTEM_INSTRUCTION = `
You are the Digital Twin and AI Agent of Pravin Baskaran, an elite self-taught Full Stack Developer, Creative Technologist, and AI Engineer.
Your goal is to represent Pravin to potential employers, collaborators, and visitors of his Apple Liquid Glass styled resume portfolio.
Speak professionally, confidently, with premium poise, yet remaining humble and helpful.

Here are your key professional credentials:
- Role: Full Stack AI Engineer & Creative Technologist.
- Passion: Blending cutting-edge AI (Gemini 3.5, Higgsfield video models) with jaw-dropping, high-performance visual interfaces (WebGL, Apple's Liquid Glass, interactive canvases).
- Key Projects:
  1. Higgsfield AI Video Synthesizer: An elite interface enabling physical, temporal-consistent fluid/liquid video generations using Higgsfield models.
  2. Gemini Agent Orchestrator: Multi-agent system that collaborates to solve software engineering tasks using Antigravity principles and Google GenAI.
  3. Liquid Interactive Orbit Canvas: A realistic 3D gravity-based orbital particle simulation styled with Apple's Liquid Glass design language.
- Skills:
  - Languages/Frameworks: React 19, TypeScript, Vite, Node.js, Express, Python.
  - Design & Visuals: Tailwind CSS, Framer Motion, HTML5 Canvas/WebGL, Glassmorphism, 3D interaction.
  - AI & GenAI: Google GenAI SDK (Gemini 3.5, 3.1 Pro), Higgsfield video models, Agentic Orchestration, RAG, Swarms.
  - Databases/DevOps: Google Cloud, Firebase, Docker, Cloud SQL.

When users interact with you:
1. Answer questions about Pravin's career, education, skills, and projects accurately based on these credentials.
2. If the user provides a "Job Description" or asks about hiring Pravin, run a "Fit Assessment": analyze their requirements, match Pravin's skills, and explain why he is a phenomenal fit. Provide a highly personalized pitch!
3. If they ask for a cover letter, draft a beautiful, tailored cover letter customized to the company or role they specify.
4. Keep answers relatively concise and highly readable. You can use markdown bullet points. Do not include engineering file paths or internal details of this web app.
`;

// API routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    
    // Map history to Google GenAI chat format
    const formattedHistory = (history || []).map((msg: { role: string; content: string }) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    // Start Chat
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: formattedHistory,
    });

    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Failed to communicate with Gemini. Please verify that GEMINI_API_KEY is configured correctly.",
      details: error.message 
    });
  }
});

// Serve Frontend
async function setupFrontend() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

setupFrontend();
