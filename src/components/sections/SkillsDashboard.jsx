import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

function ProgressBar({ skill, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{skill.name}</span>
        <span className="text-primary-500 font-bold">{skill.level}%</span>
      </div>
      <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-pink"
        />
      </div>
    </div>
  );
}

function CircularChart({ skill, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="currentColor" strokeWidth="8" className="text-slate-200 dark:text-slate-700" />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="url(#skillGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={inView ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
            transition={{ duration: 1.5, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold gradient-text">{skill.level}%</span>
        </div>
      </div>
      <span className="mt-3 text-sm font-medium text-center">{skill.name}</span>
    </div>
  );
}

export default function SkillsDashboard() {
  const barSkills = skills.filter((s) => s.type === "bar");
  const circleSkills = skills.filter((s) => s.type === "circle");

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Skills"
          title="Skills Dashboard"
          description="A snapshot of my growing abilities — from communication to critical thinking."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <ScrollReveal>
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold mb-8">Core Competencies</h3>
              <div className="space-y-6">
                {barSkills.map((skill, i) => (
                  <ProgressBar key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="glass-card p-8">
              <h3 className="text-xl font-bold mb-8">Technical & Analytical</h3>
              <div className="grid grid-cols-2 gap-8">
                {circleSkills.map((skill, i) => (
                  <CircularChart key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
