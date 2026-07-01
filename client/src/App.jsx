import React, { useState, useRef } from "react";
import axios from "axios";
import { Compass, ArrowRight, BookOpen, Layers, ClipboardCheck, FileDown } from "lucide-react";
import SyllabusForm from "./components/SyllabusForm.jsx";
import SyllabusResult from "./components/SyllabusResult.jsx";
import LoadingState from "./components/LoadingState.jsx";

const API_BASE = "";

const initialFormData = {
  topic: "",
  audience: "",
  duration: "6",
  difficulty: "Beginner",
  goal: "",
  format: "Self-paced",
};

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-base-700 bg-base-950/90 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-400 flex items-center justify-center">
            <Compass className="w-4.5 h-4.5 text-base-950" strokeWidth={2.5} />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-base-100 text-lg font-bold tracking-tight">PathDekho</span>
            <span className="font-mono text-gold-400 text-xs">AI</span>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-base-500 border border-base-700 rounded-full px-3 py-1">
          Catalyst 3.0 Hackathon
        </span>
      </div>
    </header>
  );
}

function Hero({ onGetStarted }) {
  return (
    <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
      <div className="max-w-3xl">
        <div className="tag tag-gold mb-6 inline-flex">
          <span>AI-Powered Curriculum Design</span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold text-base-100 leading-[1.05] mb-6">
          Build a syllabus{" "}
          <span className="gold-text italic">worth teaching.</span>
        </h1>

        <p className="text-base-400 text-base sm:text-lg leading-relaxed max-w-xl mb-10">
          Describe your course once. PathDekho structures it into a complete
          week-by-week curriculum — objectives, quizzes, assignments, and a
          capstone — in seconds.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onGetStarted}
            className="group flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-base-950 font-semibold text-sm px-5 py-3 rounded-lg transition-colors"
            style={{ backgroundColor: "#e8a83c", color: "#0e0b08" }}
          >
            Start building
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: BookOpen, label: "Weekly modules" },
            { icon: ClipboardCheck, label: "Quizzes & projects" },
            { icon: Layers, label: "Structured depth" },
            { icon: FileDown, label: "Export as JSON" },
          ].map((f) => (
            <div
              key={f.label}
              className="warm-card rounded-xl px-4 py-3.5 flex items-center gap-3"
            >
              <f.icon className="w-4 h-4 text-gold-400 shrink-0" />
              <span className="text-xs text-base-400 font-medium">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [formData, setFormData] = useState(initialFormData);
  const [syllabus, setSyllabus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleGenerate = async () => {
    setError(null);
    setSyllabus(null);
    setLoading(true);

    try {
      const res = await axios.post(`${API_BASE}/api/generate-syllabus`, formData);
      setSyllabus(res.data);
    } catch (err) {
      console.error(err);
      if (err.response) {
        setError(
          err.response.data?.error ||
            "The server returned an error while generating your syllabus."
        );
      } else if (err.request) {
        setError(
          "Couldn't reach the PathDekho AI server. Make sure the backend is running on port 6000 (cd server && npm run dev)."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-950 text-base-100 selection:bg-gold-400/30 selection:text-gold-300">
      <Header />
      <Hero onGetStarted={scrollToForm} />

      <div className="border-t border-base-700" />

      <main
        ref={formRef}
        className="max-w-5xl mx-auto px-6 py-16 scroll-mt-20"
      >
        <SyllabusForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleGenerate}
          loading={loading}
        />

        {error && (
          <div className="mt-8 flex items-start gap-3 bg-ember-500/10 border border-ember-500/30 rounded-xl px-5 py-4 animate-fade-in">
            <div className="w-1.5 h-1.5 rounded-full bg-ember-400 shrink-0 mt-2" />
            <div>
              <p className="text-sm font-semibold text-ember-300 mb-0.5">
                Couldn't generate syllabus
              </p>
              <p className="text-xs text-ember-400/80">{error}</p>
            </div>
          </div>
        )}

        <div className="mt-12">
          {loading && <LoadingState />}
          {!loading && syllabus && <SyllabusResult syllabus={syllabus} />}
        </div>
      </main>

      <footer className="border-t border-base-700 py-8 mt-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-mono text-xs text-base-500">
            PathDekho AI — Catalyst 3.0 Hackathon
          </span>
          <span className="font-mono text-xs text-base-600">
            React · Vite · Tailwind · Node.js
          </span>
        </div>
      </footer>
    </div>
  );
}
