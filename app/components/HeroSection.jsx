import React from "react";
import { motion } from "framer-motion";
const baseImageUrl = `${import.meta.env.BASE_URL}image/`;

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] items-center overflow-hidden bg-gradient-to-r from-[#020817] via-[#07132b] to-[#020817] text-white"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_72%_45%,rgba(0,140,255,0.22),transparent_55%)]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-sm font-semibold tracking-widest text-[#7dd3fc] uppercase">
            Sourav Das
          </p>
          <h1
            id="hero-heading"
            className="mt-3 text-3xl leading-tight font-extrabold text-white md:text-5xl"
          >
            Thoughtful Interfaces. Built to Make an Impact.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 md:text-lg">
            I’m an NSDA-certified frontend developer building accessible,
            responsive React experiences with a focus on polished UI and
            performance.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-300 md:text-lg">
            I enjoy turning clean UI designs into fast, interactive web
            interfaces using React.js, JavaScript, and Tailwind CSS.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#projects"
              className="rounded bg-[#008cff] px-7 py-3 font-semibold text-white shadow-lg transition hover:bg-[#0073d1]"
            >
              View My Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href="#contact"
              className="rounded border border-slate-400/50 px-7 py-3 font-semibold text-white transition hover:border-[#7dd3fc]"
            >
              Contact Me
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              href={`${import.meta.env.BASE_URL}Sourav_Das_Frontend_Developer_Resume.pdf`}
              download="Sourav_Das_Frontend_Developer_Resume.pdf"
              aria-label="Download Sourav Das's resume as a PDF"
              className="rounded border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:border-[#7dd3fc] hover:text-white"
            >
              Download Resume
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          whileHover={{ y: -6 }}
          className="group flex w-full justify-center"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border-4 border-[#008cff]/50 bg-[#071124] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55),0_0_45px_rgba(0,140,255,0.22)] transition-all duration-300 group-hover:border-[#7dd3fc] group-hover:shadow-[0_28px_80px_rgba(0,0,0,0.65),0_0_55px_rgba(0,140,255,0.35)] lg:max-w-none lg:p-2.5">
            <img
              src={`${baseImageUrl}portfolio-banner-1672.png`}
              srcSet={`${baseImageUrl}portfolio-banner-800.png 800w, ${baseImageUrl}portfolio-banner-1672.png 1672w`}
              sizes="(max-width: 1024px) 100vw, 640px"
              width="1672"
              height="941"
              alt="Sourav Das, frontend developer — modern web development portfolio banner"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="aspect-video h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}