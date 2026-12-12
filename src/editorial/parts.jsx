import React, { useEffect, useRef, useState } from 'react';

// fades a block up the first time it enters the screen
export function Reveal({ className = '', children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}>{children}</div>;
}

// words light up one by one while you scroll; words listed in `highlight` turn green
export function ScrollText({ text, highlight = [], className = '' }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const r = ref.current.getBoundingClientRect();
      const p = (window.innerHeight * 0.92 - r.top) / (window.innerHeight * 0.45);
      setProgress(Math.max(0, Math.min(1, p)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  const words = text.split(' ');
  return (
    <p ref={ref} className={`caps ${className}`}>
      {words.map((w, i) => (
        <span
          key={i}
          className={highlight.includes(w.replace(/[.,]/g, '')) ? 'accent' : ''}
          style={{ opacity: i / words.length < progress ? 1 : 0.16, transition: 'opacity .35s' }}
        >
          {w}{' '}
        </span>
      ))}
    </p>
  );
}

// simple illustration per project (no screenshots needed)
export function ProjectVisual({ index }) {
  const base = 'w-full h-full min-h-64 flex flex-col justify-center gap-3 p-8';
  if (index === 0)
    return (
      <div className={base} style={{ background: '#c4521f' }}>
        {[['Cutting', '90%'], ['Stitching', '68%'], ['Finishing', '46%']].map(([n, w]) => (
          <div key={n}>
            <div className="serif text-xl mb-1">{n}</div>
            <div className="h-2 bg-black/25"><div className="h-full bg-[#f4ead8]" style={{ width: w }} /></div>
          </div>
        ))}
      </div>
    );
  if (index === 1)
    return (
      <div className={base} style={{ background: '#1f4d45' }}>
        {['Ticket', 'Root cause', 'Safety gate', 'Suggested fix'].map((s, i) => (
          <div key={s} className="serif text-lg border border-white/30 px-4 py-2" style={{ marginLeft: i * 18 }}>{s}</div>
        ))}
      </div>
    );
  if (index === 2)
    return (
      <div className={`${base} items-center`} style={{ background: '#e7ddca', color: '#171513' }}>
        <div className="wave flex items-center gap-1.5 h-24">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className="w-1.5 rounded-full bg-current" style={{ height: `${28 + ((i * 37) % 70)}%`, animationDelay: `${(i % 7) * 0.12}s` }} />
          ))}
        </div>
        <div className="serif italic text-xl">“Loose stitch, left sleeve.”</div>
      </div>
    );
  return (
    <div className={base} style={{ background: '#27356b' }}>
      <div className="serif italic text-xl">“Show pending orders this week.”</div>
      <pre className="text-xs leading-relaxed bg-black/35 p-4 overflow-x-auto">{`SELECT order_no, buyer, due_date
FROM   orders
WHERE  status = 'PENDING'
AND    YEARWEEK(due_date) = YEARWEEK(CURDATE());`}</pre>
    </div>
  );
}
