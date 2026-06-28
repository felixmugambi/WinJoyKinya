import { useState } from "react";
import { Mail, MapPin, School, Send, Globe, Code2, Camera, AtSign } from "lucide-react";
import { student } from "../../data/content";
import SectionHeader from "../ui/SectionHeader";
import ScrollReveal from "../ui/ScrollReveal";

const socialIcons = [
  { icon: Globe, href: student.social.linkedin, label: "LinkedIn" },
  { icon: Code2, href: student.social.github, label: "GitHub" },
  { icon: Camera, href: student.social.instagram, label: "Instagram" },
  { icon: AtSign, href: student.social.twitter, label: "Twitter" },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Get in Touch"
          title="Contact Me"
          description="Have a question, opportunity, or just want to connect? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Info */}
          <ScrollReveal className="lg:col-span-2">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <a href={`mailto:${student.email}`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-500 transition-colors">
                    {student.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                  <School size={22} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">School</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{student.school}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-500">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Location</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{student.location}</p>
                </div>
              </div>

              
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal delay={0.15} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-shadow resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Send size={18} />
                {submitted ? "Message Sent!" : "Send Message"}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
