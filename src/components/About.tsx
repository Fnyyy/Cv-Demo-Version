"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { User, GraduationCap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
            <User className="text-blue-500" /> About Me
          </h2>
          <div className="h-1 w-20 bg-blue-500 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="prose prose-invert prose-lg"
          >
            <p className="text-slate-300 leading-relaxed text-lg">
              {portfolioData.personal.summary}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <GraduationCap className="text-purple-500" /> Education
            </h3>
            <div className="space-y-6">
              {portfolioData.education.map((edu) => (
                <div key={edu.id} className="relative pl-6 border-l-2 border-slate-700">
                  <div className="absolute w-4 h-4 bg-purple-500 rounded-full -left-[9px] top-1"></div>
                  <h4 className="text-xl font-medium text-white">{edu.institution}</h4>
                  <p className="text-slate-400">{edu.degree}</p>
                  <p className="text-sm text-slate-500 mt-1">{edu.period}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
