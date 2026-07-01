import React, { useState, useEffect } from "react";

const steps = [
  "Analyzing your learning goal",
  "Structuring weekly modules",
  "Crafting quizzes & assignments",
  "Finalizing your syllabus",
];

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((s) => (s < steps.length - 1 ? s + 1 : s));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-16 animate-fade-in">
      <div className="max-w-sm">
        <p className="field-label mb-6">Working on it</p>
        <h3 className="font-serif text-2xl text-base-100 font-bold mb-8">
          Building your curriculum…
        </h3>

        <div className="space-y-4">
          {steps.map((step, i) => {
            const done = i < activeStep;
            const active = i === activeStep;
            return (
              <div
                key={step}
                className="flex items-center gap-4 transition-all duration-500"
                style={{ opacity: i > activeStep ? 0.3 : 1 }}
              >
                <div className="shrink-0 w-5 h-5 flex items-center justify-center">
                  {done ? (
                    <span className="text-sage-400 text-sm font-mono">✓</span>
                  ) : active ? (
                    <div className="flex gap-0.5">
                      {[0, 1, 2].map((j) => (
                        <span
                          key={j}
                          className="w-1 h-1 rounded-full bg-gold-400 animate-dot-pulse"
                          style={{ animationDelay: `${j * 0.2}s` }}
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="w-1 h-1 rounded-full bg-base-600 block" />
                  )}
                </div>
                <span
                  className={`text-sm font-mono transition-colors ${
                    done
                      ? "text-base-500 line-through"
                      : active
                      ? "text-gold-400"
                      : "text-base-600"
                  }`}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
