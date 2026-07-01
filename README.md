# 🧭 PathDekho AI — Dynamic Syllabus Generator

> Generate industry-ready curriculums in seconds with AI.

PathDekho AI is a hackathon MVP that lets educators or learners enter a broad
topic, target audience, duration, difficulty level, and learning goal — and
instantly get back a complete, structured, week-by-week syllabus: modules,
learning objectives, assignments, quizzes, a capstone project, and
recommended resources.

Built for **Catalyst 3.0 Hackathon**.

---

## ✨ Features

1. Premium, dark-themed, hackathon-ready landing page
2. Syllabus generation form (topic, audience, duration, difficulty, goal, format)
3. AI-generated structured syllabus (OpenAI or Gemini)
4. Expandable weekly curriculum cards
5. Auto-generated quiz questions per week (with highlighted correct answers)
6. Capstone project idea generation
7. **Download syllabus as JSON**
8. **Copy syllabus to clipboard**
9. Polished loading animation while generating
10. Graceful error handling — and a **built-in mock generator** so the app
    fully works even with **no API key configured**

---

## 🛠 Tech Stack

**Frontend**
- React 18 + Vite
- Tailwind CSS
- Axios
- React Markdown
- Lucide React icons

**Backend**
- Node.js + Express.js
- CORS, dotenv
- OpenAI API **or** Google Gemini API support
- No database required — fully stateless

---

## 📁 Project Structure

```
PathForge-AI/
├── client/                        # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── SyllabusForm.jsx
│   │   │   ├── SyllabusResult.jsx
│   │   │   └── LoadingState.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
├── server/                        # Node + Express backend
│   ├── index.js
│   ├── mockGenerator.js
│   ├── promptBuilder.js
│   ├── package.json
│   └── .env.example
└── README.md
```

---

## 🚀 Setup Instructions

### 1. Backend

```bash
cd server
npm install
cp .env.example .env     # optional — add your OPENAI_API_KEY or GEMINI_API_KEY here
npm run dev
```

The server starts on **http://localhost:6000**.

> **No API key? No problem.** If neither `OPENAI_API_KEY` nor
> `GEMINI_API_KEY` is set, the server automatically falls back to a
> realistic **mock syllabus generator**, so the app is always demoable.

### 2. Frontend

In a new terminal:

```bash
cd client
npm install
npm run dev
```

The app starts on **http://localhost:5173** and is pre-configured (via the
Vite dev proxy) to talk to the backend on port 6000.

### 3. Open the app

Visit **http://localhost:5173** in your browser.

---

## 🔑 Environment Variables

### `server/.env`

| Variable          | Description                                         |
|-------------------|------------------------------------------------------|
| `PORT`            | Port for the Express server (default `6000`)         |
| `OPENAI_API_KEY`  | If set, the server uses OpenAI to generate syllabi    |
| `OPENAI_MODEL`    | OpenAI model name (default `gpt-4o-mini`)             |
| `GEMINI_API_KEY`  | If `OPENAI_API_KEY` is not set, used instead          |
| `GEMINI_MODEL`    | Gemini model name (default `gemini-1.5-flash`)        |

**Provider priority:** OpenAI → Gemini → Mock generator (automatic fallback).
If a real API call fails for any reason (bad key, rate limit, network), the
server automatically falls back to the mock generator so a demo never
breaks on stage.

### `client/.env` (optional)

| Variable       | Description                                    |
|----------------|--------------------------------------------------|
| `VITE_API_URL` | Backend base URL (default `http://localhost:6000`) |

---

## 🔌 API Details

### `POST /api/generate-syllabus`

**Request body:**

```json
{
  "topic": "Backend Development with Node.js",
  "audience": "College students",
  "duration": "6",
  "difficulty": "Beginner",
  "goal": "Prepare students for internships",
  "format": "Bootcamp"
}
```

**Response:**

```json
{
  "courseTitle": "",
  "summary": "",
  "duration": "",
  "difficulty": "",
  "weeks": [
    {
      "week": 1,
      "title": "",
      "objectives": [],
      "topics": [],
      "activities": [],
      "assignment": "",
      "quiz": [
        { "question": "", "options": [], "answer": "" }
      ]
    }
  ],
  "capstoneProject": "",
  "recommendedResources": [],
  "tools": []
}
```

### `GET /api/health`

Returns which AI provider is currently active (`openai`, `gemini`, or
`mock`) — useful for confirming setup during a demo.

---

## 🎤 Demo Flow for Hackathon Presentation

1. **Open the landing page** — point out the hero, gradient branding, and
   feature chips (Weekly Modules, Quizzes & Projects, AI-Structured, Export
   as JSON).
2. Click **"Generate Syllabus"** to scroll to the form.
3. Click **"Use sample data"** to instantly fill in the demo dataset:
   - Topic: `Full Stack Web Development`
   - Audience: `Final year engineering students`
   - Duration: `6 weeks`
   - Difficulty: `Intermediate`
   - Goal: `Build job-ready MERN stack skills`
   - Format: `Bootcamp`
4. Click **"Generate Syllabus"** — show the loading animation with staged
   progress steps.
5. Walk through the generated output:
   - Course title, summary, and duration/difficulty pills
   - Expand a couple of **weekly cards** to show objectives, topics,
     activities, assignment, and the auto-generated **quiz** (correct
     answers highlighted in green)
   - Scroll to the **Capstone Project**
   - Show **Recommended Resources** and **Tools**
6. Click **"Copy JSON"** and **"Download JSON"** to demonstrate export.
7. Mention the **resilience story**: "This works with OpenAI, Gemini, or —
   if no key is configured — a built-in mock generator, so the demo never
   fails on stage."

---

## 🧑‍💻 Commands Reference

**Frontend**
```bash
cd client
npm install
npm run dev
```

**Backend**
```bash
cd server
npm install
npm run dev
```

---

## 📄 License

Built for hackathon demo purposes. Free to use and extend.
