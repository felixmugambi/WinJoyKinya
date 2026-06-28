import * as LucideIcons from "lucide-react";
import { communityImpact } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";
import { AnimatedCounter } from "../ui/AnimatedCounter";

export default function CommunityImpact() {
  return (
    <section id="impact" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Making a Difference"
          title="Community Impact"
          description="Volunteering, environmental action, and leadership experiences that create real change in my community."
        />

        {/* Impact Stats */}
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {communityImpact.stats.map((stat) => (
              <div key={stat.label} className="glass-card p-6 text-center hover:scale-105 transition-transform">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Story Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {communityImpact.stories.map((story, i) => {
            const Icon = LucideIcons[story.icon] || LucideIcons.Heart;
            return (
              <ScrollReveal key={story.title} delay={i * 0.1}>
                <article className="glass-card p-8 group hover:-translate-y-1 transition-transform h-full">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white group-hover:scale-110 transition-transform">
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2">{story.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                        {story.description}
                      </p>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                        <LucideIcons.TrendingUp size={12} />
                        {story.impact}
                      </span>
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
