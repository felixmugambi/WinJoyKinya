import { motion } from "framer-motion";
import {
  MapPin, Download, Mail, ArrowDown, BookOpen, Award, Heart, Users,
} from "lucide-react";
import { student, stats } from "../../data/content";
import JOY from "../../assets/JOY.jpg";

const iconMap = { BookOpen, Award, Heart, Users };

export default function Hero() {
  const taglineWords = student.tagline.split(" • ");

  return (
    <section id="hero" className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-10 w-64 h-64 bg-primary-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-10 w-80 h-80 bg-accent-pink/10 rounded-full blur-3xl"
        />
        {/* Educational illustration SVG */}
        <svg className="absolute bottom-10 right-10 w-32 h-32 opacity-10 dark:opacity-5" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 5L5 25v30c0 20 20 35 45 40 25-5 45-20 45-40V25L50 5z" />
          <path d="M50 15L20 30v20c0 12 12 22 30 26 18-4 30-14 30-26V30L50 15z" fill="white" opacity="0.3" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary-500 via-accent-pink to-accent-cyan rounded-3xl blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden glass-card">
                <img
                  src={JOY}
                  alt={`${student.name} — professional student photo placeholder`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <span className="text-white text-sm font-medium">{student.grade}</span>
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-accent-emerald text-white text-xs font-bold shadow-lg"
              >
                Available for Opportunities
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6"
            >
              <MapPin size={14} className="text-primary-500" />
              {student.location} &bull; {student.grade}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">{student.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6"
            >
              {taglineWords.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.15 }}
                  className="px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300"
                >
                  {word}
                </motion.span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              {student.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap justify-center lg:justify-start gap-4 mb-12"
            >
              <a href="#contact" className="btn-secondary">
                <Mail size={18} />
                Contact Me
              </a>
            </motion.div>

            {/* Stats */}
            {/** 
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat) => {
                const Icon = iconMap[stat.icon];
                return (
                  <div key={stat.label} className="glass-card p-4 text-center hover:scale-105 transition-transform">
                    <Icon size={20} className="mx-auto mb-2 text-primary-500" />
                    <div className="text-2xl font-bold gradient-text">
                      <AnimatedCounter value={stat.value} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>
            */}
          </div>
        </div>


        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" aria-label="Scroll to about section">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-slate-400 hover:text-primary-500 transition-colors"
            >
              <ArrowDown size={24} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
