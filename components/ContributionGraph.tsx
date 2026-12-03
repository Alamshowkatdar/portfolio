import { contributionWeeks } from "@/lib/github";

function cellColor(count: number) {
  if (count === 0) return "rgb(var(--line) / 0.07)";
  if (count <= 2) return "rgb(var(--accent) / 0.3)";
  if (count <= 5) return "rgb(var(--accent) / 0.55)";
  if (count <= 9) return "rgb(var(--accent) / 0.78)";
  return "rgb(var(--accent) / 1)";
}

export function ContributionGraph() {
  const weeks = contributionWeeks();

  return (
    <div className="mt-5">
      <div className="flex w-full gap-[3px]">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-1 flex-col gap-[3px]">
            {Array.from({ length: 7 }).map((_, dayIndex) => {
              const day = week[dayIndex];
              return (
                <div
                  key={dayIndex}
                  className="aspect-square w-full rounded-[2px] transition-transform duration-200 hover:scale-125"
                  style={{ backgroundColor: day ? cellColor(day.count) : "transparent" }}
                  title={
                    day
                      ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
                      : undefined
                  }
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-muted">
        <span>52 weeks</span>
        <span className="flex items-center gap-1.5">
          less
          {[0, 1, 3, 6, 10].map((n) => (
            <span
              key={n}
              className="h-2.5 w-2.5 rounded-[2px]"
              style={{ backgroundColor: cellColor(n) }}
            />
          ))}
          more
        </span>
      </div>
    </div>
  );
}
