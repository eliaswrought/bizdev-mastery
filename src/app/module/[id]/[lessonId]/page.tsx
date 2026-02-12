"use client";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { modules } from "@/data/curriculum";
import { useProgress } from "@/components/useProgress";

function SimpleMarkdown({ content }: { content: string }) {
  // Basic markdown to HTML
  const html = content
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/❌/g, '<span style="color:#ef4444">❌</span>')
    .replace(/✅/g, '<span style="color:#22c55e">✅</span>')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\|(.+)\|/g, (match) => {
      const cells = match.split('|').filter(Boolean).map(c => c.trim());
      if (cells.every(c => /^-+$/.test(c))) return '';
      return '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
    });

  return <div className="lesson-content" dangerouslySetInnerHTML={{ __html: `<p>${html}</p>` }} />;
}

export default function LessonPage({ params }: { params: Promise<{ id: string; lessonId: string }> }) {
  const { id, lessonId } = use(params);
  const router = useRouter();
  const { progress, completeLesson, saveQuizScore } = useProgress();

  const mod = modules.find((m) => m.id === id);
  const lesson = mod?.lessons.find((l) => l.id === lessonId);

  const [showQuiz, setShowQuiz] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!mod || !lesson) return <div className="p-6 text-center text-neutral-400">Lesson not found</div>;

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    const correct = lesson.quiz.filter((q, i) => answers[i] === q.correctIndex).length;
    const score = Math.round((correct / lesson.quiz.length) * 100);
    saveQuizScore(lesson.id, score);
    completeLesson(lesson.id);
  };

  const handleComplete = () => {
    completeLesson(lesson.id);
    if (lesson.quiz.length > 0) {
      setShowQuiz(true);
    } else {
      router.back();
    }
  };

  const isComplete = progress.completedLessons.includes(lesson.id);

  return (
    <>
      <div className="flex-1 pb-24 px-4 pt-6">
        <button onClick={() => router.back()} className="text-purple-400 text-sm mb-4 flex items-center gap-1 hover:text-purple-300">
          ← Back to {mod.title}
        </button>

        <div className="mb-4">
          <span className="text-xs text-purple-400 font-medium">{mod.title}</span>
          <h1 className="text-xl font-bold mt-1">{lesson.title}</h1>
          <span className="text-xs text-neutral-500">{lesson.duration} read</span>
        </div>

        {!showQuiz ? (
          <>
            <SimpleMarkdown content={lesson.content} />

            {/* Key Takeaways */}
            <div className="bg-neutral-900 rounded-xl p-4 mt-6 border border-purple-900/30">
              <h3 className="font-semibold text-sm text-purple-400 mb-3">🔑 Key Takeaways</h3>
              <ul className="space-y-2">
                {lesson.keyTakeaways.map((t, i) => (
                  <li key={i} className="text-sm text-neutral-300 flex gap-2">
                    <span className="text-purple-400 shrink-0">•</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <button onClick={handleComplete} className="w-full mt-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all active:scale-[0.98]">
              {isComplete ? (lesson.quiz.length > 0 ? "Retake Quiz" : "✓ Completed") : (lesson.quiz.length > 0 ? "Complete & Take Quiz" : "Mark Complete")}
            </button>
          </>
        ) : (
          <>
            <h2 className="text-lg font-bold mb-4">📝 Quiz</h2>
            <div className="space-y-6">
              {lesson.quiz.map((q, qi) => (
                <div key={qi} className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
                  <p className="font-medium text-sm mb-3">{q.question}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => {
                      const selected = answers[qi] === oi;
                      const isCorrect = submitted && oi === q.correctIndex;
                      const isWrong = submitted && selected && oi !== q.correctIndex;
                      return (
                        <button
                          key={oi}
                          onClick={() => !submitted && setAnswers({ ...answers, [qi]: oi })}
                          className={`w-full text-left p-3 rounded-lg text-sm transition-colors border ${
                            isCorrect ? "border-green-500 bg-green-500/10 text-green-300" :
                            isWrong ? "border-red-500 bg-red-500/10 text-red-300" :
                            selected ? "border-purple-500 bg-purple-500/10 text-purple-300" :
                            "border-neutral-800 hover:border-neutral-700 text-neutral-400"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs mt-2 text-neutral-400 bg-neutral-800/50 rounded-lg p-2">
                      {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {!submitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length < lesson.quiz.length}
                className="w-full mt-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Submit Answers
              </button>
            ) : (
              <div className="mt-6 space-y-3">
                <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800 text-center">
                  <p className="text-2xl font-bold text-purple-400">
                    {lesson.quiz.filter((q, i) => answers[i] === q.correctIndex).length}/{lesson.quiz.length} Correct
                  </p>
                  <p className="text-sm text-neutral-400 mt-1">
                    {progress.quizScores[lesson.id] === 100 ? "Perfect score! 🎉" : "Review the explanations above and try again!"}
                  </p>
                </div>
                <button onClick={() => router.back()} className="w-full py-3 rounded-xl font-semibold text-sm bg-neutral-800 hover:bg-neutral-700 transition-colors">
                  Back to Module
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <Nav />
    </>
  );
}
