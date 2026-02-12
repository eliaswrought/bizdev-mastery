"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import { resources, Resource } from "@/data/resources";

const types = ["all", "book", "podcast", "tool", "framework", "newsletter"] as const;
const icons: Record<string, string> = { book: "📖", podcast: "🎙️", tool: "🛠️", framework: "📐", newsletter: "📬" };

export default function ResourcesPage() {
  const [filter, setFilter] = useState<string>("all");
  const filtered = filter === "all" ? resources : resources.filter((r) => r.type === filter);

  return (
    <>
      <div className="flex-1 pb-24 px-4 pt-6">
        <h1 className="text-2xl font-bold mb-1">Resource Library</h1>
        <p className="text-neutral-400 text-sm mb-4">Curated books, podcasts, tools, and frameworks</p>

        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 -mx-1 px-1">
          {types.map((t) => (
            <button key={t} onClick={() => setFilter(t)} className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${filter === t ? "bg-purple-600 text-white" : "bg-neutral-800 text-neutral-400 hover:text-neutral-200"}`}>
              {t === "all" ? "All" : `${icons[t]} ${t.charAt(0).toUpperCase() + t.slice(1)}s`}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((r, i) => (
            <ResourceCard key={i} resource={r} />
          ))}
        </div>
      </div>
      <Nav />
    </>
  );
}

function ResourceCard({ resource: r }: { resource: Resource }) {
  return (
    <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
      <div className="flex items-start gap-3">
        <span className="text-xl">{icons[r.type]}</span>
        <div className="flex-1">
          <h3 className="font-semibold text-sm">{r.title}</h3>
          {r.author && <p className="text-xs text-purple-400 mt-0.5">{r.author}</p>}
          <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{r.description}</p>
          {r.url && (
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-400 hover:text-indigo-300 mt-2 inline-block">
              Visit →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
