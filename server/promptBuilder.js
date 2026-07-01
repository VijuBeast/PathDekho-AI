// promptBuilder.js
// Builds a strict, structured prompt that instructs the AI to return ONLY valid JSON
// matching the syllabus schema the frontend expects.

export function buildSyllabusPrompt({
  topic,
  audience,
  duration,
  difficulty,
  goal,
  format,
}) {
  return `You are an expert curriculum designer and instructional architect who has built training programs for top tech companies and universities.

Generate a complete, practical, industry-aligned syllabus based on these inputs:
- Topic: ${topic}
- Target audience: ${audience}
- Duration: ${duration} weeks
- Difficulty level: ${difficulty}
- Learning goal: ${goal}
- Preferred format: ${format}

Requirements:
- The syllabus MUST have exactly ${duration} week entries (one object per week, sequential "week" numbers starting at 1).
- Content must be practical, hands-on, and directly aligned to the stated learning goal and audience.
- Each week must include realistic objectives, topics, activities, one assignment, and a 3-question multiple choice quiz (each with 4 options and one correct "answer" that exactly matches one of the options).
- Include a meaningful capstone project that ties the whole course together.
- Include recommended resources and tools that are realistic and well known.
- Do NOT include any commentary, markdown formatting, code fences, or explanation text outside the JSON.

Return ONLY valid JSON matching EXACTLY this schema (no extra keys, no missing keys):

{
  "courseTitle": "string",
  "summary": "string",
  "duration": "string",
  "difficulty": "string",
  "weeks": [
    {
      "week": 1,
      "title": "string",
      "objectives": ["string"],
      "topics": ["string"],
      "activities": ["string"],
      "assignment": "string",
      "quiz": [
        {
          "question": "string",
          "options": ["string", "string", "string", "string"],
          "answer": "string"
        }
      ]
    }
  ],
  "capstoneProject": "string",
  "recommendedResources": ["string"],
  "tools": ["string"]
}

Respond with the JSON object only. Do not wrap it in markdown code fences.`;
}

// Attempts to safely extract a JSON object from a raw AI text response,
// even if the model wrapped it in code fences or added stray text.
export function safeParseJSON(rawText) {
  if (!rawText) throw new Error("Empty AI response");

  let text = rawText.trim();

  // Strip markdown code fences if present
  text = text.replace(/^```json\s*/i, "").replace(/^```\s*/i, "");
  text = text.replace(/```\s*$/i, "");

  // If there's leading/trailing text around the JSON object, try to isolate it
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1);
  }

  return JSON.parse(text);
}
