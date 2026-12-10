import React from "react";
import { motion } from "framer-motion";

const baseImageUrl = `${import.meta.env.BASE_URL}image/`;

const projects = [
  {
    title: "Exclusive E-Commerce Website",
    featuredBadge: "1st Full E-Commerce Build",
    image: `${baseImageUrl}exclusive-full.png`,
    alt: "Preview of the Exclusive E-Commerce website",
    imageWidth: 1903,
    imageHeight: 999,
    description:
      "My first full-featured e-commerce web application, built and deployed on Vercel with product browsing, cart flow, and responsive UI.",
    tags: ["Full E-Commerce", "First Build", "React & UI", "Vercel"],
    href: "https://exclusive-ecommerce-website-eight.vercel.app/",
  },
  {
    title: "Portfolio Website",
    image: `${baseImageUrl}protfolio-full.png`,
    alt: "Preview of Sourav Das’s personal portfolio website",
    imageWidth: 1903,
    imageHeight: 999,
    description:
      "A responsive React portfolio with 10+ modular components and scroll-reveal animations. Asset and CSS optimization helped achieve a 95+ Lighthouse performance score across mobile and desktop.",
    tags: ["React.js", "Tailwind CSS", "95+ Lighthouse"],
    href: "https://protfolio-website-1-hf4x1dzbf-souravdas2087-3426.vercel.app",
  },
  {
    title: "Evenza Website",
    image: `${baseImageUrl}evenza-full.png`,
    alt: "Preview of the Evenza business website",
    imageWidth: 1902,
    imageHeight: 999,
    description:
      "Built 8+ modular sections and interactive, state-driven UI with JavaScript and Tailwind CSS. Asset delivery improvements reduced initial page-load time by 35%.",
    tags: ["JavaScript ES6+", "Tailwind CSS", "Vercel"],
    href: "https://evenza-website.vercel.app/",
  },
  {
    title: "Cleeny Website",
    image: `${baseImageUrl}Cleeny_Website-full.png`,
    alt: "Preview of the Cleeny website",
    imageWidth: 1901,
    imageHeight: 993,
    description:
      "A modern website with a polished visual style and responsive layout.",
    tags: ["Business Website", "Responsive Design"],
    href: "https://cleeny-website-sepia.vercel.app/",
  },
  {
    title: "Abdullah Al Hossain Portfolio Website",
    image: `${baseImageUrl}abdullah-protfolio.png`,
    alt: "Preview of Abdullah Al Hossain's portfolio website",
    imageWidth: 1901,
    imageHeight: 993,
    description:
      "Built a responsive personal portfolio website for digital marketer Abdullah Al Hossain using React, Tailwind CSS, and Framer Motion, featuring smooth scroll animations and dark/light mode support.",
    tags: ["Portfolio Website", "Responsive Design"],
    href: "https://abdullah-protfolio-drab.vercel.app/",
  },
  {
    title: "Coffee Website",
    image: `${baseImageUrl}Coffee-full.png`,
    alt: "Preview of the Coffee website landing page",
    imageWidth: 1904,
    imageHeight: 970,
    description:
      "A warm and inviting landing page with a clean layout, strong visual hierarchy, and engaging product presentation.",
    tags: ["Landing Page", "UI Design"],
    href: "https://coffee-nine-gules.vercel.app/",
  },
  {
    title: "Nasscorp",
    image: `${baseImageUrl}Nasscorp-full.png`,
    alt: "Preview of the Nasscorp brand website",
    imageWidth: 1903,
    imageHeight: 1002,
    description:
      "A polished web project showcasing clear structure, modern visuals, and a professional presentation for the brand.",
    tags: ["Landing Page", "Brand Website"],
    href: "https://sourav-das999.github.io/Nasscorp/",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="overflow-hidden bg-[#020817] py-24 transition-colors duration-300"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#7dd3fc] uppercase">
            04. MY WORK &amp; PROJECTS
          </span>

          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold text-white md:text-4xl"
          >
            Selected Work That Reflects My Style and Craft.
          </h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-3 h-1 w-14 origin-left rounded-full bg-[#008cff]"
          />

          <p className="mt-4 leading-relaxed text-slate-300">
            This section brings together selected web projects and practical
            builds that reflect my frontend craft.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -7 }}
              className="group flex flex-col overflow-hidden rounded-md border-l-4 border-[#008cff] bg-[#0b1730] shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-black/40"
            >
              <div className="relative h-44 w-full overflow-hidden border-b border-white/10 bg-[#020817]">
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {project.featuredBadge && (
                  <span className="absolute top-3 right-3 rounded-full bg-[#008cff] px-3 py-1 text-[11px] font-bold text-white shadow">
                    {project.featuredBadge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-[#020817] px-3 py-1 text-xs font-medium text-[#7dd3fc]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#008cff]/15 px-4 py-2.5 text-sm font-semibold text-[#7dd3fc] transition hover:bg-[#008cff] hover:text-white"
                  >
                    <span>View Project</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}