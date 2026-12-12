import React, { useEffect, useState } from 'react';
import { DEVELOPER_PROFILE as me, PROJECTS, EXPERIENCE_TIMELINE, SKILLS_ECOSYSTEM } from '../data/portfolioData';
import { Reveal, ScrollText, ProjectVisual } from './parts';

const SECTIONS = [
  ['about', 'I', 'About'],
  ['skills', 'II', 'Skills'],
  ['projects', 'III', 'Projects'],
  ['experience', 'IV', 'Experience'],
  ['contact', 'V', 'Contact']
];

const SKILL_GROUPS = [
  ['Frontend', ['React.js', 'TypeScript', 'JavaScript', 'Three.js / WebGL']],
  ['Backend', ['Node.js', 'Express.js', 'Python', 'REST APIs']],
  ['Data & AI', ['SQL (MSSQL/Oracle/MySQL)', 'LangChain & Qdrant']],
  ['Craft', ['Full Stack Dev', 'Git & Linux (WSL)']]
];

function Headline({ children, size }) {
  return <h2 className="headline" style={{ fontSize: `${size}cqw` }}>{children}</h2>;
}

function SidePanel() {
  return (
    <aside className="sky relative lg:sticky lg:top-0 h-[92vh] lg:h-screen lg:w-1/2 flex items-center justify-center overflow-hidden text-[#f4f2ee]">
      {/* skyline */}
      <div className="absolute bottom-0 inset-x-0 h-[30%] bg-[#8a5a3c]" style={{ clipPath: 'polygon(0 55%, 55% 0, 100% 48%, 100% 100%, 0 100%)', backgroundImage: 'repeating-linear-gradient(0deg, transparent 0 11px, rgba(0,0,0,.18) 11px 13px)' }} />

      <div className="phone relative w-[270px] h-[560px] max-h-[82vh] rounded-[44px] border-[9px] border-[#0b0b0c] bg-[var(--bg)] shadow-2xl overflow-hidden flex flex-col">
        <div className="mx-auto mt-2 h-6 w-24 rounded-full bg-black" />
        <div className="caps text-[26px] px-5 mt-5">
          <span className="accent">{me.name}</span><br />builds for the<br />factory floor
        </div>
        <div className="caps text-sm px-5 py-4 mt-4 border-y border-[var(--line)]">Tiruppur, India</div>
        <div className="m-3 bg-[#eeebe4] text-[#151412] p-3 flex-1 min-h-0 flex flex-col">
          <div className="flex-1 min-h-0 grid grid-cols-2 gap-1">
            {me.coreFocus.slice(0, 6).map((t, i) => (
              <div key={t} className="flex items-end p-2 serif text-sm leading-tight text-white" style={{ background: ['#c4521f', '#1f4d45', '#27356b'][i % 3] }}>{t}</div>
            ))}
          </div>
          <div className="caps text-base pt-3">Software developer</div>
          <div className="text-[11px] text-black/50">ERP · Full stack · AI</div>
        </div>
      </div>
    </aside>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', message: '' });
  const email = me.socials.email.replace('mailto:', '');
  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}`);
    window.location.href = `${me.socials.email}?subject=${subject}&body=${body}`;
  };
  return (
    <section id="contact">
      <Headline size={17}>Contact</Headline>
      <Reveal className="cell px-8 md:px-12 py-12">
        <p className="caps text-2xl text-center">Have a system to build? <span className="accent">Let's talk.</span></p>
        <form onSubmit={send} className="mt-8 space-y-4 max-w-md mx-auto">
          <input className="field" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <textarea className="field" required rows="3" placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button className="link cursor-pointer">Open in your email app ↪</button>
          <p className="text-xs text-white/40">Or write to {email}</p>
        </form>
      </Reveal>
      <footer className="flex flex-wrap justify-center gap-8 px-8 py-10">
        {['github', 'linkedin', 'leetcode'].map((k) => (
          <a key={k} className="link" href={me.socials[k]} target="_blank" rel="noreferrer">{k} ↪</a>
        ))}
      </footer>
    </section>
  );
}

export default function EditorialApp() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  return (
    <div className="lg:flex items-start">
      <SidePanel />

      <main className="col relative lg:w-1/2">
        {/* roman numeral side menu */}
        <nav className="fixed right-2 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-5 mix-blend-difference">
          {SECTIONS.map(([id, roman, label]) => (
            <a key={id} href={`#${id}`} title={label} aria-label={label}
              className={`serif text-xs text-center transition-all duration-300 ${active === id ? 'opacity-100 underline underline-offset-4 scale-125' : 'opacity-35 hover:opacity-100'}`}>
              {roman}
            </a>
          ))}
        </nav>

        <section id="about">
          <Headline size={21}>{me.name.split(' ')[0]}</Headline>
          <div className="cell flex flex-col md:flex-row items-center gap-8 px-8 md:px-14 py-12">
            <ScrollText
              className="text-xl md:text-2xl text-center flex-1"
              text="A full-stack and ERP software developer who turns busy factory floors into clear, fast, reliable systems, with React, Node.js, SQL and AI."
              highlight={['full-stack', 'ERP', 'software', 'developer', 'React', 'Node.js', 'SQL', 'AI']}
            />
            <a href="#projects" className="circle-btn"><span className="text-lg">+</span>See work</a>
          </div>
          <Reveal className="cell px-8 md:px-12 py-10 text-sm leading-7 text-white/75">{me.summary}</Reveal>
        </section>

        <section id="skills">
          <Headline size={22}>Skills</Headline>
          <div className="grid sm:grid-cols-2">
            {SKILL_GROUPS.map(([group, names]) => (
              <Reveal key={group} className="cell sm:odd:border-r sm:odd:border-r-[var(--line)] p-8">
                <div className="text-[11px] uppercase tracking-widest accent mb-4">{group}</div>
                {names.filter((n) => SKILLS_ECOSYSTEM.some((s) => s.name === n)).map((n) => (
                  <div key={n} className="caps text-xl py-1.5 transition-transform duration-500 hover:translate-x-3">{n}</div>
                ))}
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects">
          <Headline size={17}>Projects</Headline>
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} className="cell grid md:grid-cols-2">
              <div className={`p-8 md:p-10 ${i % 2 ? 'md:order-2' : ''}`}>
                <div className="text-[11px] tracking-widest text-white/40 mb-4">0{i + 1}</div>
                <h3 className="caps text-2xl md:text-3xl">{p.title}</h3>
                <p className="text-[13px] leading-6 text-white/70 mt-4">{p.contribution}</p>
                <details className="mt-4 text-[13px] leading-6 text-white/70">
                  <summary className="cursor-pointer text-[11px] uppercase list-none">Show more +</summary>
                  <p className="mt-3"><b>Problem:</b> {p.problem}</p>
                  <ul className="mt-3 list-disc pl-4">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                </details>
                <p className="serif italic text-sm accent mt-5">{p.tech.join(' · ')}</p>
                <a className="link mt-5" href={p.github} target="_blank" rel="noreferrer">View on GitHub ↪</a>
              </div>
              <div className="zoom overflow-hidden"><ProjectVisual index={i} /></div>
            </Reveal>
          ))}
        </section>

        <section id="experience">
          <Headline size={14}>Experience</Headline>
          {EXPERIENCE_TIMELINE.map((x) => (
            <Reveal key={x.period} className="cell grid md:grid-cols-[1fr_2fr] gap-4 p-8 md:p-10">
              <div className="text-[11px] tracking-widest text-white/50">{x.period}<br />{x.location}</div>
              <div>
                <h3 className="caps text-xl">{x.role}</h3>
                <div className="serif italic accent mt-1">{x.company}</div>
                <p className="text-[13px] leading-6 text-white/70 mt-3">{x.description}</p>
                <ul className="text-[13px] leading-6 text-white/55 mt-2 list-disc pl-4">
                  {x.achievements.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </section>

        <Contact />
      </main>
    </div>
  );
}
