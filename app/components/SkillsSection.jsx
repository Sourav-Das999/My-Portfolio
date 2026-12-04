import React from "react";
import { motion } from "framer-motion";

const helpAreas = [
  {
    num: "01",
    title: "Frontend",
    desc: "React.js, JavaScript (ES6+), HTML5, CSS3",
  },
  {
    num: "02",
    title: "UI/UX & Accessibility",
    desc: "Tailwind CSS, Figma-to-code, responsive UI, WCAG",
  },
  {
    num: "03",
    title: "Performance",
    desc: "Core Web Vitals, Lighthouse, browser compatibility",
  },
  {
    num: "04",
    title: "Workflow",
    desc: "Git/GitHub, Vite, REST APIs, Vercel, Chrome DevTools",
  },
];

const cardReveal = {
  hidden: { opacity: 0, y: 45, scale: 0.97 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: index * 0.09,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="overflow-hidden bg-[#060f23] py-24 transition-colors duration-300"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-3xl"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#7dd3fc] uppercase">
            03. SKILLS &amp; WORKFLOW
          </span>

          <h2
            id="skills-heading"
            className="mt-2 text-3xl font-bold text-white md:text-4xl"
          >
            Tools I Use to Build Modern Experiences.
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-3 h-1 w-14 origin-left rounded-full bg-[#008cff]"
          />

          <p className="mt-4 leading-relaxed text-slate-300">
            Clean code is not just about syntax. It’s about structure,
            responsiveness, speed, and consistency.
          </p>
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {helpAreas.map((item, index) => (
            <motion.div
              key={item.num}
              custom={index}
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              whileHover={{ y: -8, scale: 1.015 }}
              className="group relative overflow-hidden rounded-md border-t-4 border-[#008cff] bg-[#0b1730] p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-black/40"
            >
              <span className="inline-block text-3xl font-extrabold text-[#7dd3fc] transition-transform duration-300 group-hover:translate-x-1">
                {item.num} —
              </span>

              <h3 className="mt-4 text-lg font-bold text-white transition-colors group-hover:text-[#7dd3fc]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.desc}
              </p>

              <span className="mt-6 block h-[2px] w-8 bg-[#008cff]/40 transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}