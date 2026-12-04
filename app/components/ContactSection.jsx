import React from "react";
import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "souravdas2087@gmail.com",
    href: "mailto:souravdas2087@gmail.com",
    ariaLabel: "Email Sourav Das",
    external: false,
  },
  {
    label: "GitHub",
    href: "https://github.com/Sourav-Das999",
    ariaLabel: "Visit Sourav Das on GitHub (opens in a new tab)",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sourav-das-03b970413",
    ariaLabel: "Visit Sourav Das on LinkedIn (opens in a new tab)",
    external: true,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801951409816?text=Hi%20Sourav%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.",
    ariaLabel: "Chat with Sourav Das on WhatsApp (opens in a new tab)",
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="overflow-hidden border-t border-white/10 bg-[#020817] py-24 transition-colors duration-300"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="space-y-4">
          <motion.span
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="inline-block text-xs font-bold tracking-[0.2em] text-[#7dd3fc] uppercase"
          >
            05. CONTACT &amp; CONNECT
          </motion.span>

          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-3xl font-bold text-white md:text-4xl"
          >
            Let’s Build Something Great Together.
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="h-1 w-14 origin-left rounded-full bg-[#008cff]"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="pt-1 leading-relaxed text-slate-300"
          >
            Whether you need a polished landing page, a UI refresh, or a
            frontend product shipped fast, I’d love to hear about it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            whileHover={{ x: 6 }}
            className="mt-8 rounded-md border-l-4 border-[#008cff] bg-[#0b1730] p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <h3 className="mb-4 text-lg font-bold text-white">
              Direct Channels
            </h3>
            <address className="flex flex-wrap gap-3 not-italic">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  aria-label={item.ariaLabel}
                  className="rounded border border-white/15 bg-[#020817] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-[#7dd3fc] hover:bg-[#008cff]/20 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </address>
          </motion.div>
        </div>
      </div>
    </section>
  );
}