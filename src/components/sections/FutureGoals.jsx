import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { futureGoals } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

export default function FutureGoals() {
  return (
    <section id="goals" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Vision Board"
          title="Future Goals"
          description="Where I'm headed — short-term milestones and long-term dreams that guide my journey."
        />

        {/* Short-term */}
        <ScrollReveal>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <LucideIcons.Target size={22} className="text-primary-500" />
            Short-Term Goals
          </h3>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {futureGoals.shortTerm.map((goal, i) => {
            const Icon = LucideIcons[goal.icon] || LucideIcons.Star;
            return (
              <ScrollReveal key={goal.title} delay={i * 0.1}>
                <div className="glass-card p-6 hover:-translate-y-2 transition-all duration-300 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-accent-pink text-white">
                      <Icon size={20} />
                    </div>
                    <h4 className="font-bold">{goal.title}</h4>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                    {goal.description}
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span>Progress</span>
                      <span className="text-primary-500">{goal.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${goal.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-pink"
                      />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Long-term Vision Board */}
        <ScrollReveal>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <LucideIcons.Rocket size={22} className="text-accent-pink" />
            Long-Term Vision
          </h3>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {futureGoals.longTerm.map((goal, i) => {
            const Icon = LucideIcons[goal.icon] || LucideIcons.Star;
            return (
              <ScrollReveal key={goal.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ rotate: i % 2 === 0 ? 1 : -1, scale: 1.03 }}
                  className="relative glass-card p-6 h-full overflow-hidden"
                >
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary-500/10 to-accent-pink/10 rounded-full" />
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary-100 text-primary-600 dark:bg-primary-900/40 dark:text-primary-300 mb-4">
                    {goal.year}
                  </span>
                  <Icon size={28} className="text-primary-500 mb-3" />
                  <h4 className="font-bold mb-2">{goal.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {goal.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
