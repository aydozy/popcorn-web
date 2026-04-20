import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { content } from "../data/content";

const DOODLES = ["happy", "thrilled", "terrified"];
const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

export default function Hero() {
  const [index, setIndex] = useState(0);

  const cycleDoodle = () => {
    setIndex((i) => (i + 1) % DOODLES.length);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.12)_0%,transparent_55%)]" />

      <div className="flex flex-col items-center text-center max-w-3xl">
        <motion.button
          type="button"
          onClick={cycleDoodle}
          className="relative w-[240px] h-[240px] flex items-center justify-center cursor-pointer select-none"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Toggle popcorn doodle"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={DOODLES[index]}
              src={asset(`doodles/${DOODLES[index]}.png`)}
              alt=""
              draggable="false"
              className="w-full h-full object-contain drop-shadow-[0_10px_40px_rgba(244,63,94,0.25)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
          </AnimatePresence>

          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: [0.55, 1, 0.55], y: 0 }}
            transition={{
              opacity: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
              y: { delay: 1.2, duration: 0.6 },
            }}
            className="absolute -bottom-6 text-sm text-rose/90 font-medium tracking-wide pointer-events-none"
          >
            Click me 👆
          </motion.span>
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 font-display font-bold text-text-primary text-[48px] md:text-[72px] leading-none tracking-tight"
        >
          {content.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-4 text-[20px] text-text-secondary"
        >
          {content.hero.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 flex items-center"
        >
          <a
            href={content.hero.primaryCta.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-dark to-rose px-8 py-4 text-text-primary font-semibold shadow-lg shadow-rose/20 transition hover:scale-[1.03] hover:shadow-rose/40"
          >
            <GithubIcon size={18} />
            {content.hero.primaryCta.label}
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#features"
        aria-label="Scroll down"
        className="absolute bottom-8 text-text-tertiary hover:text-text-secondary"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}
