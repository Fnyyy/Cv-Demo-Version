"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Terminal, Award, FileBadge } from "lucide-react";

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Terminal className="text-emerald-500" /> Skills & Expertise
          </h2>
          <div className="h-1 w-20 bg-emerald-500 rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Programming Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800 p-8 rounded-3xl"
          >
            <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-400" /> Programming
            </h3>
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-wrap gap-3"
            >
              {portfolioData.skills.programming.map((skill) => (
                <motion.span
                  key={skill}
                  variants={item}
                  className="px-4 py-2 bg-slate-700/50 text-emerald-300 rounded-full text-sm font-medium border border-slate-600 hover:border-emerald-500/50 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800 p-8 rounded-3xl"
          >
            <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-400" /> Professional
            </h3>
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-wrap gap-3"
            >
              {portfolioData.skills.technical.map((skill) => (
                <motion.span
                  key={skill}
                  variants={item}
                  className="px-4 py-2 bg-slate-700/50 text-purple-300 rounded-full text-sm font-medium border border-slate-600 hover:border-purple-500/50 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Certifications & Awards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-slate-800 p-8 rounded-3xl"
          >
            <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-2">
              <FileBadge className="w-5 h-5 text-amber-400" /> Certifications
            </h3>
            <ul className="space-y-4">
              {portfolioData.certifications.map((cert, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-slate-300 flex items-start gap-2 text-sm"
                >
                  <span className="text-amber-500 mt-1">•</span>
                  {cert}
                </motion.li>
              ))}
              <div className="pt-4 border-t border-slate-700 mt-4">
                <h4 className="text-sm font-semibold text-white mb-3">Awards</h4>
                {portfolioData.awards.map((award, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="text-slate-400 flex items-start gap-2 text-xs mb-2"
                  >
                    <span className="text-amber-500/50 mt-1">★</span>
                    {award}
                  </motion.li>
                ))}
              </div>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
