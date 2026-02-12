"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Learn", icon: "📚" },
  { href: "/scenarios", label: "Practice", icon: "🎭" },
  { href: "/resources", label: "Resources", icon: "🔗" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-neutral-900/95 backdrop-blur border-t border-neutral-800 z-50">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((t) => {
          const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
          return (
            <Link key={t.href} href={t.href} className={`flex-1 flex flex-col items-center py-3 text-xs transition-colors ${active ? "text-purple-400" : "text-neutral-500 hover:text-neutral-300"}`}>
              <span className="text-lg mb-0.5">{t.icon}</span>
              {t.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
