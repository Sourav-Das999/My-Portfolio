import React, { useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

const navVariants = {
  hidden: { y: -64, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { y: -14, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const scrolled = latest > 36;
    if (scrolled !== isScrolled) {
      setIsScrolled(scrolled);
    }
  });

  const handleMobileLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);

    const id = href.replace("#", "");
    const element = document.getElementById(id);

    setTimeout(() => {
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      } else {
        window.location.hash = href;
      }
    }, 100);
  };

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: "some" }}
      animate={
        isScrolled
          ? { paddingTop: "0.7rem", paddingBottom: "0.7rem" }
          : { paddingTop: "1rem", paddingBottom: "1rem" }
      }
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "border-b border-[#7dd3fc]/20 bg-[#020817]/90 shadow-md backdrop-blur-lg"
          : "border-b border-white/10 bg-[#020817]/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        <motion.a
          href="#home"
          variants={itemVariants}
          whileHover={{ scale: 1.03, x: 2 }}
          whileTap={{ scale: 0.98 }}
          className="group relative flex items-center gap-1 text-xl font-bold tracking-tight text-white select-none md:text-2xl"
        >
          <span>Sourav Das</span>
          <motion.span
            animate={isScrolled ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
            className="inline-block text-[#008cff]"
          >
            .
          </motion.span>
          <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-[#008cff] to-transparent transition-all duration-300 group-hover:w-full" />
        </motion.a>

        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center space-x-7 text-sm font-medium text-slate-300">
            {navLinks.map((item) => (
              <motion.li
                key={item.href}
                variants={itemVariants}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="group relative py-1"
              >
                <a
                  href={item.href}
                  className="transition-colors duration-200 hover:text-[#7dd3fc]"
                >
                  {item.label}
                </a>
                <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#008cff] transition-all duration-300 group-hover:w-full" />
              </motion.li>
            ))}
          </ul>

          <motion.a
            variants={itemVariants}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="#contact"
            className="rounded-full bg-[#008cff] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(0,140,255,0.28)] transition hover:bg-[#0073d1]"
          >
            Let’s Talk
          </motion.a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <motion.button
            id="menuButton"
            type="button"
            variants={itemVariants}
            whileTap={{ scale: 0.9 }}
            className="rounded-md p-1.5 text-slate-200 transition-colors hover:bg-white/10"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobileMenu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="flex items-center justify-center"
              >
                {menuOpen ? (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobileMenu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#020817]/95 backdrop-blur-md md:hidden"
          >
            <div className="space-y-2.5 px-6 py-4">
              {navLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  whileHover={{ x: 6 }}
                  onClick={(e) => handleMobileLinkClick(e, item.href)}
                  className="block py-1 font-medium text-slate-300 transition-colors hover:text-[#7dd3fc]"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleMobileLinkClick(e, "#contact")}
                className="mt-2 inline-flex rounded-full bg-[#008cff] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0073d1]"
              >
                Let’s Talk
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}