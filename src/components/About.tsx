"use client";

import { motion } from "framer-motion";
import { 
  GraduationCap, 
  BrainCircuit, 
  Sparkles, 
  MapPin, 
  CheckCircle2
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
            <BrainCircuit className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic Background & Focus</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
            About <span className="text-gradient-purple">Arnob Das</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            Exploring the frontiers of data-driven intelligence, deep reinforcement learning, and behavioral FinTech modeling.
          </p>
        </div>

        {/* Grid: Photo on Left, Bio + Interests on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Square Photo Frame - EXACT User Cloudinary Link */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              {/* Animated outer glowing ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
              
              <div className="relative glass-card p-8 rounded-3xl border border-white/10 space-y-6 overflow-hidden flex flex-col items-center">
                
                {/* Square Photo Holder */}
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden border-2 border-cyan-400/80 bg-gray-950 flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                  <img
                    src={PERSONAL_INFO.photoUrl}
                    alt="Arnob Das"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold font-space text-white">Arnob Das</h3>
                  <p className="text-xs font-mono text-cyan-400">AI & Machine Learning Researcher</p>
                  <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5 pt-1">
                    <MapPin className="w-3.5 h-3.5 text-purple-400" />
                    <span>Sylhet, Bangladesh</span>
                  </p>
                </div>

                {/* Quick Info Grid inside card */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs font-mono w-full">
                  <div className="p-3 rounded-xl bg-gray-900/60 border border-white/5 space-y-1 text-center">
                    <span className="text-gray-400 text-[10px] block">ORCID ID</span>
                    <span className="text-cyan-300 font-bold text-[11px]">0009-0007-7948-1386</span>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-900/60 border border-white/5 space-y-1 text-center">
                    <span className="text-gray-400 text-[10px] block">University</span>
                    <span className="text-purple-300 font-bold text-[11px]">NEUB Sylhet</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Bio Text & Research Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Bio Card */}
            <div className="glass-card p-8 rounded-3xl space-y-4 border border-white/10 relative overflow-hidden">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-space text-white">
                    Final-Year Computer Science & Engineering Student
                  </h3>
                  <p className="text-xs text-cyan-400 font-mono">North East University Bangladesh, Sylhet</p>
                </div>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                I am a research-oriented B.Sc. candidate with work spanning <strong className="text-purple-300">behavioral AI</strong>, <strong className="text-cyan-300">predictive modeling</strong>, <strong className="text-blue-300">sustainable technology</strong>, and <strong className="text-purple-300">financial services</strong>. My primary objective is developing reliable, interpretable, and business-aware machine learning frameworks to solve real-world system bottlenecks.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Final Year Thesis: BARL 552-Node Routing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>AXIOM 2nd Runner-Up Awardee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Published Journal Article (2026)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>UNICEF Youth Advocate</span>
                </div>
              </div>
            </div>

            {/* Research Interests Grid */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-mono font-bold text-gray-200 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Core Research Interests</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PERSONAL_INFO.researchInterests.map((interest, idx) => (
                  <motion.div
                    key={interest}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-gray-900/60 border border-white/5 hover:border-purple-500/40 hover:bg-purple-500/10 transition-all duration-300 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:scale-150 transition-transform shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                    <span className="text-xs sm:text-sm font-medium text-gray-200 group-hover:text-cyan-300">
                      {interest}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
