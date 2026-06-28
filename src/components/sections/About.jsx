import {
  Crown, Palette, Cpu, HeartHandshake, GraduationCap, Sprout, Target, Sparkles,
} from "lucide-react";
import { student, coreValues, interests, aspirations } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

const iconMap = { Crown, Palette, Cpu, HeartHandshake, GraduationCap, Sprout };

export default function About() {
  return (
    <section id="about" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="About Me"
          title="My Story & Values"
          description="Get to know me — my journey, passions, and what drives me forward."
        />

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <ScrollReveal>
            <div className="glass-card p-8 h-full">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Sparkles className="text-primary-500" size={24} />
                Personal Story
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                Growing up, I discovered early on that learning is my superpower.
                From building my first science project in primary school to leading community initiatives
                today, every experience has shaped who I am becoming.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I believe that education combined with action can transform communities. Whether I&apos;m
                developing something, debating policy, or planting trees, I approach every challenge with
                curiosity and determination.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="glass-card p-8 h-full">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="text-accent-pink" size={24} />
                Future Aspirations
              </h3>
              <ul className="space-y-3">
                {aspirations.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-pink shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* Core Values Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {coreValues.map((value, i) => {
            const Icon = iconMap[value.icon];
            return (
              <ScrollReveal key={value.title} delay={i * 0.08}>
                <div className="glass-card p-6 group hover:-translate-y-2 transition-all duration-300 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h4 className="text-lg font-bold mb-2">{value.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Interests */}
        <ScrollReveal>
          <div className="text-center">
            <h3 className="text-xl font-bold mb-6">Interests & Hobbies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {interests.map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-2 rounded-full glass text-sm font-medium hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:scale-105 transition-all cursor-default"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
