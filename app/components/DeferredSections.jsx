import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";

const ProjectsSection = lazy(() => import("./ProjectsSection.jsx"));
const ContactSection = lazy(() => import("./ContactSection.jsx"));

const sections = [
  {
    id: "projects",
    label: "04. MY WORK & PROJECTS",
    title: "Selected Work That Reflects My Style and Craft.",
    Component: ProjectsSection,
  },
  {
    id: "contact",
    label: "05. CONTACT & CONNECT",
    title: "Let’s Build Something Great Together.",
    Component: ContactSection,
  },
];

function SectionFallback({ id, label, title }) {
  return (
    <motion.section
      id={id}
      className="mx-auto max-w-6xl px-6 py-24"
      aria-labelledby={`${id}-heading`}
      aria-busy="true"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mb-10">
        <p className="text-xs font-bold tracking-[0.2em] text-[#7dd3fc] uppercase">
          {label}
        </p>
        <h2 id={`${id}-heading`} className="mt-3 text-3xl font-bold text-white">
          {title}
        </h2>
      </div>
      <div className="grid min-h-64 place-items-center" role="status">
        <span
          className="h-7 w-7 animate-spin rounded-full border-[3px] border-slate-400/30 border-t-[#7dd3fc]"
          aria-hidden="true"
        />
        <span className="sr-only">Loading {label} section</span>
      </div>
    </motion.section>
  );
}

export default function DeferredSections() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(() => setReady(true), {
        timeout: 1500,
      });

      return () => {
        if ("cancelIdleCallback" in window) {
          window.cancelIdleCallback(idleId);
        }
      };
    }

    const timerId = window.setTimeout(() => setReady(true), 0);
    return () => window.clearTimeout(timerId);
  }, []);

  return sections.map(({ id, label, title, Component }) =>
    ready ? (
      <Suspense
        key={id}
        fallback={<SectionFallback id={id} label={label} title={title} />}
      >
        <Component />
      </Suspense>
    ) : (
      <SectionFallback key={id} id={id} label={label} title={title} />
    ),
  );
}