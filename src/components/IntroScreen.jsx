import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';

export default function IntroScreen({ entered, onEnter, isMuted, onToggleAudio }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setReady(true);
          return 100;
        }
        return prev + 12;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  if (entered) return null;

  return (
    <div className="fixed inset-0 z-30 flex flex-col justify-between p-8 md:p-14 bg-gradient-to-b from-black/70 via-black/35 to-black/80 backdrop-blur-[2px] transition-opacity duration-1000">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <div className="font-mono-code text-xs tracking-[0.3em] text-sky-300 uppercase">
          PORTFOLIO
        </div>
        <button
          onClick={onToggleAudio}
          className="btn-glow flex items-center gap-2 px-4 py-1.5 border border-white/20 bg-white/5 text-xs font-mono-code tracking-wider cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-indigo-400" />}
          {isMuted ? 'AUDIO: MUTED' : 'AUDIO: ACTIVE'}
        </button>
      </div>

      {/* Center Hollywood Title Reveal */}
      <div className="max-w-4xl mx-auto text-center space-y-5 my-auto stagger">
        <p className="font-mono-code text-xs md:text-sm tracking-[0.45em] text-indigo-300 uppercase">
          INTERACTIVE 3D PORTFOLIO
        </p>

        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.14em] grad-text">
          {DEVELOPER_PROFILE.name}
        </h1>

        <div className="inline-block px-6 py-2 rounded-full border border-white/15 bg-white/5">
          <p className="font-display text-sm md:text-lg font-bold tracking-[0.35em] text-sky-200">
            {DEVELOPER_PROFILE.role}
          </p>
        </div>

        <p className="text-lg md:text-2xl text-slate-300 font-medium tracking-wide max-w-2xl mx-auto">
          “{DEVELOPER_PROFILE.tagline}”
        </p>

        {/* Progress Bar or Enter CTA */}
        <div className="pt-6 flex flex-col items-center">
          {!ready ? (
            <div className="w-72 space-y-2">
              <div className="flex justify-between font-mono-code text-[11px] text-sky-300">
                <span>LOADING</span>
                <span>{Math.min(progress, 100)}%</span>
              </div>
              <div className="w-full h-1 bg-white/10 overflow-hidden rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-indigo-400 transition-all duration-150"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
            </div>
          ) : (
            <button
              onClick={onEnter}
              className="btn-glow group inline-flex items-center gap-3 px-9 py-4 bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 text-white font-display font-bold text-sm md:text-base tracking-[0.28em] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current transition-transform group-hover:translate-x-1" />
              ENTER EXPERIENCE
            </button>
          )}
        </div>
      </div>

      {/* Bottom Telemetry */}
      <div className="flex flex-wrap items-center justify-between text-[11px] font-mono-code text-slate-400 tracking-widest">
        <span>{DEVELOPER_PROFILE.location}</span>
        <span>SCROLL, SWIPE OR USE THE MENU TO EXPLORE</span>
      </div>
    </div>
  );
}