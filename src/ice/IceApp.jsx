import React, { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import World from './World';
import { DEVELOPER_PROFILE as me, PROJECTS, EXPERIENCE_TIMELINE, SKILLS_ECOSYSTEM } from '../data/portfolioData';

const NAV = [['home', 'Home'], ['about', 'About'], ['work-0', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience'], ['contact', 'Contact']];

// letters shuffle into place when a heading appears
function Scramble({ text, run }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!run) return;
    let step = 0;
    const id = setInterval(() => {
      step += Math.max(1, text.length / 18);
      setOut([...text].map((c, i) => (i < step || c === ' ' ? c : 'ABCDEFGHKLMNPRSTXZ#/<>_'[(Math.random() * 23) | 0])).join(''));
      if (step >= text.length) clearInterval(id);
    }, 35);
    return () => clearInterval(id);
  }, [run, text]);
  return <span aria-label={text}>{out}</span>;
}

function Block({ id, side = '', tag, meta, title, big, wide, children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const H = big ? 'h1' : 'h2';
  return (
    <section id={id} data-stop className={side}>
      <div ref={ref} className={`block ${wide ? 'wide' : ''} ${seen ? 'in' : ''}`}>
        <div className="tag"><span>{tag}</span><span>{meta}</span></div>
        <H><Scramble text={title} run={seen} /></H>
        {children}
      </div>
    </section>
  );
}

export default function IceApp() {
  const scroll = useRef(0);
  const bar = useRef(null);
  const [active, setActive] = useState('home');
  const [shape, setShape] = useState('sphere');
  const [form, setForm] = useState({ name: '', message: '' });

  useEffect(() => {
    const update = () => {
      const stops = [...document.querySelectorAll('[data-stop]')];
      const y = window.scrollY;
      let i = 0;
      while (i < stops.length - 1 && y >= stops[i + 1].offsetTop) i++;
      const next = stops[i + 1];
      // hold the shot while reading, move during the last screen of a section
      const from = next ? Math.max(stops[i].offsetTop, next.offsetTop - window.innerHeight) : 0;
      const t = next ? Math.max(0, (y - from) / (next.offsetTop - from)) : 0;
      scroll.current = i + t * t * (3 - 2 * t);
      const id = stops[t > 0.5 ? i + 1 : i].id;
      setActive(id.startsWith('work') ? 'work-0' : id);
      bar.current.style.transform = `scaleX(${y / Math.max(1, document.body.scrollHeight - window.innerHeight)})`;
    };
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' });
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const send = (e) => {
    e.preventDefault();
    const q = (s) => encodeURIComponent(s);
    window.location.href = `${me.socials.email}?subject=${q(`Portfolio enquiry from ${form.name}`)}&body=${q(`${form.message}\n\nFrom: ${form.name}`)}`;
  };

  return (
    <>
      <div className="stage">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.2, 12], fov: 42 }} eventSource={document.body} eventPrefix="client">
          <World scroll={scroll} projects={PROJECTS} shape={shape} />
        </Canvas>
      </div>

      <header className="bar">
        <span>{me.name}</span>
        <nav>{NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>)}</nav>
      </header>
      <div ref={bar} className="progress" />

      <main className="page">
        <Block id="home" big tag={me.role} meta="Tiruppur, IN" title={me.name}>
          <p>{me.tagline}</p>
          <p className="mono">Scroll to explore ↓</p>
        </Block>

        <Block id="about" side="right" tag="// About" meta="01" title="Who I am">
          <p>{me.summary}</p>
          <p className="mono">{me.coreFocus.join(' / ')}</p>
        </Block>

        {PROJECTS.map((p, i) => (
          <Block key={p.id} id={`work-${i}`} side={i % 2 ? 'right' : ''} tag={`// Project 0${i + 1}`} meta={`0${i + 1} / 0${PROJECTS.length}`} title={p.title}>
            <p>{p.contribution}</p>
            <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="mono">{p.tech.join(' / ')}</p>
            <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </Block>
        ))}

        <Block id="skills" side="right" tag="// Skills" meta={`${SKILLS_ECOSYSTEM.length} tools`} title="What I use">
          {[...new Set(SKILLS_ECOSYSTEM.map((s) => s.category))].map((cat) => (
            <div key={cat} className="exp mono">
              <b>{cat}</b> — {SKILLS_ECOSYSTEM.filter((s) => s.category === cat).map((s) => s.name).join(', ')}
            </div>
          ))}
        </Block>

        <Block id="experience" side="right" wide tag="// Experience" meta="2024 — now" title="Where I've worked">
          {EXPERIENCE_TIMELINE.map((x) => (
            <div key={x.period} className="exp">
              <div className="mono">{x.period}</div>
              <h3>{x.role}</h3>
              <div className="mono">{x.company}</div>
              <p>{x.description}</p>
            </div>
          ))}
        </Block>

        <Block id="contact" tag="// Contact" meta="Say hello" title="Let's build">
          <div className="row" style={{ marginBottom: 14 }}>
            {['github', 'linkedin', 'leetcode', 'email'].map((k) => (
              <a key={k} className="btn" href={me.socials[k]} target={k === 'email' ? undefined : '_blank'} rel="noreferrer"
                onMouseEnter={() => setShape(k)} onMouseLeave={() => setShape('sphere')} onFocus={() => setShape(k)} onBlur={() => setShape('sphere')}>
                {k}
              </a>
            ))}
          </div>
          <form onSubmit={send}>
            <input className="field" required placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <textarea className="field" required rows="3" placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            <button className="btn">Open in email app</button>
          </form>
        </Block>
      </main>
    </>
  );
}
