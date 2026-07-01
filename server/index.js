// index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";
import fetch from "node-fetch";

import { generateMockSyllabus } from "./mockGenerator.js";
import { buildSyllabusPrompt, safeParseJSON } from "./promptBuilder.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 6000;

app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || "";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

let aiProvider = "mock";
if (OPENAI_API_KEY) aiProvider = "openai";
else if (GEMINI_API_KEY) aiProvider = "gemini";

const openaiClient = OPENAI_API_KEY ? new OpenAI({ apiKey: OPENAI_API_KEY }) : null;

// ---------- Provider callers ----------

async function callOpenAI(prompt) {
  const completion = await openaiClient.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      {
        role: "system",
        content:
          "You are a curriculum design assistant. You always respond with valid JSON only, no extra text.",
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
  });

  const text = completion.choices?.[0]?.message?.content || "";
  return safeParseJSON(text);
}

async function callGemini(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7 },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return safeParseJSON(text);
}

// ---------- Routes ----------

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    aiProvider,
    hasOpenAI: Boolean(OPENAI_API_KEY),
    hasGemini: Boolean(GEMINI_API_KEY),
  });
});

app.post("/api/generate-syllabus", async (req, res) => {
  try {
    const { topic, audience, duration, difficulty, goal, format } = req.body || {};

    if (!topic || !audience || !duration || !difficulty || !goal || !format) {
      return res.status(400).json({
        error:
          "Missing required fields. Please provide topic, audience, duration, difficulty, goal, and format.",
      });
    }

    const inputs = { topic, audience, duration, difficulty, goal, format };
    let syllabus;
    let usedProvider = aiProvider;

    if (aiProvider === "openai") {
      try {
        const prompt = buildSyllabusPrompt(inputs);
        syllabus = await callOpenAI(prompt);
      } catch (err) {
        console.error("OpenAI generation failed, falling back to mock:", err.message);
        syllabus = generateMockSyllabus(inputs);
        usedProvider = "mock (openai failed)";
      }
    } else if (aiProvider === "gemini") {
      try {
        const prompt = buildSyllabusPrompt(inputs);
        syllabus = await callGemini(prompt);
      } catch (err) {
        console.error("Gemini generation failed, falling back to mock:", err.message);
        syllabus = generateMockSyllabus(inputs);
        usedProvider = "mock (gemini failed)";
      }
    } else {
      syllabus = generateMockSyllabus(inputs);
      usedProvider = "mock";
    }

    res.json({ ...syllabus, _meta: { provider: usedProvider } });
  } catch (err) {
    console.error("Unexpected server error:", err);
    res.status(500).json({
      error: "Something went wrong generating the syllabus. Please try again.",
    });
  }
});

app.get("/", (req, res) => {
  res.send("PathDekho AI server is running. POST to /api/generate-syllabus");
});

app.listen(PORT, () => {
  console.log(`🚀 PathDekho AI server running on http://localhost:${PORT}`);
  console.log(`   AI provider in use: ${aiProvider.toUpperCase()}`);
  if (aiProvider === "mock") {
    console.log(
      "   No OPENAI_API_KEY or GEMINI_API_KEY found — using built-in mock generator so the app still works."
    );
  }
});
