"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Briefcase, Users } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
            <Briefcase className="text-pink-500" /> Experience
          </h2>
          <div className="h-1 w-20 bg-pink-500 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-white">Work Experience</h3>
            <div className="space-y-8">
              {portfolioData.experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:border-pink-500/50 transition-colors"
                >
                  <h4 className="text-xl font-bold text-white">{exp.title}</h4>
                  <div className="flex justify-between items-center mt-1 mb-4 text-sm">
                    <span className="text-pink-400 font-medium">{exp.company}</span>
                    <span className="text-slate-400">{exp.period}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Organizational Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-white flex items-center gap-3">
              <Users className="text-blue-400" /> Organization
            </h3>
            <div className="space-y-8">
              {portfolioData.organization.map((org, index) => (
                <motion.div
                  key={org.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-colors"
                >
                  <h4 className="text-xl font-bold text-white">{org.title}</h4>
                  <div className="flex justify-between items-center mt-1 mb-4 text-sm">
                    <span className="text-blue-400 font-medium">{org.company}</span>
                    <span className="text-slate-400">{org.period}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{org.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
