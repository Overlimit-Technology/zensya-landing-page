'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const videos = [
  {
    thumb: 'https://framerusercontent.com/images/7QS5OIFMARSKGnhnmgrcwYTSGs8.jpg',
    src: 'https://framerusercontent.com/assets/FcoRiVvTpEA0OMTMOcFjTUUml0.mp4',
  },
  {
    thumb: 'https://framerusercontent.com/images/nc42i8mTswxGOSa1FCJv95qpQ8.jpg',
    src: 'https://framerusercontent.com/assets/Tbqq8KPwA6oEkUR3vRGt533ChLw.mp4',
  },
  {
    thumb: 'https://framerusercontent.com/images/pBzlBHHkSHSUQc00ofzk2IgAohs.jpg',
    src: 'https://framerusercontent.com/assets/HuQelCHEFiGHVuCimyDMi38Bw8.mp4',
  },
  {
    thumb: 'https://framerusercontent.com/images/HRnGMqXFKhZw90EdzkaI0E5ma0.jpg',
    src: 'https://framerusercontent.com/assets/o9IMdBDrXchP5wmt1tOpBsmu418.mp4',
  },
  {
    thumb: 'https://framerusercontent.com/images/kmJzf2BWnRo3Cmhq9xtfXYeE9M.jpg',
    src: 'https://framerusercontent.com/assets/aPyRiWGE9iq66jDmIfLFjgJjA.mp4',
  },
];

const allItems = [...videos, ...videos];

export default function VideoMarquee() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="py-16 overflow-hidden">
      <div className="container mx-auto px-6 mb-10 text-center">
        <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
          En accion
        </span>
        <h2 className="text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
          Mira Zensya en funcionamiento
        </h2>
      </div>

      {/* Marquee with fade edges */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

        <div className="video-marquee-track">
          {allItems.map((video, i) => (
            <button
              key={i}
              onClick={() => setActiveVideo(video.src)}
              className="group relative flex-shrink-0 overflow-hidden rounded-2xl"
              style={{ width: 280, height: 158 }}
            >
              <img
                src={video.thumb}
                alt={`Demo ${(i % videos.length) + 1}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0A1F2E]/0 transition-all duration-300 group-hover:bg-[#0A1F2E]/40">
                <div className="flex h-14 w-14 scale-0 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform duration-300 group-hover:scale-100">
                  <div className="ml-1 h-0 w-0 border-y-[8px] border-y-transparent border-l-[14px] border-l-[#0A1F2E]" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="video-lightbox"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl mx-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
              >
                <X className="h-5 w-5" />
              </button>
              <video
                src={activeVideo}
                controls
                autoPlay
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
