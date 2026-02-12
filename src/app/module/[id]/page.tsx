"use client";
import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { modules } from "@/data/curriculum";
import { useProgress } from "@/components/useProgress";

export default function ModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const mod = modules.find((m) => m.id === id);
  const { progress } = useProgress();

  if (!mod) return <div className="p-6 text-center text-neutral-400">Module not found</div>;

  return (
    <>
      <div className="flex-1 pb-24 px-4 pt-6">
        <button onClick={() => router.back()} className="text-purple-400 text-sm mb-4 flex items-center gap-1 hover:text-purple-300">
          ← Back
        </button>
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-2xl`}>
            {mod.icon}
          </div>
          <div>
            <h1 className="text-xl font-bold">{mod.title}</h1>
            <p className="text-sm text-neutral-400">{mod.description}</p>
          </div>
        </div>

        <div className="space-y-3">
          {mod.lessons.map((lesson, i) => {
            const done = progress.completedLessons.includes(lesson.id);
            const score = progress.quizScores[lesson.id];
            return (
              <Link key={lesson.id} href={`/module/${id}/${lesson.id}`} className="block bg-neutral-900 rounded-xl p-4 border border-neutral-800 hover:border-neutral-700 transition-colors active:scale-[0.98]">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${done ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-500"}`}>
                    {done ? "✓" : i + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{lesson.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-neutral-500">{lesson.duration}</span>
                      {score !== undefined && (
                        <span className="text-xs text-purple-400">Quiz: {score}%</span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <Nav />
    </>
  );
}
