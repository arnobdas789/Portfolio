"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  Trophy, 
  BookOpenCheck, 
  HeartHandshake, 
  Award, 
  School, 
  Sparkles,
  Calendar,
  MapPin
} from "lucide-react";
import { TIMELINE_ITEMS, TimelineItem } from "@/data/portfolioData";

const ICON_MAP: Record<string, any> = {
  GraduationCap,
  Trophy,
  BookOpenCheck,
  HeartHandshake,
  Award,
  School,
};

export default function Timeline() {
  const [filter, setFilter] = useState<string>("all");

  const filteredItems = filter === "all" 
    ? TIMELINE_ITEMS 
    : TIMELINE_ITEMS.filter(item => item.category === filter);

  return (
    <section id="timeline" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background glowing element */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <Trophy className="w-3.5 h-3.5 text-cyan-400" />
            <span>Chronological Experience & Honours</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
            Academic & Research <span className="text-gradient-purple">Timeline</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            Milestones across research achievements, awards, national policy representation, and university education.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
          {[
            { label: "All Milestones", key: "all" },
            { label: "Education", key: "education" },
            { label: "Research", key: "research" },
            { label: "Honours & Awards", key: "award" },
            { label: "Volunteering", key: "volunteer" },
          ].map((cat) => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-4 py-2 rounded-xl transition-all ${
                filter === cat.key
                  ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold shadow-lg"
                  : "glass-panel text-gray-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto pt-8">
          {/* Vertical Glowing Line */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-400 to-blue-600 opacity-40" />

          <div className="space-y-12">
            {filteredItems.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Trophy;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Central Node Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-2xl bg-gray-950 border-2 border-purple-500 text-cyan-400 shadow-[0_0_15px_rgba(168,85,247,0.5)] z-20">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Card Content Container */}
                  <div className="w-full sm:w-[calc(50%-2.5rem)] pl-14 sm:pl-0">
                    <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 space-y-3 relative group hover:border-cyan-400/40">
                      {/* Top Date & Badge */}
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-purple-400" />
                          {item.dateStr}
                        </span>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px]">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Title & Organization */}
                      <div>
                        <h3 className="text-lg font-bold font-space text-white group-hover:text-cyan-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs font-mono text-purple-300 pt-0.5">
                          {item.organization}
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
