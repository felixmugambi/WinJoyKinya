import { motion } from "framer-motion";

export default function SectionHeader({ label, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-3xl mx-auto mb-16"
    >
      {label && (
        <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wide uppercase rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/40 dark:text-primary-300">
          {label}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
