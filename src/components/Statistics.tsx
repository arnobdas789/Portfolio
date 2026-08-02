"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  BookOpen, 
  Database, 
  FolderGit2, 
  Code2, 
  BrainCircuit, 
  Trophy 
} from "lucide-react";
import { STATS } from "@/data/portfolioData";

const STAT_ICONS = [
  BookOpen,
  Database,
  FolderGit2,
  Code2,
  BrainCircuit,
  Trophy,
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentCount = Math.round(target * Math.min(1, Math.sin((progress * Math.PI) / 2)));
      setCount(currentCount);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setCount(target);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-extrabold text-4xl sm:text-5xl font-space text-gradient-purple">
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden shadow-2xl">
        {/* Glowing background ambient gradient line */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-cyan-500/10 to-blue-600/10 pointer-events-none" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10">
          {STATS.map((stat, idx) => {
            const Icon = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center space-y-3 group"
              >
                <div className="p-3 rounded-2xl bg-gray-900/80 border border-white/10 text-cyan-400 group-hover:border-purple-500/50 group-hover:text-purple-300 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  <p className="text-xs font-mono text-gray-400 group-hover:text-gray-200 transition-colors">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
