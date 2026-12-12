import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Code2,
  Send,
  Flame,
  ShieldAlert,
  Swords,
  CheckCircle2
} from 'lucide-react';
import {
  DEVELOPER_PROFILE,
  PROJECTS,
  EXPERIENCE_TIMELINE,
  SKILLS_ECOSYSTEM
} from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

function GlassCard({ className = '', innerClassName = '', children }) {
  const ref = React.useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 3}deg) rotateX(${(0.5 - py) * 3}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`glass-card pointer-events-auto shrink-0 ${className}`}>
      <div className={`glass-inner stagger ${innerClassName}`}>{children}</div>
    </div>
  );
}

const CHAPTER_NAV = [
  { id: 0, label: 'Home' },
  { id: 1, label: 'About' },
  { id: 2, label: 'Projects' },
  { id: 3, label: 'Experience' },
  { id: 4, label: 'Skills' },
  { id: 5, label: 'Contact' }
];

export default function HudOverlay({
  entered,
  activeSection,
  onSelectSection,
  activeProjectIndex,
  onSelectProject,
  selectedSkill,
  onSelectSkill,
  isMuted,
  onToggleAudio
}) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [transmitted, setTransmitted] = useState(false);

  if (!entered) return null;

  const currentProject = PROJECTS[activeProjectIndex];

  const handleTransmit = (e) => {
    e.preventDefault();
    try {
      audioEngine.playPulse(180, 0.5);
    } catch (_) {}
    const subject = encodeURIComponent(`Portfolio enquiry from ${formState.name}`);
    const body = encodeURIComponent(`${formState.message}\n\nFrom: ${formState.name} <${formState.email}>`);
    window.location.href = `${DEVELOPER_PROFILE.socials.email}?subject=${subject}&body=${body}`;
    setTransmitted(true);
    setTimeout(() => setTransmitted(false), 6000);
  };

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between px-5 py-9 md:px-12 md:py-11">
      {/* TOP MINIMALIST EDITORIAL NAV */}
      <header className="pointer-events-auto flex items-center justify-between gap-4 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(56,189,248,.35)]" style={{ animation: "riseIn .8s cubic-bezier(.22,1,.36,1) both" }}>
        <div
          onClick={() => onSelectSection(0)}
          className="cursor-pointer flex items-center gap-2.5 group"
        >
          <span className="w-7 h-7 rounded-full border border-white/25 flex items-center justify-center font-display text-[11px] font-bold text-white group-hover:border-indigo-400 transition">
            NV
          </span>
          <span className="hidden sm:inline font-mono-code text-[11px] tracking-[0.22em] text-slate-300">
            {DEVELOPER_PROFILE.name}
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {CHAPTER_NAV.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  try {
                    audioEngine.playPulse(160, 0.2);
                  } catch (_) {}
                  onSelectSection(item.id);
                }}
                className={`font-mono-code uppercase text-[11px] tracking-[0.22em] cursor-pointer transition-all duration-300 pb-1 border-b ${
                  active
                    ? 'text-white border-indigo-400'
                    : 'text-slate-400 border-transparent hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          onClick={onToggleAudio}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:border-indigo-400/60 text-[10px] font-mono-code tracking-widest text-slate-200 cursor-pointer transition"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          )}
          <span className="hidden sm:inline">{isMuted ? 'MUTED' : 'SOUND ON'}</span>
        </button>
      </header>

      {/* MAIN CINEMATIC STAGE CONTENT */}
      <main className="pointer-events-auto lg:pointer-events-none overflow-y-auto min-h-0 flex-1 my-3 max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 px-1 [&>*]:my-auto">
        {/* LEFT: VERTICAL RPG PAUSE MENU */}

        {/* CHAPTER I: HERO — CENTERED EDITORIAL + 4-COLUMN BENTO */}
        {activeSection === 0 && (
          <div className="pointer-events-auto w-full flex flex-col items-center text-center space-y-8 pt-6 stagger">
            <div className="space-y-3">
              <div className="font-mono-code text-[10px] tracking-[0.38em] text-indigo-400 uppercase">
                {DEVELOPER_PROFILE.role}
              </div>
              <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-black tracking-[0.18em] grad-text drop-shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
                {DEVELOPER_PROFILE.name}
              </h1>
              <p className="max-w-xl mx-auto text-slate-300 text-xs sm:text-sm leading-relaxed">
                {DEVELOPER_PROFILE.summary}
              </p>
            </div>

            {/* 4-Column Project Showcase Strip (Dribbble-inspired) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full max-w-4xl pt-4">
              {PROJECTS.slice(0, 4).map((proj, idx) => (
                <button
                  key={proj.id || idx}
                  onClick={() => {
                    onSelectProject(idx);
                    onSelectSection(2);
                  }}
                  style={{ animation: `riseIn .7s cubic-bezier(.22,1,.36,1) ${0.5 + idx * 0.1}s both` }} className="nav-tile group text-left p-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-sky-300/60 hover:shadow-[0_14px_40px_-12px_rgba(56,189,248,.5)] backdrop-blur-md cursor-pointer flex flex-col justify-between min-h-[110px]"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-code text-slate-400">
                    <span>0{idx + 1}</span>
                    <span className="text-indigo-400 opacity-0 group-hover:opacity-100 transition">↗</span>
                  </div>
                  <div className="font-display text-xs sm:text-sm font-bold text-white tracking-wider mt-3 group-hover:text-indigo-300 transition">
                    {proj.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* CHAPTER II: ABOUT */}
        {activeSection === 1 && (
          <GlassCard className="ml-auto w-full max-w-md" innerClassName="p-6 md:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] tracking-[0.3em] text-sky-300">ABOUT // {DEVELOPER_PROFILE.location}</span>
              <span className="chip">Open to work</span>
            </div>
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-black text-white tracking-wide">{DEVELOPER_PROFILE.name}</h2>
              <p className="grad-text font-mono-code text-xs tracking-widest mt-1">{DEVELOPER_PROFILE.role}</p>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              From high-throughput garment manufacturing ERP engines to AI diagnostic pipelines, I build resilient full-stack systems made to survive heavy production workloads.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Full-stack', val: 95 },
                { label: 'SQL / ERP', val: 92 },
                { label: 'AI pipelines', val: 88 },
                { label: '3D / WebGL', val: 85 }
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white/[0.04] border border-white/10 p-3">
                  <div className="flex justify-between text-[11px] font-mono-code text-slate-300 mb-2">
                    <span>{stat.label}</span>
                    <span className="text-sky-300">{stat.val}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="bar-fill h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400" style={{ width: `${stat.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {DEVELOPER_PROFILE.coreFocus.map((tech) => (
                <span key={tech} className="chip">{tech}</span>
              ))}
            </div>
          </GlassCard>
        )}

        {/* CHAPTER III: PROJECTS */}
        {activeSection === 2 && (
          <GlassCard key={activeProjectIndex} className="ml-auto w-full max-w-xl" innerClassName="p-6 md:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] tracking-[0.3em] text-sky-300">
                PROJECT 0{activeProjectIndex + 1} / 0{PROJECTS.length}
              </span>
              <div className="flex items-center gap-2">
                <button onClick={() => onSelectProject((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length)} className="btn-glow p-2 border border-white/15 bg-white/5 text-white cursor-pointer">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={() => onSelectProject((activeProjectIndex + 1) % PROJECTS.length)} className="btn-glow p-2 border border-white/15 bg-white/5 text-white cursor-pointer">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <h2 className="grad-text font-display text-2xl md:text-3xl font-black tracking-wide">{currentProject.title}</h2>
            <div className="space-y-3 text-sm text-slate-300">
              <p><span className="text-indigo-300 font-mono-code text-[11px] tracking-widest uppercase block mb-0.5">Problem</span>{currentProject.problem}</p>
              <p><span className="text-sky-300 font-mono-code text-[11px] tracking-widest uppercase block mb-0.5">What I built</span>{currentProject.contribution}</p>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300 border-l-2 border-blue-400/60 pl-3.5">
              {currentProject.features.map((feat, i) => (<li key={i}>• {feat}</li>))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              {currentProject.tech.map((t) => (<span key={t} className="chip">{t}</span>))}
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-white/10">
              <a href={currentProject.github} target="_blank" rel="noreferrer" className="btn-glow inline-flex items-center gap-2 px-5 py-2 text-xs font-mono-code bg-gradient-to-r from-sky-500 to-blue-500 text-white">
                <Code2 className="w-3.5 h-3.5" /> Source
              </a>
              {currentProject.demo !== currentProject.github && (
              <a href={currentProject.demo} target="_blank" rel="noreferrer" className="btn-glow inline-flex items-center gap-2 px-5 py-2 text-xs font-mono-code border border-indigo-400/50 text-indigo-200 hover:bg-indigo-500/10">
                <ExternalLink className="w-3.5 h-3.5" /> Live demo
              </a>
              )}
            </div>
          </GlassCard>
        )}

        {/* CHAPTER IV: EXPERIENCE */}
        {activeSection === 3 && (
          <GlassCard className="w-full max-w-2xl" innerClassName="p-6 md:p-8 space-y-5">
            <div className="flex items-center gap-2 font-mono-code text-[11px] tracking-[0.3em] text-sky-300">
              <ShieldAlert className="w-4 h-4 text-indigo-400" /> EXPERIENCE
            </div>
            {EXPERIENCE_TIMELINE.map((exp, idx) => (
              <div key={idx} className="relative pl-6 space-y-1.5">
                <span className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-sky-400 to-indigo-400 shadow-[0_0_12px_#38bdf8]" />
                {idx < EXPERIENCE_TIMELINE.length - 1 && <span className="absolute left-[4.5px] top-5 bottom-[-20px] w-px bg-gradient-to-b from-sky-400/60 to-transparent" />}
                <div className="font-mono-code text-[11px] text-indigo-300 tracking-widest">{exp.period} • {exp.location}</div>
                <h3 className="font-display text-lg font-bold text-white">{exp.role}</h3>
                <div className="font-mono-code text-xs text-sky-300">{exp.company}</div>
                <p className="text-sm text-slate-300">{exp.description}</p>
                <ul className="space-y-1 text-xs text-slate-400 pt-1">
                  {exp.achievements.map((ach, i) => (<li key={i}>• {ach}</li>))}
                </ul>
              </div>
            ))}
          </GlassCard>
        )}

        {/* CHAPTER V: SKILLS */}
        {activeSection === 4 && (
          <GlassCard className="w-full max-w-md" innerClassName="p-6 md:p-7 space-y-4">
            <div className="font-mono-code text-[11px] tracking-[0.3em] text-sky-300">SKILLS</div>
            <p className="text-xs text-slate-300">Pick a skill to see how deep it goes.</p>
            {selectedSkill ? (
              <div key={selectedSkill.name} className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 space-y-2.5" style={{ animation: 'riseIn .4s both' }}>
                <div className="flex justify-between items-center">
                  <span className="font-display text-lg font-bold text-white">{selectedSkill.name}</span>
                  <span className="font-mono-code text-xs text-indigo-300">{selectedSkill.category}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="bar-fill h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400" style={{ width: `${selectedSkill.level}%` }} />
                </div>
                <div className="font-mono-code text-right text-[11px] text-sky-300">{selectedSkill.level}%</div>
              </div>
            ) : (
              <div className="p-3 rounded-2xl border border-dashed border-white/20 text-xs font-mono-code text-slate-400">Select a skill…</div>
            )}
            <div className="flex flex-wrap gap-2">
              {SKILLS_ECOSYSTEM.map((sk) => (
                <button key={sk.name} onClick={() => onSelectSkill(sk)} className={`chip cursor-pointer ${selectedSkill?.name === sk.name ? 'active' : ''}`}>
                  {sk.name}
                </button>
              ))}
            </div>
          </GlassCard>
        )}

        {/* CHAPTER VI: CONTACT */}
        {activeSection === 5 && (
          <GlassCard className="mx-auto w-full max-w-lg" innerClassName="p-6 md:p-8 space-y-4">
            <div className="text-center space-y-1">
              <div className="font-mono-code text-[11px] tracking-[0.3em] text-sky-300">CONTACT</div>
              <h2 className="grad-text font-display text-2xl md:text-3xl font-black tracking-wider">Let's build something</h2>
              <p className="text-xs text-slate-300">Available for full-stack engineering, ERP systems, and AI architecture.</p>
            </div>
            {transmitted ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-400" style={{ animation: 'floaty 2s ease-in-out infinite' }} />
                <div className="font-display text-lg font-bold text-white">Almost there</div>
                <p className="text-xs text-slate-300">Your email app should open with the message filled in. Press send there. If nothing opens, write to {DEVELOPER_PROFILE.socials.email.replace('mailto:', '')}.</p>
              </div>
            ) : (
              <form onSubmit={handleTransmit} className="space-y-3">
                <input type="text" required placeholder="Your name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="field" />
                <input type="email" required placeholder="Email address" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="field" />
                <textarea rows="3" required placeholder="Your message…" value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="field" />
                <button type="submit" className="btn-glow w-full py-3 bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 font-display text-xs font-bold tracking-[0.26em] text-white flex items-center justify-center gap-2 cursor-pointer">
                  <Send className="w-4 h-4" /> SEND MESSAGE
                </button>
              </form>
            )}
            <div className="flex justify-center gap-6 pt-2 border-t border-white/10 font-mono-code text-xs text-slate-400">
              <a href={DEVELOPER_PROFILE.socials.github} target="_blank" rel="noreferrer" className="hover:text-sky-300 transition">GITHUB</a>
              <a href={DEVELOPER_PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-indigo-300 transition">LINKEDIN</a>
              <a href={DEVELOPER_PROFILE.socials.leetcode} target="_blank" rel="noreferrer" className="hover:text-sky-300 transition">LEETCODE</a>
            </div>
          </GlassCard>
        )}
      </main>

      {/* BOTTOM GAME HUD FOOTER */}
      <nav className="pointer-events-auto lg:hidden flex gap-2 overflow-x-auto pb-2 shrink-0">
        {CHAPTER_NAV.map((item) => (
          <button key={item.id} onClick={() => onSelectSection(item.id)}
            className={`chip whitespace-nowrap cursor-pointer ${activeSection === item.id ? 'active' : ''}`}>
            {item.label}
          </button>
        ))}
      </nav>
      <footer className="pointer-events-auto flex items-center justify-between text-[11px] font-mono-code text-slate-400 px-2" style={{ animation: "riseIn .8s cubic-bezier(.22,1,.36,1) .3s both" }}>
        <div className="flex items-center gap-2">
          <button onClick={() => onSelectSection(Math.max(0, activeSection - 1))} disabled={activeSection === 0}
            className="btn-glow px-4 py-1.5 border border-white/15 bg-white/5 disabled:opacity-30 hover:border-sky-300/60 text-slate-200 cursor-pointer">← PREV</button>
          <button onClick={() => onSelectSection(Math.min(5, activeSection + 1))} disabled={activeSection === 5}
            className="btn-glow px-4 py-1.5 border border-white/15 bg-white/5 disabled:opacity-30 hover:border-indigo-300/60 text-slate-200 cursor-pointer">NEXT →</button>
        </div>
        <div className="hidden sm:flex items-center gap-2.5">
          {CHAPTER_NAV.map((item) => (
            <button key={item.id} onClick={() => onSelectSection(item.id)} title={item.label}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${activeSection === item.id ? 'w-8 bg-gradient-to-r from-sky-400 to-indigo-400 shadow-[0_0_12px_#38bdf8]' : 'w-2 bg-white/20 hover:bg-white/50'}`} />
          ))}
        </div>
        <div className="hidden md:flex items-center gap-2 tracking-[0.18em] text-slate-500">
          <span className="game-keycap">↑</span><span className="game-keycap">↓</span><span>SCROLL</span>
        </div>
      </footer>
    </div>
  );
}