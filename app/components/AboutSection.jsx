import React from "react";
import { motion } from "framer-motion";
const baseImageUrl = `${import.meta.env.BASE_URL}image/`;

const revealParagraph = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const aboutLines = [
  "I’m an NSDA-certified frontend web developer specializing in React.js, JavaScript, and Tailwind CSS.",
  "I build responsive, accessible interfaces and turn Figma designs into polished experiences.",
  "I’ve built 25+ reusable UI components, integrated REST APIs, and collaborated in Agile teams.",
  "My work has achieved 95+ Lighthouse performance scores across mobile and desktop.",
  "For me, every interface is an opportunity to combine visual clarity with smooth performance.",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[#020817] py-24 transition-colors duration-300"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -60, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
          className="group md:col-span-5"
        >
          <div className="overflow-hidden rounded-md border-b-[6px] border-[#008cff] bg-[#09152b] shadow-lg transition-shadow duration-300 group-hover:shadow-2xl">
            <img
              src={`${baseImageUrl}Protfolio-about.png`}
              alt="About Sourav Das"
              className="h-[360px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>

        <div className="space-y-4 md:col-span-7">
          <motion.span
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="inline-block text-xs font-bold tracking-[0.2em] text-[#7dd3fc] uppercase"
          >
            02. ABOUT ME
          </motion.span>

          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-3xl leading-snug font-bold text-white md:text-4xl"
          >
            Crafting Polished Interfaces with a User-First Mindset.
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="h-1 w-14 origin-left rounded-full bg-[#008cff]"
          />

          <div className="space-y-4 pt-1">
            {aboutLines.map((line, index) => (
              <motion.p
                key={index}
                custom={index}
                variants={revealParagraph}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="leading-relaxed text-slate-300"
              >
                {line}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}