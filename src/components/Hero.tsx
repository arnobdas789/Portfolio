"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  FileDown, 
  BookOpen, 
  Mail, 
  ArrowRight, 
  BrainCircuit,
  GraduationCap,
  ShieldCheck,
  ChevronDown
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

const TYPEWRITER_PHRASES = [
  "Building reliable AI systems.",
  "Behavioral AI & Predictive Modeling.",
  "FinTech Intelligence & Churnomics.",
  "Network Intelligence & BARL Framework.",
  "Sustainable AI & Circular Economy."
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentPhrase.substring(0, text.length + 1));
        if (text.length === currentPhrase.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setText(currentPhrase.substring(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, phraseIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden z-10">
      {/* Background ambient neon blur spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-purple-600/20 via-cyan-500/20 to-blue-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10 flex flex-col items-center">
        
        {/* 1. Square Shaped Photo Frame Holder in Middle - EXACT User Cloudinary Link */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative inline-block mx-auto mb-2"
        >
          {/* Animated Glowing Outer Ring */}
          <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 via-cyan-400 to-blue-500 rounded-3xl blur-md opacity-85 animate-pulse" />

          {/* Square Frame Container with Rounded Corners */}
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-2 border-cyan-400 bg-gray-950 flex items-center justify-center shadow-[0_0_35px_rgba(6,182,212,0.5)]">
            <img
              src={PERSONAL_INFO.photoUrl}
              alt="Arnob Das"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Floating Neon Status Dot */}
          <div className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-cyan-400 border-2 border-gray-950 shadow-[0_0_12px_rgba(6,182,212,0.9)]" />
        </motion.div>

        {/* 2. Text directly UNDER the square photo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-purple-500/40 text-purple-300 text-xs sm:text-sm font-mono tracking-wide shadow-[0_0_20px_rgba(168,85,247,0.25)]"
        >
          <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <GraduationCap className="w-4 h-4 text-cyan-400" />
          <span className="font-semibold">Final-Year B.Sc. Student @ North East University Bangladesh</span>
        </motion.div>

        {/* Main Name & Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-3 pt-2"
        >
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight font-space text-white">
            Arnob <span className="text-gradient-purple">Das</span>
          </h1>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gradient-cyan">
            {PERSONAL_INFO.title}
          </h2>
        </motion.div>

        {/* Typewriter Dynamic Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-16 flex items-center justify-center"
        >
          <p className="text-lg sm:text-2xl font-mono text-gray-300">
            <span>{text}</span>
            <span className="inline-block w-2 h-6 ml-1 bg-cyan-400 animate-pulse" />
          </p>
        </motion.div>

        {/* Short Bio Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed font-sans"
        >
          Pioneering research in <strong className="text-gray-200">Behavioral AI</strong>, <strong className="text-cyan-300">Deep Reinforcement Learning (BARL Framework)</strong>, and cost-sensitive prediction for mobile financial services and intelligent networks.
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          {/* Direct Download CV Google Drive Link */}
          <a
            href={PERSONAL_INFO.cvDriveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-sm font-semibold text-white overflow-hidden transition-all duration-300 shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] border border-purple-500/50 hover:border-cyan-400"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-purple-700 to-cyan-600 group-hover:scale-105 transition-transform duration-300" />
            <span className="relative flex items-center gap-2.5">
              <FileDown className="w-4 h-4 text-cyan-300 animate-bounce" />
              Download CV
            </span>
          </a>

          <a
            href="#research"
            className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-gray-200 glass-panel border border-white/10 hover:border-cyan-400/50 hover:text-white transition-all duration-300 shadow-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
          >
            <BookOpen className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            View Publications
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-gray-300 hover:text-purple-300 transition-colors"
          >
            <Mail className="w-4 h-4 text-purple-400" />
            Contact Me
          </a>
        </motion.div>

        {/* Quick Academic Highlights Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="pt-6 flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400 font-mono"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900/60 border border-white/5">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Journal DOI: 10.1007/s41314-026-00094-9</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900/60 border border-white/5">
            <BrainCircuit className="w-4 h-4 text-purple-400" />
            <span>BARL 552-Node Topology</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900/60 border border-white/5">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span>AXIOM Award Winner</span>
          </div>
        </motion.div>
      </div>

      {/* Down Scroll Arrow */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none">
        <a
          href="#about"
          className="flex flex-col items-center gap-1 text-gray-500 hover:text-cyan-400 transition-colors pointer-events-auto"
        >
          <span className="text-[10px] uppercase font-mono tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-cyan-400" />
        </a>
      </div>
    </section>
  );
}
