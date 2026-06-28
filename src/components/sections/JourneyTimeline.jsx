import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Layers, Star, Zap, Rocket, Brain, ChevronRight,
  Wand2, BookOpen, Trophy,
} from "lucide-react";
import { journeyTimeline, student } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

const iconMap = { Sparkles, Layers, Star, Zap, Rocket };

const aiInsights = {
  0: "Foundation years: curiosity and academic excellence took root early, setting the stage for future leadership.",
  1: "Transition period: discovered passion for technology and public speaking — two skills that would define the journey ahead.",
  2: "Leadership emergence: began taking initiative in community projects, developing organizational and interpersonal skills.",
  3: "Innovation phase: combining STEM knowledge with real-world impact through science fairs, coding, and volunteer work.",
  4: "Future trajectory: on track for STEM university education, entrepreneurship, and sustained community leadership.",
};

export default function JourneyTimeline() {
  const [activeIndex, setActiveIndex] = useState(3);
  const active = journeyTimeline[activeIndex];
  const ActiveIcon = iconMap[active.icon] || Star;

  return (
    <section id="journey" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-pink/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <SectionHeader
          label="AI-Powered Feature"
          title="Student Journey Timeline"
          description={`An intelligent visualization of ${student.name.split(" ")[0]}'s growth from primary school through Grade 10 — and beyond.`}
        />

        {/* AI Badge */}
        <ScrollReveal>
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium">
              <Wand2 size={16} className="text-primary-500" />
              <span>AI-Generated Growth Insights</span>
              <Brain size={16} className="text-accent-pink" />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Timeline Navigation */}
          <ScrollReveal className="lg:col-span-4">
            <div className="space-y-3">
              {journeyTimeline.map((item, i) => {
                const Icon = iconMap[item.icon] || Star;
                const isActive = i === activeIndex;
                return (
                  <button
                    key={item.period}
                    onClick={() => setActiveIndex(i)}
                    className={`w-full text-left p-4 rounded-2xl transition-all duration-300 flex items-center gap-4 group ${
                      isActive
                        ? "glass-card shadow-lg shadow-primary-500/10 border-primary-500/30"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl transition-colors ${
                      isActive
                        ? "bg-gradient-to-br from-primary-500 to-accent-pink text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:text-primary-500"
                    }`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-bold truncate ${isActive ? "text-primary-500" : ""}`}>
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{item.period}</p>
                    </div>
                    <ChevronRight size={16} className={`shrink-0 transition-transform ${isActive ? "text-primary-500 translate-x-1" : "text-slate-400"}`} />
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Active Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${
                    active.isFuture
                      ? "from-accent-pink to-primary-500"
                      : "from-primary-500 to-accent-cyan"
                  } text-white`}>
                    <ActiveIcon size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{active.title}</h3>
                    <p className="text-sm text-slate-500">{active.period}</p>
                  </div>
                  {active.isFuture && (
                    <span className="ml-auto px-3 py-1 rounded-full text-xs font-bold bg-accent-pink/10 text-accent-pink">
                      Future Vision
                    </span>
                  )}
                </div>

                {/* AI Insight */}
                <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-primary-50 to-pink-50 dark:from-primary-900/20 dark:to-pink-900/20 border border-primary-100 dark:border-primary-800/30">
                  <div className="flex items-start gap-3">
                    <Brain size={20} className="text-primary-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-primary-500 uppercase tracking-wide mb-1">AI Insight</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {aiInsights[activeIndex]}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Memorable Moment */}
                <div className="mb-8 p-4 rounded-xl border-l-4 border-accent-amber bg-amber-50/50 dark:bg-amber-900/10">
                  <p className="text-xs font-bold text-accent-amber uppercase tracking-wide mb-1 flex items-center gap-1">
                    <Sparkles size={12} /> Memorable Moment
                  </p>
                  <p className="text-sm italic text-slate-600 dark:text-slate-400">
                    &ldquo;{active.moment}&rdquo;
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Achievements */}
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
                      <Trophy size={16} className="text-amber-500" />
                      Achievements
                    </h4>
                    <ul className="space-y-2">
                      {active.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills Gained */}
                  <div>
                    <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
                      <BookOpen size={16} className="text-accent-cyan" />
                      Skills Gained
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {active.skills.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
