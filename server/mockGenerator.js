// mockGenerator.js
// Produces a realistic, structured syllabus without calling any AI API.
// Guarantees the app is fully demoable even with zero API keys configured.

function titleCase(str = "") {
  return str
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const TOPIC_PHASES = [
  "Foundations & Environment Setup",
  "Core Concepts Deep Dive",
  "Hands-on Building Blocks",
  "Intermediate Patterns & Best Practices",
  "Real-world Integration",
  "Advanced Techniques",
  "Testing, Debugging & Optimization",
  "Deployment & Production Readiness",
  "Capstone Planning & Architecture",
  "Capstone Build & Final Polish",
];

const RESOURCE_POOL = [
  "Official documentation for the core technology stack",
  "MDN Web Docs (for web fundamentals)",
  "freeCodeCamp interactive tutorials",
  "YouTube crash-course playlists from reputable channels",
  "GitHub curated 'Awesome' lists for the topic",
  "Industry blog posts from engineering teams (e.g. Netflix, Stripe, Vercel)",
  "Interactive coding sandbox (CodeSandbox / Replit)",
  "Community forums (Stack Overflow, Reddit, Discord study groups)",
];

const TOOL_POOL = [
  "VS Code",
  "Git & GitHub",
  "Postman",
  "Docker",
  "Node.js & npm",
  "Chrome DevTools",
  "Figma (for planning UI)",
  "Notion or Trello (for project tracking)",
];

function buildQuiz(weekTopic, weekIndex) {
  return [
    {
      question: `Which of the following best describes a core concept covered in "${weekTopic}"?`,
      options: [
        "A foundational principle directly taught this week",
        "An unrelated topic from a different field",
        "A deprecated technique no longer used in industry",
        "A purely theoretical idea with no practical use",
      ],
      answer: "A foundational principle directly taught this week",
    },
    {
      question: `What is the most effective way to reinforce Week ${weekIndex} learning objectives?`,
      options: [
        "Skipping practice and moving to the next topic",
        "Completing the hands-on assignment and reviewing mistakes",
        "Memorizing definitions without application",
        "Avoiding collaboration with peers",
      ],
      answer: "Completing the hands-on assignment and reviewing mistakes",
    },
    {
      question: `In the context of "${weekTopic}", which practice reflects industry best practice?`,
      options: [
        "Writing code/plans without any documentation",
        "Following structured, tested, and documented approaches",
        "Ignoring version control",
        "Skipping code/plan reviews entirely",
      ],
      answer: "Following structured, tested, and documented approaches",
    },
  ];
}

export function generateMockSyllabus({
  topic,
  audience,
  duration,
  difficulty,
  goal,
  format,
}) {
  const weeksCount = Math.max(1, Math.min(20, parseInt(duration, 10) || 6));
  const cleanTopic = titleCase(topic || "Your Chosen Topic");

  const weeks = Array.from({ length: weeksCount }, (_, i) => {
    const weekNum = i + 1;
    const phase = TOPIC_PHASES[i % TOPIC_PHASES.length];
    const weekTitle = `${phase}: ${cleanTopic}`;

    return {
      week: weekNum,
      title: weekTitle,
      objectives: [
        `Understand key ideas behind ${phase.toLowerCase()} as applied to ${cleanTopic}`,
        `Apply concepts from Week ${weekNum} through a guided hands-on exercise`,
        `Build confidence in explaining Week ${weekNum} concepts to a peer`,
      ],
      topics: [
        `${phase} — theory & context`,
        `${cleanTopic}: practical walkthrough`,
        `Common pitfalls and how to avoid them`,
        `Industry use-cases relevant to ${audience || "learners"}`,
      ],
      activities: [
        "Live/recorded walkthrough session",
        "Guided lab exercise",
        "Peer discussion / code review",
        "Self-check quiz",
      ],
      assignment: `Complete a mini-project applying ${phase.toLowerCase()} concepts to a small ${cleanTopic} use-case. Submit code/write-up with a short reflection on challenges faced.`,
      quiz: buildQuiz(weekTitle, weekNum),
    };
  });

  return {
    courseTitle: `${cleanTopic}: A ${titleCase(
      difficulty || "Beginner"
    )} ${weeksCount}-Week ${titleCase(format || "Self-Paced")} Journey`,
    summary: `This ${weeksCount}-week ${String(
      format || "self-paced"
    ).toLowerCase()} course is designed for ${
      audience || "motivated learners"
    } to master ${cleanTopic} at a ${String(
      difficulty || "beginner"
    ).toLowerCase()} level. The curriculum is structured to help learners achieve their goal: "${
      goal || "build strong, job-ready skills"
    }" through weekly hands-on projects, quizzes, and a final capstone that mirrors real industry work.`,
    duration: `${weeksCount} weeks`,
    difficulty: titleCase(difficulty || "Beginner"),
    weeks,
    capstoneProject: `Design and build a complete, portfolio-ready project that demonstrates mastery of ${cleanTopic}. The capstone should integrate concepts from every week, be deployed/hosted where applicable, and include documentation (README, architecture notes) suitable for showing to recruiters or stakeholders. This directly supports the goal: "${
      goal || "becoming job-ready"
    }".`,
    recommendedResources: RESOURCE_POOL.slice(0, 6),
    tools: TOOL_POOL.slice(0, 6),
  };
}
