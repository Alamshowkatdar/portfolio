import { languageColor } from "@/lib/github";

export function LanguageDonut({
  languages,
}: {
  languages: { name: string; count: number }[];
}) {
  const total = languages.reduce((sum, language) => sum + language.count, 0) || 1;
  let cursor = 0;

  const stops = languages.map((language) => {
    const start = (cursor / total) * 360;
    cursor += language.count;
    const end = (cursor / total) * 360;
    return `${languageColor(language.name)} ${start}deg ${end}deg`;
  });

  return (
    <div
      className="relative h-28 w-28 shrink-0 rounded-full"
      style={{ background: `conic-gradient(${stops.join(", ")})` }}
      role="img"
      aria-label={`Language split: ${languages
        .map((l) => `${l.name} ${Math.round((l.count / total) * 100)}%`)
        .join(", ")}`}
    >
      <div className="absolute inset-[9px] flex flex-col items-center justify-center rounded-full bg-[rgb(var(--bg))]">
        <span className="font-display text-lg leading-none">
          {Math.round((languages[0]?.count / total) * 100)}%
        </span>
        <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
          {languages[0]?.name}
        </span>
      </div>
    </div>
  );
}
