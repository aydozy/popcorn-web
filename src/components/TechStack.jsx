import { motion } from "framer-motion";
import { SectionHeading } from "./Features";
import { content } from "../data/content";

const ICONS = {
  Flutter: "💙",
  Dart: "🎯",
  Bloc: "🧱",
  "Clean Architecture": "🏛️",
  "TMDB API": "🎞️",
  Hive: "🐝",
  "Go Router": "🧭",
  Dio: "🌐",
};

export default function TechStack() {
  return (
    <section id="stack" className="py-16 md:py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading label="BUILT WITH" title="Modern mobile stack" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {content.techStack.map((tech) => (
            <div
              key={tech}
              className="group inline-flex items-center gap-2 rounded-full bg-surface-elevated border border-transparent px-5 py-2 text-sm font-medium text-text-primary transition hover:scale-105 hover:border-gold/60 hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]"
            >
              <span>{ICONS[tech] ?? "•"}</span>
              <span>{tech}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
