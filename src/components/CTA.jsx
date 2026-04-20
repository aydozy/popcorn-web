import { motion } from "framer-motion";
import { content } from "../data/content";

const asset = (p) => `${import.meta.env.BASE_URL}${p}`;

export default function CTA() {
  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-dark/10 via-transparent to-gold/10" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center flex flex-col items-center"
      >
        <img
          src={asset("doodles/happy.png")}
          alt=""
          className="w-[120px] h-[120px] object-contain"
          draggable="false"
        />
        <h2 className="mt-6 font-display font-bold text-[28px] md:text-[36px] text-text-primary">
          {content.cta.title}
        </h2>
        <p className="mt-4 text-[18px] text-text-secondary max-w-[600px]">
          {content.cta.description}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <a
            href={content.cta.primaryCta.url}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full bg-gradient-to-r from-rose-dark to-rose px-8 py-4 text-text-primary font-semibold shadow-lg shadow-rose/20 transition hover:scale-[1.03] hover:shadow-rose/40"
          >
            {content.cta.primaryCta.label}
          </a>
          <a
            href={content.cta.secondaryCta.url}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full border border-rose/60 px-8 py-4 text-rose font-semibold transition hover:bg-rose/10 hover:border-rose"
          >
            {content.cta.secondaryCta.label}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
