"use client";

import Link from "next/link";
import { BrainCircuit, ArrowUp, Mail, ExternalLink } from "lucide-react";
import { Github, Linkedin, Facebook, Instagram, Whatsapp } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#02050e] text-gray-400 py-12 z-10 overflow-hidden">
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 pb-10 border-b border-white/10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/40 text-cyan-400">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-space text-white">
                ARNOB <span className="text-gradient-purple">DAS</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              {PERSONAL_INFO.subTitle} Focused on reliable, data-driven AI, Deep Reinforcement Learning, and Behavioral FinTech intelligence.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-300 hover:text-purple-400 hover:border-purple-400/50 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-300 hover:text-blue-400 hover:border-blue-400/50 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-300 hover:text-pink-400 hover:border-pink-400/50 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-300 hover:text-emerald-400 hover:border-emerald-400/50 transition-all"
                aria-label="WhatsApp"
              >
                <Whatsapp className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-gray-900/80 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/50 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-mono flex items-center gap-1.5 transition-all"
              >
                <span>ORCID</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200 font-mono mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-cyan-400 transition-colors">
                  About & Background
                </a>
              </li>
              <li>
                <a href="#research" className="hover:text-cyan-400 transition-colors">
                  Research & Publications
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-400 transition-colors">
                  BARL Framework & Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-cyan-400 transition-colors">
                  Digital Skills Matrix
                </a>
              </li>
              <li>
                <a href="#timeline" className="hover:text-cyan-400 transition-colors">
                  Honours & Experience
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-400 transition-colors">
                  Contact Me
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200 font-mono mb-4">
              Location & Academic
            </h3>
            <div className="space-y-2 text-xs text-gray-400 leading-relaxed">
              <p className="text-gray-300 font-medium">{PERSONAL_INFO.university}</p>
              <p>{PERSONAL_INFO.degree}</p>
              <p>{PERSONAL_INFO.location}</p>
              <p className="text-cyan-400 font-mono pt-1">{PERSONAL_INFO.email}</p>
              <p className="text-emerald-400 font-mono">{PERSONAL_INFO.whatsappNumber}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Arnob Das. All rights reserved.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
