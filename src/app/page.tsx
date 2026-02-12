"use client";
import Link from "next/link";
import Nav from "@/components/Nav";
import { modules } from "@/data/curriculum";
import { useProgress } from "@/components/useProgress";

export default function Home() {
  const { progress, loaded } = useProgress();
  const totalLessons = modules.reduce((n, m) => n + m.lessons.length, 0);
  const completed = progress.completedLessons.length;
  const pct = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;

  return (
    <>
      <div className="flex-1 pb-24 px-4 pt-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold">BizDev Mastery</h1>
          <p className="text-neutral-400 text-sm mt-1">Your path to elite business development</p>
        </div>

        {/* Progress Card */}
        {loaded && (
          <div className="bg-neutral-900 rounded-2xl p-4 mb-6 border border-neutral-800">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-neutral-400">Overall Progress</span>
              <span className="text-sm font-semibold text-purple-400">{pct}%</span>
            </div>
            <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-neutral-500 mt-2">{completed} of {totalLessons} lessons completed</p>
          </div>
        )}

        {/* Module Grid */}
        <div className="space-y-3">
          {modules.map((m) => {
            const done = m.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
            const total = m.lessons.length;
            return (
              <Link key={m.id} href={`/module/${m.id}`} className="block bg-neutral-900 rounded-2xl p-4 border border-neutral-800 hover:border-neutral-700 transition-colors active:scale-[0.98]">
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-xl shrink-0`}>
                    {m.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm">{m.title}</h3>
                    <p className="text-xs text-neutral-500 mt-0.5 line-clamp-1">{m.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-600 rounded-full transition-all" style={{ width: `${total > 0 ? (done / total) * 100 : 0}%` }} />
                      </div>
                      <span className="text-xs text-neutral-500 shrink-0">{done}/{total}</span>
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
