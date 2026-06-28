import { BookOpen, Monitor, Sparkles, Target, Star } from "lucide-react";
import { books, learningJourney } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

export default function LearningJourney() {
  return (
    <section id="learning" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Always Learning"
          title="My Learning Journey"
          description="Books, courses, new skills, and the ongoing adventure of personal development."
        />

        {/* Books */}
        <ScrollReveal>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BookOpen size={22} className="text-primary-500" />
            Favorite Books
          </h3>
        </ScrollReveal>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-16">
          {books.map((book, i) => (
            <ScrollReveal key={book.title} delay={i * 0.08}>
              <div className="glass-card p-4 text-center group hover:-translate-y-2 transition-transform">
                <div className="relative mx-auto w-24 h-36 mb-3 rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                  <img src={book.cover} alt={book.title} className="w-full h-full object-cover" loading="lazy" />
                  <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${book.status === "Reading" ? "bg-accent-amber" : "bg-accent-emerald"}`}>
                    {book.status}
                  </span>
                </div>
                <h4 className="font-bold text-sm mb-1 line-clamp-2">{book.title}</h4>
                <p className="text-xs text-slate-500 mb-2">{book.author}</p>
                <div className="flex justify-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      size={12}
                      className={j < book.rating ? "text-amber-400 fill-amber-400" : "text-slate-300"}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Courses */}
          <ScrollReveal>
            <div className="glass-card p-6 h-full">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Monitor size={20} className="text-accent-cyan" />
                Online Courses
              </h3>
              <ul className="space-y-4">
                {learningJourney.courses.map((course) => (
                  <li key={course.name} className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-sm">{course.name}</p>
                      <p className="text-xs text-slate-500">{course.platform}</p>
                    </div>
                    <span className={`shrink-0 px-2 py-1 rounded-full text-[10px] font-bold ${course.status === "Completed" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"}`}>
                      {course.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* New Skills */}
          <ScrollReveal delay={0.1}>
            <div className="glass-card p-6 h-full">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Sparkles size={20} className="text-accent-pink" />
                Currently Learning
              </h3>
              <div className="flex flex-wrap gap-2">
                {learningJourney.newSkills.map((skill) => (
                  <span key={skill} className="px-3 py-2 rounded-xl bg-gradient-to-r from-primary-50 to-pink-50 dark:from-primary-900/20 dark:to-pink-900/20 text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                <p className="text-sm flex items-start gap-2">
                  <Target size={16} className="text-primary-500 shrink-0 mt-0.5" />
                  {learningJourney.readingGoal}
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Development Timeline */}
          <ScrollReveal delay={0.2}>
            <div className="glass-card p-6 h-full">
              <h3 className="text-lg font-bold mb-4">Personal Development</h3>
              <ul className="space-y-4">
                {learningJourney.development.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-pink text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
