import { motion } from "framer-motion";
import IPhoneMockup from "./IPhoneMockup";
import { SectionHeading } from "./Features";
import { content } from "../data/content";

const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

export default function Screenshots() {
  return (
    <section id="screenshots" className="py-16 md:py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeading
          label="THE APP"
          title="See it in action"
          subtitle="Crafted screen by screen"
        />

        <div className="mt-14 flex flex-wrap justify-center gap-10 md:gap-14">
          {content.screenshots.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.15, ease: "easeOut" }}
            >
              <IPhoneMockup src={asset(s.src)} label={s.label} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
