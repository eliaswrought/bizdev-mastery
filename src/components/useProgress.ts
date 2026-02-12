"use client";
import { useState, useEffect, useCallback } from "react";

interface Progress {
  completedLessons: string[];
  quizScores: Record<string, number>;
  scenariosCompleted: string[];
}

const DEFAULT: Progress = { completedLessons: [], quizScores: {}, scenariosCompleted: [] };
const KEY = "bizdev-progress";

function load(): Progress {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT;
  } catch { return DEFAULT; }
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(DEFAULT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setProgress(load()); setLoaded(true); }, []);

  const save = useCallback((p: Progress) => {
    setProgress(p);
    localStorage.setItem(KEY, JSON.stringify(p));
  }, []);

  const completeLesson = useCallback((id: string) => {
    const p = load();
    if (!p.completedLessons.includes(id)) {
      p.completedLessons = [...p.completedLessons, id];
      save(p);
    }
  }, [save]);

  const saveQuizScore = useCallback((lessonId: string, score: number) => {
    const p = load();
    p.quizScores = { ...p.quizScores, [lessonId]: score };
    save(p);
  }, [save]);

  const completeScenario = useCallback((id: string) => {
    const p = load();
    if (!p.scenariosCompleted.includes(id)) {
      p.scenariosCompleted = [...p.scenariosCompleted, id];
      save(p);
    }
  }, [save]);

  const resetProgress = useCallback(() => { save(DEFAULT); }, [save]);

  return { progress, loaded, completeLesson, saveQuizScore, completeScenario, resetProgress };
}
