import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="container-page scroll-mt-24 py-16 sm:py-24">
      <Reveal>
        <SectionHeader
          eyebrow="04 — FAQ"
          title="Quick answers, plain language."
          description="A short summary of who I am, what I build, and where to find the work."
        />
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {site.faqs.map((faq, index) => (
          <Reveal key={faq.question} delay={index * 60}>
            <article className="card card-hover h-full p-6">
              <h3 className="font-display text-lg leading-snug">{faq.question}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
