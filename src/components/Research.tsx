"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, 
  Database, 
  ExternalLink, 
  Copy, 
  Check, 
  Quote, 
  X
} from "lucide-react";
import { PUBLICATIONS, Publication } from "@/data/portfolioData";

export default function Research() {
  const [selectedPub, setSelectedPub] = useState<Publication | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'journal' | 'dataset'>('all');

  // Prevent background website scrolling when popup modal is active
  useEffect(() => {
    if (selectedPub) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedPub]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPubs = PUBLICATIONS.filter((pub) => {
    if (filter === 'journal') return pub.type === 'journal';
    if (filter === 'dataset') return pub.type === 'dataset';
    return true;
  });

  return (
    <section id="research" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
              <BookOpen className="w-3.5 h-3.5 text-purple-400" />
              <span>Peer-Reviewed Journal & Open Datasets</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-space text-white tracking-tight">
              Research <span className="text-gradient-cyan">Outputs</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Published papers, empirical datasets, and cost-sensitive AI frameworks indexed with verified DOIs.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-gray-900/80 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl transition-all ${
                filter === 'all'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              All Outputs ({PUBLICATIONS.length})
            </button>
            <button
              onClick={() => setFilter('journal')}
              className={`px-4 py-2 rounded-xl transition-all ${
                filter === 'journal'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Journals
            </button>
            <button
              onClick={() => setFilter('dataset')}
              className={`px-4 py-2 rounded-xl transition-all ${
                filter === 'dataset'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Datasets
            </button>
          </div>
        </div>

        {/* Publication Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPubs.map((pub) => (
            <motion.div
              key={pub.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col justify-between group space-y-6 relative overflow-hidden"
            >
              {/* Top Type Pill & Date */}
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold ${
                      pub.type === 'journal'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                        : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    }`}
                  >
                    {pub.type === 'journal' ? (
                      <BookOpen className="w-3.5 h-3.5" />
                    ) : (
                      <Database className="w-3.5 h-3.5" />
                    )}
                    {pub.type === 'journal' ? 'Journal Article' : 'Research Dataset'}
                  </span>
                  <span className="text-gray-400">{pub.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold font-space text-white group-hover:text-cyan-300 transition-colors leading-snug">
                  {pub.title}
                </h3>

                {/* Venue & DOI */}
                <div className="space-y-1 text-xs font-mono">
                  <p className="text-purple-300 font-semibold">{pub.venue}</p>
                  <p className="text-gray-400 flex items-center gap-1 text-[11px]">
                    <span className="text-gray-500">DOI:</span>
                    <span className="text-cyan-400 underline">{pub.doi}</span>
                  </p>
                </div>

                {/* Abstract snippet */}
                <p className="text-gray-300 text-xs leading-relaxed line-clamp-3">
                  {pub.abstract}
                </p>

                {/* Highlights tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {pub.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-0.5 rounded-md bg-gray-900/80 border border-white/5 text-[10px] font-mono text-gray-300"
                    >
                      #{h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-semibold hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all"
                >
                  <span>{pub.type === 'journal' ? 'Read Paper' : 'View Dataset'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => setSelectedPub(pub)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-gray-900 border border-white/15 text-gray-200 hover:text-cyan-300 text-xs font-mono transition-colors"
                >
                  <Quote className="w-3.5 h-3.5 text-purple-400" />
                  <span>Cite / BibTeX</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Solid Non-Transparent Popup Window with Scroll Lock */}
      <AnimatePresence>
        {selectedPub && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#030712]/98 backdrop-blur-3xl overflow-hidden"
            onClick={() => setSelectedPub(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[82vh] flex flex-col bg-[#0b0f19] opacity-100 rounded-3xl border border-purple-500/60 shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden"
            >
              {/* Fixed Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#0b0f19] z-20 flex-shrink-0">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs pr-4">
                  <Quote className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>Publication Citation & BibTeX Record</span>
                </div>
                
                {/* High Contrast Cross Close Button */}
                <button
                  onClick={() => setSelectedPub(null)}
                  className="p-2 rounded-xl bg-gray-800 text-white hover:bg-red-600 transition-all border border-white/20 shadow-xl flex items-center justify-center"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-grow text-gray-200">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-space text-white">{selectedPub.title}</h3>
                  <p className="text-xs font-mono text-purple-300">{selectedPub.venue} ({selectedPub.date})</p>
                  <p className="text-xs font-mono text-cyan-400">DOI: {selectedPub.doi}</p>
                </div>

                {/* Plain Text Citation */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                    <span>APA Citation</span>
                    <button
                      onClick={() => copyToClipboard(selectedPub.citation, 'apa')}
                      className="flex items-center gap-1 text-cyan-400 hover:underline"
                    >
                      {copiedId === 'apa' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === 'apa' ? 'Copied!' : 'Copy Citation'}</span>
                    </button>
                  </div>
                  <div className="p-4 rounded-xl bg-[#02050c] border border-white/10 text-xs font-mono text-gray-200 leading-relaxed">
                    {selectedPub.citation}
                  </div>
                </div>

                {/* BibTeX Code Block */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                    <span>BibTeX Record</span>
                    <button
                      onClick={() => copyToClipboard(selectedPub.bibtex, 'bibtex')}
                      className="flex items-center gap-1 text-purple-400 hover:underline"
                    >
                      {copiedId === 'bibtex' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === 'bibtex' ? 'Copied!' : 'Copy BibTeX'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-[#02050c] border border-white/10 text-xs font-mono text-cyan-300 overflow-x-auto">
                    {selectedPub.bibtex}
                  </pre>
                </div>
              </div>

              {/* Fixed Footer */}
              <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-[#0b0f19] flex-shrink-0">
                <button
                  onClick={() => setSelectedPub(null)}
                  className="px-5 py-2.5 rounded-xl bg-gray-800 text-gray-200 hover:text-white text-xs font-mono"
                >
                  Close Window
                </button>
                <a
                  href={selectedPub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-semibold flex items-center gap-2"
                >
                  <span>Open Target DOI</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
