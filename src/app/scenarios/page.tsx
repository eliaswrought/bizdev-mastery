"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import { scenarios } from "@/data/scenarios";
import { useProgress } from "@/components/useProgress";

export default function ScenariosPage() {
  const { progress, completeScenario } = useProgress();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  const active = scenarios.find((s) => s.id === activeId);

  const handleSelect = (idx: number) => {
    setSelected(idx);
    if (active && active.choices[idx].isCorrect) {
      completeScenario(active.id);
    }
  };

  if (active) {
    return (
      <>
        <div className="flex-1 pb-24 px-4 pt-6">
          <button onClick={() => { setActiveId(null); setSelected(null); }} className="text-purple-400 text-sm mb-4">← Back</button>

          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-400">{active.category}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${active.difficulty === "Beginner" ? "bg-green-900/30 text-green-400" : active.difficulty === "Intermediate" ? "bg-yellow-900/30 text-yellow-400" : "bg-red-900/30 text-red-400"}`}>
              {active.difficulty}
            </span>
          </div>
          <h1 className="text-xl font-bold mt-2 mb-4">{active.title}</h1>

          <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800 mb-6">
            <p className="text-sm text-neutral-300 leading-relaxed">{active.situation}</p>
          </div>

          <h3 className="text-sm font-semibold text-neutral-400 mb-3">What do you do?</h3>
          <div className="space-y-3">
            {active.choices.map((c, i) => {
              const isSelected = selected === i;
              return (
                <button
                  key={i}
                  onClick={() => selected === null && handleSelect(i)}
                  className={`w-full text-left p-4 rounded-xl text-sm border transition-all ${
                    selected === null ? "border-neutral-800 hover:border-neutral-600 text-neutral-300" :
                    isSelected && c.isCorrect ? "border-green-500 bg-green-500/10" :
                    isSelected && !c.isCorrect ? "border-red-500 bg-red-500/10" :
                    c.isCorrect && selected !== null ? "border-green-500/50 bg-green-500/5" :
                    "border-neutral-800 opacity-50"
                  }`}
                >
                  <p className={isSelected && c.isCorrect ? "text-green-300" : isSelected && !c.isCorrect ? "text-red-300" : ""}>{c.text}</p>
                  {selected !== null && (isSelected || c.isCorrect) && (
                    <p className="text-xs mt-2 text-neutral-400">{c.feedback}</p>
                  )}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <button onClick={() => { setActiveId(null); setSelected(null); }} className="w-full mt-6 py-3 rounded-xl font-semibold text-sm bg-neutral-800 hover:bg-neutral-700">
              Next Scenario →
            </button>
          )}
        </div>
        <Nav />
      </>
    );
  }

  return (
    <>
      <div className="flex-1 pb-24 px-4 pt-6">
        <h1 className="text-2xl font-bold mb-1">Practice Scenarios</h1>
        <p className="text-neutral-400 text-sm mb-6">Test your instincts with real-world BD situations</p>

        <div className="space-y-3">
          {scenarios.map((s) => {
            const done = progress.scenariosCompleted.includes(s.id);
            return (
              <button key={s.id} onClick={() => setActiveId(s.id)} className="w-full text-left bg-neutral-900 rounded-xl p-4 border border-neutral-800 hover:border-neutral-700 transition-colors active:scale-[0.98]">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 ${done ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-500"}`}>
                    {done ? "✓" : "?"}
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">{s.title}</h3>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs text-neutral-500">{s.category}</span>
                      <span className={`text-xs ${s.difficulty === "Beginner" ? "text-green-400" : s.difficulty === "Intermediate" ? "text-yellow-400" : "text-red-400"}`}>
                        {s.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
      <Nav />
    </>
  );
}
