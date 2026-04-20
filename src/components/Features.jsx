import { motion } from "framer-motion";
import { content } from "../data/content";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading
          label="FEATURES"
          title="Built for movie lovers"
          subtitle="Every detail crafted with care"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {content.features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="rounded-2xl bg-surface border border-surface-elevated p-6 transition hover:border-rose/40"
            >
              <div className="text-[40px] leading-none">{f.icon}</div>
              <h3 className="mt-4 font-display font-semibold text-[20px] text-text-primary">
                {f.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeading({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-[12px] font-semibold tracking-[0.22em] uppercase text-gold">
        {label}
      </div>
      <h2 className="mt-3 font-display font-bold text-[32px] md:text-[40px] text-text-primary">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[18px] text-text-secondary">{subtitle}</p>
      )}
    </motion.div>
  );
}
