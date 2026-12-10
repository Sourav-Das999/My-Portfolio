// FooterSection.jsx
import React from "react";
import { motion } from "framer-motion";

export default function FooterSection() {
  return (
    <motion.footer
      className="border-t border-white/10 bg-[#020817] px-6 py-8 text-center text-sm text-slate-400"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <p>© 2026 Sourav Das. All rights reserved.</p>
    </motion.footer>
  );
}