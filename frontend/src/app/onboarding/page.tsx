"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: { label: string; icon: string; value: string }[];
  multi: boolean;
}

const QUESTIONS: Question[] = [
  {
    id: "goals",
    title: "What are your top goals?",
    subtitle: "Select all that apply. We'll match you with the right agents.",
    options: [
      { label: "Get fit & healthy", icon: "💪", value: "fitness" },
      { label: "Grow on social media", icon: "📱", value: "content" },
      { label: "Make more money", icon: "💰", value: "revenue" },
      { label: "Stay organized", icon: "📋", value: "productivity" },
      { label: "Build a business", icon: "🚀", value: "business" },
      { label: "Learn new skills", icon: "🧠", value: "learning" },
    ],
    multi: true,
  },
  {
    id: "focus",
    title: "What needs the most help right now?",
    subtitle: "Pick your #1 priority. Your agents will focus here first.",
    options: [
      { label: "Fitness & nutrition", icon: "🏋️", value: "fitness" },
      { label: "Content creation", icon: "✍️", value: "content" },
      { label: "Sales & leads", icon: "🎯", value: "sales" },
      { label: "Finances & budgeting", icon: "📊", value: "finance" },
      { label: "Building a product", icon: "⚡", value: "product" },
      { label: "Research & strategy", icon: "🔍", value: "research" },
    ],
    multi: false,
  },
  {
    id: "schedule",
    title: "When should your agents check in?",
    subtitle: "They'll send you updates and deliverables at these times.",
    options: [
      { label: "Morning (7-9 AM)", icon: "🌅", value: "morning" },
      { label: "Midday (12-1 PM)", icon: "☀️", value: "midday" },
      { label: "Evening (6-8 PM)", icon: "🌆", value: "evening" },
      { label: "Anytime", icon: "🔄", value: "anytime" },
    ],
    multi: false,
  },
  {
    id: "experience",
    title: "How much AI experience do you have?",
    subtitle: "No wrong answer. We'll adjust the experience for you.",
    options: [
      { label: "None — I'm new to this", icon: "🌱", value: "beginner" },
      { label: "Some — I've used ChatGPT", icon: "🌿", value: "intermediate" },
      { label: "A lot — I build with AI", icon: "🌳", value: "advanced" },
    ],
    multi: false,
  },
  {
    id: "channels",
    title: "Where should agents reach you?",
    subtitle: "Connect at least one channel to receive agent updates.",
    options: [
      { label: "Telegram", icon: "✈️", value: "telegram" },
      { label: "WhatsApp", icon: "💬", value: "whatsapp" },
      { label: "Email", icon: "📧", value: "email" },
      { label: "Dashboard only", icon: "🖥️", value: "dashboard" },
    ],
    multi: true,
  },
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  const question = QUESTIONS[step];
  const currentAnswers = answers[question.id] || [];
  const isLastStep = step === QUESTIONS.length - 1;
  const canProceed = currentAnswers.length > 0;

  function toggleAnswer(value: string) {
    setAnswers((prev) => {
      const current = prev[question.id] || [];
      if (question.multi) {
        const updated = current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value];
        return { ...prev, [question.id]: updated };
      }
      return { ...prev, [question.id]: [value] };
    });
  }

  function handleNext() {
    if (isLastStep) {
      // TODO: Save answers to Supabase
      router.push("/dashboard");
    } else {
      setStep((s) => s + 1);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="mb-8 flex gap-2">
          {QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-blue-500" : "bg-zinc-800"
              }`}
            />
          ))}
        </div>

        {/* Question */}
        <div className="mb-2 text-sm text-zinc-500">
          {step + 1} of {QUESTIONS.length}
        </div>
        <h1 className="mb-2 text-2xl font-bold">{question.title}</h1>
        <p className="mb-8 text-zinc-400">{question.subtitle}</p>

        {/* Options */}
        <div className="grid gap-3 sm:grid-cols-2">
          {question.options.map((option) => {
            const selected = currentAnswers.includes(option.value);
            return (
              <button
                key={option.value}
                onClick={() => toggleAnswer(option.value)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  selected
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-600"
                }`}
              >
                <span className="text-2xl">{option.icon}</span>
                <span className="text-sm font-medium">{option.label}</span>
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex gap-3">
          {step > 0 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium hover:bg-zinc-900 transition-colors"
            >
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`flex-1 rounded-full py-3 text-sm font-medium transition-colors ${
              canProceed
                ? "bg-white text-black hover:bg-zinc-200"
                : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
            }`}
          >
            {isLastStep ? "Launch My Office" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
