"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Code2, 
  BrainCircuit, 
  LineChart, 
  Wrench, 
  Sparkles,
  Terminal,
  Cpu,
  CheckCircle2
} from "lucide-react";
import { SKILL_CATEGORIES, SkillCategory } from "@/data/portfolioData";

const CATEGORY_ICONS: Record<string, any> = {
  "Code2": Code2,
  "BrainCircuit": BrainCircuit,
  "LineChart": LineChart,
  "Wrench": Wrench,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const displayedCategories = activeCategory === "all"
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(c => c.title.toLowerCase().includes(activeCategory));

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background glowing sphere */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
            <span>Digital Skills & Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
            Technical <span className="text-gradient-cyan">Proficiencies</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            Detailed breakdown of programming languages, deep learning frameworks, research methods, and scientific software tools.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold shadow-lg"
                : "glass-panel text-gray-400 hover:text-white"
            }`}
          >
            All Skills
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(cat.title.toLowerCase())}
              className={`px-4 py-2 rounded-xl transition-all ${
                activeCategory === cat.title.toLowerCase()
                  ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold shadow-lg"
                  : "glass-panel text-gray-400 hover:text-white"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {displayedCategories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.iconName] || BrainCircuit;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 group hover:border-purple-500/40"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                  <div className="p-3 rounded-2xl bg-purple-500/20 text-cyan-300 border border-purple-500/40">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-space text-white">{cat.title}</h3>
                    <span className="text-xs font-mono text-gray-400">
                      {cat.skills.length} core competencies
                    </span>
                  </div>
                </div>

                {/* Skill Bars */}
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                          <span className="text-gray-200 font-semibold">{skill.name}</span>
                          {skill.tag && (
                            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px]">
                              {skill.tag}
                            </span>
                          )}
                        </div>
                        <span className="text-gray-400">{skill.level}%</span>
                      </div>

                      {/* Progress Bar Container */}
                      <div className="h-2 w-full rounded-full bg-gray-950/80 border border-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-500 shadow-[0_0_10px_rgba(6,182,212,0.6)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
