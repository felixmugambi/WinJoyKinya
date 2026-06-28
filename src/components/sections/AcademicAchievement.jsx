import { Trophy, ImageIcon } from "lucide-react";
import { achievements } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

const categoryColors = {
  "Science Fair": "from-emerald-400 to-teal-500",
  Debate: "from-blue-400 to-indigo-500",
  Award: "from-amber-400 to-orange-500",
  Certificate: "from-violet-400 to-purple-500",
  Leadership: "from-pink-400 to-rose-500",
  Competition: "from-cyan-400 to-sky-500",
};

export default function AcademicAchievement() {
  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Achievements"
          title="Academic Milestones"
          description="A timeline of awards, certificates, competitions, and recognitions that mark my academic journey."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-pink to-accent-cyan md:-translate-x-1/2" />

          <div className="space-y-12">
            {achievements.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex flex-col md:flex-row items-start gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-slate-950 md:-translate-x-1/2 z-10 mt-6" />

                  {/* Content card */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8" : "md:pl-8 md:ml-auto"}`}>
                    <div className="glass-card p-6 hover:-translate-y-1 transition-transform duration-300">
                      <div className="flex items-center gap-3 mb-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${categoryColors[item.category] || "from-primary-400 to-primary-600"}`}>
                          {item.category}
                        </span>
                        <span className="text-sm font-semibold text-primary-500">{item.year}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                        <Trophy size={18} className="text-amber-500" />
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Certificate placeholder */}
                      <div className="mt-4 p-4 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 text-slate-400 text-sm">
                        <ImageIcon size={16} />
                        {item.image ? (
                          <img src={item.image} alt={item.title} className="max-h-32 rounded-lg" />
                        ) : (
                          "Upload certificate / award image here"
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
