import React from "react";
import { Sparkles } from "lucide-react";

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const FORMATS = ["Self-paced", "Instructor-led", "Bootcamp"];

const SAMPLE_DATA = {
  topic: "Full Stack Web Development",
  audience: "Final year engineering students",
  duration: "6",
  difficulty: "Intermediate",
  goal: "Build job-ready MERN stack skills",
  format: "Bootcamp",
};

const FIELDS = [
  {
    key: "topic",
    label: "Course topic",
    type: "text",
    placeholder: "e.g. Backend Development with Node.js",
    span: 2,
  },
  {
    key: "audience",
    label: "Target audience",
    type: "text",
    placeholder: "e.g. Final-year engineering students",
    span: 2,
  },
  {
    key: "goal",
    label: "Learning goal",
    type: "text",
    placeholder: "e.g. Prepare students for industry internships",
    span: 2,
  },
  {
    key: "duration",
    label: "Duration (weeks)",
    type: "number",
    placeholder: "6",
    min: 1,
    max: 20,
    span: 1,
  },
  {
    key: "difficulty",
    label: "Difficulty level",
    type: "select",
    options: DIFFICULTIES,
    span: 1,
  },
  {
    key: "format",
    label: "Course format",
    type: "select",
    options: FORMATS,
    span: 1,
  },
];

export default function SyllabusForm({ formData, setFormData, onSubmit, loading }) {
  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div>
      <div className="flex items-start justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="field-label mb-2">Step 01</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-base-100 font-bold">
            Define your course
          </h2>
          <p className="text-base-500 text-sm mt-2">
            The more specific you are, the better the syllabus.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFormData(SAMPLE_DATA)}
          className="flex items-center gap-1.5 text-xs font-medium text-gold-400 hover:text-gold-300 border border-gold-400/30 hover:border-gold-400/60 px-3.5 py-2 rounded-lg transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Try sample
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {FIELDS.map((field) => (
            <div
              key={field.key}
              className={field.span === 2 ? "sm:col-span-2" : ""}
            >
              <label className="field-label block mb-2">{field.label}</label>
              {field.type === "select" ? (
                <select
                  value={formData[field.key]}
                  onChange={handleChange(field.key)}
                  className="input-underline"
                >
                  {field.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  required
                  type={field.type}
                  min={field.min}
                  max={field.max}
                  value={formData[field.key]}
                  onChange={handleChange(field.key)}
                  placeholder={field.placeholder}
                  className="input-underline"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-gold-400 hover:bg-gold-300 disabled:opacity-50 text-base-950 font-semibold text-sm px-6 py-3 rounded-lg transition-colors disabled:cursor-not-allowed"
            style={{ backgroundColor: loading ? "#6b5f52" : "#e8a83c", color: "#0e0b08" }}
          >
            <Sparkles className="w-4 h-4" />
            {loading ? "Generating…" : "Generate Syllabus"}
          </button>
          <span className="text-xs text-base-500 font-mono">
            powered by AI · free mock mode
          </span>
        </div>
      </form>
    </div>
  );
}

export { SAMPLE_DATA };
