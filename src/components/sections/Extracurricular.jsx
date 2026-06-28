import * as LucideIcons from "lucide-react";
import { activities } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

export default function Extracurricular() {
  return (
    <section id="activities" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Beyond the Classroom"
          title="Extracurricular Activities"
          description="Sports, clubs, leadership, and volunteering — where I develop character and build lasting friendships."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, i) => {
            const Icon = LucideIcons[activity.icon] || LucideIcons.Star;
            return (
              <ScrollReveal key={activity.title} delay={i * 0.08}>
                <article className="glass-card overflow-hidden group hover:-translate-y-2 transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 dark:bg-slate-900/90 text-primary-500">
                      <Icon size={20} />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-xs font-semibold text-primary-500 uppercase tracking-wide mb-1">
                      {activity.role}
                    </span>
                    <h3 className="text-lg font-bold mb-2">{activity.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-1 leading-relaxed">
                      {activity.description}
                    </p>
                    <div className="space-y-2">
                      {activity.achievements.map((a) => (
                        <div key={a} className="flex items-center gap-2 text-xs font-medium text-accent-emerald">
                          <LucideIcons.CheckCircle size={14} />
                          {a}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
