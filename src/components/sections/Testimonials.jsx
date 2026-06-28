import { Quote } from "lucide-react";
import { testimonials } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Kind Words"
          title="Testimonials"
          description="Recommendations and feedback from teachers, mentors, club leaders, and peers."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <blockquote className="glass-card p-8 relative hover:-translate-y-1 transition-transform h-full flex flex-col">
                <Quote size={32} className="text-primary-200 dark:text-primary-800 mb-4" />
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed italic flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-pink flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <cite className="font-bold not-italic">{t.name}</cite>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
