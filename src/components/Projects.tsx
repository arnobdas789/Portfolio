"use client";

import { motion } from "framer-motion";
import { 
  FolderGit2, 
  ExternalLink, 
  Sparkles, 
  Cpu, 
  Network, 
  ShieldCheck,
  TrendingUp,
  BrainCircuit
} from "lucide-react";
import { Github } from "@/components/Icons";
import { PROJECTS } from "@/data/portfolioData";
import BarlTopologySimulator from "./BarlTopologySimulator";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic & Applied Research Implementations</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
            Featured <span className="text-gradient-purple">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            From deep reinforcement learning network topologies to cost-aware behavioral AI models.
          </p>
        </div>

        {/* Flagship Project Spotlight Card: BARL Framework */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card p-8 sm:p-10 rounded-3xl border border-purple-500/40 space-y-8 relative overflow-hidden shadow-2xl"
        >
          {/* Top Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-semibold">
                  Final-Year Project Thesis
                </span>
                <span className="text-xs font-mono text-purple-300">552-Node Topology</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold font-space text-white">
                BARL Framework: Business-Aware Reinforcement Learning
              </h3>
              <p className="text-sm font-mono text-cyan-400">
                Multi-Tier ISP Routing Optimization for Bangladesh Telecommunication Infrastructure
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <a
                href={PROJECTS[0].githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-gray-900 border border-white/10 text-gray-200 hover:text-cyan-300 hover:border-cyan-400 text-xs font-mono flex items-center gap-2 transition-all"
              >
                <Github className="w-4 h-4 text-purple-400" />
                <span>GitHub Code</span>
              </a>
            </div>
          </div>

          {/* Description Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4 text-sm text-gray-300 leading-relaxed">
              <p>{PROJECTS[0].longDescription}</p>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {PROJECTS[0].technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-gray-900/90 border border-purple-500/30 text-xs font-mono text-purple-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                {PROJECTS[0].metrics.map((m) => (
                  <div key={m.label} className="p-3 rounded-xl bg-gray-950/70 border border-white/5 space-y-1">
                    <span className="text-[10px] text-gray-400 block">{m.label}</span>
                    <span className="text-cyan-300 font-bold text-sm">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Topology Simulator */}
            <div className="lg:col-span-7">
              <BarlTopologySimulator />
            </div>
          </div>
        </motion.div>

        {/* Secondary Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(1).map((proj) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono">
                    {proj.category}
                  </span>
                  {proj.metrics?.[0] && (
                    <span className="text-xs font-mono text-cyan-400">
                      {proj.metrics[0].value}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold font-space text-white group-hover:text-cyan-300 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs font-mono text-cyan-400">{proj.subtitle}</p>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {proj.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-gray-900 border border-white/5 text-[11px] font-mono text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-cyan-300 transition-colors"
                  >
                    <Github className="w-4 h-4 text-purple-400" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
