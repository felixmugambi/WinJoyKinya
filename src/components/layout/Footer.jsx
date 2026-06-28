import { Heart } from "lucide-react";
import { navLinks, footerQuote, student } from "../../data/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-900 dark:bg-slate-950 text-slate-300 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-pink/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <blockquote className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display text-xl sm:text-2xl italic text-white/90 leading-relaxed">
            &ldquo;{footerQuote.split(" — ")[0]}&rdquo;
          </p>
          <cite className="block mt-3 text-sm text-primary-300 not-italic">
            — {footerQuote.split(" — ")[1]}
          </cite>
        </blockquote>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-12 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-primary-400 transition-colors text-center sm:text-left"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>&copy; {year} {student.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-accent-pink" /> in Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}
