"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { GitBranch, Camera, MessageCircle, QrCode } from "lucide-react";

export default function IdCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative w-[340px] h-[480px] perspective-1000 mx-auto mt-12 md:mt-0 cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
      {/* Tooltip to tell user to click */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-indigo-500/90 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-50 pointer-events-none whitespace-nowrap">
        Click to flip! 🔄
      </div>

      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100, damping: 15 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of Card */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden rounded-3xl border border-slate-700 bg-slate-800 shadow-2xl overflow-hidden flex flex-col"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Card Header Background */}
          <div className="h-32 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative">
            <div className="absolute inset-0 bg-black/20"></div>
            {/* ID Lanyard Hole */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-3 border-2 border-white/40 rounded-full flex items-center justify-center">
              <div className="w-12 h-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
          
          {/* Profile Picture */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2">
            <div className="w-32 h-32 rounded-full border-4 border-slate-800 overflow-hidden bg-slate-700 shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* User Info */}
          <div className="mt-20 px-6 pb-6 text-center flex-1 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-white mb-1">{portfolioData.personal.name}</h3>
            <p className="text-indigo-400 font-medium text-sm mb-4 uppercase tracking-wider">{portfolioData.personal.title}</p>
            
            <div className="flex justify-center gap-4 mt-auto">
              {/* Fake Barcode */}
              <div className="w-full h-10 bg-white/10 rounded overflow-hidden flex items-center justify-between px-2 opacity-50">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className={`h-full bg-white ${i % 3 === 0 ? 'w-2' : i % 2 === 0 ? 'w-1' : 'w-0.5'}`}></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden rounded-3xl border border-slate-700 bg-slate-800 shadow-2xl p-6 flex flex-col"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-4">
            <h3 className="text-lg font-bold text-white">Access Card</h3>
            <div className="text-xs text-indigo-400 font-mono">LEVEL: ENFJ</div>
          </div>

          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white p-1 rounded-lg shrink-0 flex items-center justify-center">
                 <QrCode className="w-full h-full text-slate-900" strokeWidth={1.5} />
              </div>
              <div className="text-xs text-slate-300">
                <p className="font-semibold text-white mb-1">Core Access:</p>
                <ul className="list-disc pl-4 space-y-1 text-slate-400">
                  <li>Fullstack Engineering</li>
                  <li>Video Editing Pro</li>
                  <li>Public Relations</li>
                </ul>
              </div>
            </div>
            <div className="text-xs text-slate-500 italic mt-2">
              "Connecting people through effective storytelling and code."
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700">
            <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-3">Contact Details</h4>
            <div className="space-y-3">
              <a href={portfolioData.personal.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-300 hover:text-green-400 transition-colors">
                <MessageCircle className="w-4 h-4 text-green-500" /> WhatsApp
              </a>
              <a href={portfolioData.personal.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-300 hover:text-pink-400 transition-colors">
                <Camera className="w-4 h-4 text-pink-500" /> @fnnyy_ad
              </a>
              <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                <GitBranch className="w-4 h-4 text-slate-400" /> {portfolioData.personal.github.replace('https://github.com/', '')}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
