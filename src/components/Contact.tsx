"use client";

import { motion } from "framer-motion";
import { 
  Mail, 
  FileDown, 
  MapPin, 
  Phone, 
  ExternalLink
} from "lucide-react";
import { Github, Linkedin, Facebook, Instagram, Whatsapp } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10">
      {/* Background glowing ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-purple-600/10 to-cyan-500/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>Academic Collaboration & Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
            Get In <span className="text-gradient-cyan">Touch</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            Open for research collaborations, graduate program discussions, and industry opportunities.
          </p>
        </div>

        {/* Contact Information Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 sm:p-12 rounded-3xl border border-white/10 space-y-8 shadow-2xl relative overflow-hidden"
        >
          <div className="text-center space-y-2 pb-4 border-b border-white/10">
            <h3 className="text-2xl font-bold font-space text-white">Contact Information</h3>
            <p className="text-xs font-mono text-cyan-400">Direct Communication Channels</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            {/* Email */}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex flex-col items-center text-center p-5 rounded-2xl bg-gray-900/70 border border-white/5 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all group space-y-3"
            >
              <div className="p-3 rounded-2xl bg-purple-500/20 text-cyan-400 border border-purple-500/40 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Email Address</span>
                <span className="text-gray-200 group-hover:text-cyan-300 font-bold block truncate">{PERSONAL_INFO.email}</span>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center text-center p-5 rounded-2xl bg-gray-900/70 border border-white/5 hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-all group space-y-3"
            >
              <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 group-hover:scale-110 transition-transform">
                <Whatsapp className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 block uppercase tracking-wider">WhatsApp / Phone</span>
                <span className="text-gray-200 group-hover:text-emerald-300 font-bold block">{PERSONAL_INFO.whatsappNumber}</span>
              </div>
            </a>

            {/* Location */}
            <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-gray-900/70 border border-white/5 space-y-3">
              <div className="p-3 rounded-2xl bg-purple-500/20 text-cyan-400 border border-purple-500/40">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-gray-400 block uppercase tracking-wider">Location</span>
                <span className="text-gray-200 font-bold block">{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Social Profiles Grid */}
          <div className="pt-6 border-t border-white/10 space-y-4">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-wider text-center block">
              Social & Professional Profiles
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-gray-900 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-300 flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-purple-400" />
                  LinkedIn
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-gray-900 border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-cyan-300 flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-cyan-400" />
                  GitHub
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={PERSONAL_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-gray-900 border border-white/10 hover:border-blue-400 text-gray-300 hover:text-blue-400 flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <Facebook className="w-4 h-4 text-blue-400" />
                  Facebook
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={PERSONAL_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-gray-900 border border-white/10 hover:border-pink-400 text-gray-300 hover:text-pink-400 flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-pink-400" />
                  Instagram
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Download CV CTA Box */}
          <div className="pt-6 border-t border-white/10 max-w-md mx-auto">
            <a
              href={PERSONAL_INFO.cvDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-700 to-cyan-600 text-white text-xs font-bold font-mono flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all"
            >
              <FileDown className="w-4 h-4 text-cyan-300 animate-bounce" />
              <span>Download CV (Google Drive PDF)</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
