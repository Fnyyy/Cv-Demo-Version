"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { FolderGit2, ExternalLink, PlayCircle } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
            <FolderGit2 className="text-indigo-500" /> Featured Projects
          </h2>
          <div className="h-1 w-20 bg-indigo-500 rounded-full"></div>
          <p className="mt-4 text-slate-400">
            A selection of my recent works in web development and video editing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-slate-800 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-indigo-500/50 transition-colors"
            >
              <div className="aspect-video relative overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              </div>
              
              <div className="p-8">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex items-center gap-4">
                  <a
                    href={project.link}
                    target={project.link === "#" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-indigo-400 transition-colors"
                  >
                    View Project <ExternalLink className="w-4 h-4" />
                  </a>
                  {/* @ts-expect-error - The demoVideo property might not exist on all objects yet */}
                  {project.demoVideo && (
                    <a
                      href={(project as any).demoVideo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-pink-400 transition-colors"
                    >
                      Watch Demo <PlayCircle className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
