import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Download,
  Copy,
  Check,
  ChevronRight,
  Rocket,
  Library,
  Wrench,
} from "lucide-react";

function WeekCard({ week }) {
  const [open, setOpen] = useState(week.week === 1);
  const num = String(week.week).padStart(2, "0");

  return (
    <div
      className={`warm-card rounded-xl overflow-hidden transition-all animate-slide-up ${
        open ? "border-l-[3px] border-l-gold-400" : ""
      }`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 hover:bg-base-700/30 transition-colors text-left relative"
      >
        <span className="font-mono text-xs text-base-500 shrink-0 w-6">{num}</span>
        <div className="flex-1 min-w-0">
          <h4 className="font-serif text-base-100 font-bold text-base leading-snug truncate">
            {week.title}
          </h4>
          <p className="text-xs text-base-500 mt-0.5 font-mono">
            {(week.topics || []).length} topics · {(week.quiz || []).length} quiz questions
          </p>
        </div>
        <ChevronRight
          className={`w-4 h-4 text-base-500 shrink-0 transition-transform ${
            open ? "rotate-90" : ""
          }`}
        />
        <span className="week-num">{num}</span>
      </button>

      {open && (
        <div className="px-5 pb-6 space-y-5 border-t border-base-700">
          {/* Objectives */}
          <div className="pt-4">
            <p className="field-label mb-2.5">Objectives</p>
            <ul className="space-y-2">
              {(week.objectives || []).map((obj, i) => (
                <li key={i} className="flex gap-3 text-sm text-base-300 leading-relaxed">
                  <span className="text-gold-400 mt-1.5 shrink-0">—</span>
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          {/* Topics */}
          <div>
            <p className="field-label mb-2.5">Topics covered</p>
            <div className="flex flex-wrap gap-2">
              {(week.topics || []).map((t, i) => (
                <span key={i} className="tag tag-muted">{t}</span>
              ))}
            </div>
          </div>

          {/* Activities */}
          <div>
            <p className="field-label mb-2.5">Activities</p>
            <ul className="space-y-1.5">
              {(week.activities || []).map((a, i) => (
                <li key={i} className="flex gap-3 text-sm text-base-400">
                  <span className="text-sage-400 shrink-0">·</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Assignment */}
          {week.assignment && (
            <div className="bg-base-800 rounded-lg px-4 py-3.5 border-l-2 border-ember-400">
              <p className="field-label mb-2">Assignment</p>
              <div className="text-sm text-base-300 leading-relaxed prose-warm">
                <ReactMarkdown>{week.assignment}</ReactMarkdown>
              </div>
            </div>
          )}

          {/* Quiz */}
          {(week.quiz || []).length > 0 && (
            <div>
              <p className="field-label mb-3">Quiz questions</p>
              <div className="space-y-4">
                {week.quiz.map((q, qi) => (
                  <div key={qi} className="bg-base-800 rounded-lg p-4">
                    <p className="text-sm text-base-200 font-medium mb-3">
                      <span className="font-mono text-base-500 mr-2">Q{qi + 1}.</span>
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(q.options || []).map((opt, oi) => (
                        <div
                          key={oi}
                          className={`text-xs px-3 py-2 rounded-lg border font-mono ${
                            opt === q.answer
                              ? "bg-sage-400/10 border-sage-400/40 text-sage-300"
                              : "bg-base-700/40 border-base-600 text-base-500"
                          }`}
                        >
                          {opt === q.answer && "✓ "}
                          {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function SyllabusResult({ syllabus }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(syllabus, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(syllabus, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = (syllabus.courseTitle || "syllabus")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    a.download = `${safeName || "pathdekho-syllabus"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (!syllabus) return null;

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Header */}
      <div className="border-t border-base-700 pt-12">
        <p className="field-label mb-3">Generated syllabus</p>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex-1 min-w-0">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-base-100 leading-tight mb-3">
              {syllabus.courseTitle}
            </h2>
            <p className="text-base-400 text-sm leading-relaxed max-w-2xl">
              {syllabus.summary}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-lg bg-base-800 hover:bg-base-700 border border-base-600 text-base-300 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-sage-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied" : "Copy JSON"}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-lg bg-gold-400 hover:bg-gold-300 text-base-950 font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          <span className="tag tag-gold">{syllabus.duration}</span>
          <span className="tag tag-ember">{syllabus.difficulty}</span>
          <span className="tag tag-sage">{syllabus.weeks?.length || 0} modules</span>
        </div>
      </div>

      {/* Weekly breakdown */}
      <div>
        <div className="flex items-baseline gap-3 mb-6">
          <p className="field-label">Weekly breakdown</p>
          <div className="flex-1 border-t border-base-700 relative top-[-3px]" />
        </div>
        <div className="space-y-2">
          {(syllabus.weeks || []).map((week) => (
            <WeekCard key={week.week} week={week} />
          ))}
        </div>
      </div>

      {/* Capstone */}
      <div>
        <div className="flex items-baseline gap-3 mb-6">
          <p className="field-label flex items-center gap-1.5">
            <Rocket className="w-3 h-3" />
            Capstone project
          </p>
          <div className="flex-1 border-t border-base-700 relative top-[-3px]" />
        </div>
        <div className="warm-card rounded-xl p-6 border-l-[3px] border-l-ember-400">
          <p className="text-base-300 text-sm leading-relaxed">{syllabus.capstoneProject}</p>
        </div>
      </div>

      {/* Resources & Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-baseline gap-3 mb-5">
            <p className="field-label flex items-center gap-1.5">
              <Library className="w-3 h-3" />
              Resources
            </p>
            <div className="flex-1 border-t border-base-700 relative top-[-3px]" />
          </div>
          <ul className="space-y-2.5">
            {(syllabus.recommendedResources || []).map((r, i) => (
              <li key={i} className="flex gap-3 text-sm text-base-400">
                <span className="text-gold-400 font-mono text-xs mt-1 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-baseline gap-3 mb-5">
            <p className="field-label flex items-center gap-1.5">
              <Wrench className="w-3 h-3" />
              Tools
            </p>
            <div className="flex-1 border-t border-base-700 relative top-[-3px]" />
          </div>
          <div className="flex flex-wrap gap-2">
            {(syllabus.tools || []).map((t, i) => (
              <span key={i} className="tag tag-muted">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
