import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/lib/site";

const tech = [
  "Kotlin",
  "Jetpack Compose",
  "Rust",
  "Tauri 2",
  "TypeScript",
  "Next.js",
  "React",
  "Room",
  "Bluetooth HID",
  "Vulkan",
  "Linux",
  "Tailwind CSS",
  "Ollama",
  "Git",
];

export function Stack() {
  return (
    <section id="stack" className="container-page scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <SectionHeader
          eyebrow="03 — Stack & principles"
          title="Boring tools. Unreasonable results."
          description="I would rather ship a small Kotlin app that survives airplane mode than a beautiful architecture diagram. These are the tools I reach for, and the rules I keep."
        />
      </Reveal>

      <Reveal delay={80}>
        <div className="marquee-mask group mt-10 overflow-hidden rounded-2xl border border-line/10 bg-surface/[0.025] py-4">
          <div className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
            {[...tech, ...tech].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line/10 bg-surface/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
              >
                <span className="h-1 w-1 rounded-full bg-accent/70" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {site.principles.map((principle, index) => (
          <Reveal key={principle.title} delay={index * 80}>
            <div className="card card-hover flex h-full flex-col p-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-display text-lg">{principle.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {principle.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
