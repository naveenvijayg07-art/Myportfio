import React, { useState, useEffect, useRef } from 'react';
import ExperienceCanvas from './scenes/ExperienceCanvas';
import IntroScreen from './components/IntroScreen';
import HudOverlay from './components/HudOverlay';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isMuted, setIsMuted] = useState(true);
  const scrollCooldown = useRef(false);

  const handleEnterExperience = () => {
    setEntered(true);
    audioEngine.playPulse(140, 0.7);
  };

  const handleToggleAudio = () => {
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  // Smooth wheel and keyboard sector navigation once inside the experience
  useEffect(() => {
    if (!entered) return;

    const handleWheel = (e) => {
      // let a scrollable card scroll itself first
      const box = e.target.closest('.overflow-y-auto');
      if (box && box.scrollHeight > box.clientHeight + 2) return;
      if (scrollCooldown.current) return;
      if (Math.abs(e.deltaY) < 28) return;

      scrollCooldown.current = true;
      setActiveSection((prev) => {
        const next = e.deltaY > 0 ? Math.min(5, prev + 1) : Math.max(0, prev - 1);
        if (next !== prev) audioEngine.playPulse(190, 0.25);
        return next;
      });

      setTimeout(() => {
        scrollCooldown.current = false;
      }, 750);
    };

    const handleKeyDown = (e) => {
      if (e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        setActiveSection((prev) => Math.min(5, prev + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        setActiveSection((prev) => Math.max(0, prev - 1));
      }
    };

    // swipe left / right to change section on phones (vertical stays free for scrolling)
    let start = null;
    const onTouchStart = (e) => {
      start = e.target.closest('input, textarea') ? null : e.touches[0];
    };
    const onTouchEnd = (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      setActiveSection((prev) => Math.max(0, Math.min(5, prev + (dx < 0 ? 1 : -1))));
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [entered]);

  return (
    <div className="relative w-full h-full bg-[#050814] overflow-hidden select-none">
      {/* 3D WebGL Multiverse Engine */}
      <ExperienceCanvas
        entered={entered}
        activeSection={activeSection}
        activeProjectIndex={activeProjectIndex}
        selectedSkill={selectedSkill}
        onSelectSkill={setSelectedSkill}
      />

      {/* Cinematic Vignette & Film Letterbox Bars */}
      <div className="fixed inset-0 z-10 cinematic-vignette" />
      <div className="fixed top-0 left-0 right-0 cinematic-letterbox-top" />
      <div className="fixed bottom-0 left-0 right-0 cinematic-letterbox-bottom" />

      {/* Hollywood Intro Sequence */}
      <IntroScreen
        entered={entered}
        onEnter={handleEnterExperience}
        isMuted={isMuted}
        onToggleAudio={handleToggleAudio}
      />

      {/* Interactive Sci-Fi HUD Overlay */}
      <HudOverlay
        entered={entered}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        activeProjectIndex={activeProjectIndex}
        onSelectProject={setActiveProjectIndex}
        selectedSkill={selectedSkill}
        onSelectSkill={setSelectedSkill}
        isMuted={isMuted}
        onToggleAudio={handleToggleAudio}
      />
    </div>
  );
}