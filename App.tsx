import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Scissors, UtensilsCrossed, Clapperboard, Dog, Star, Sparkles, Check, ChevronLeft, Menu, X, Zap, Clock, Shield, Calendar, Plus, Minus, ArrowDown, MousePointer2 } from 'lucide-react';
import fade1 from 'container:///mnt/data/src/assets/729800565a8dcf36-image_20261211_155745.webp';
import fade2 from 'container:///mnt/data/src/assets/25eb96f7ea0d2385-image_20261211_155742.webp';
import casa1 from 'container:///mnt/data/src/assets/64dbac691e41ad8f-image_20261211_160508.webp';
import casa2 from 'container:///mnt/data/src/assets/d93b0caedd3e6eea-image_20261211_160509.webp';
import star1 from 'container:///mnt/data/src/assets/e8bbade5277a81d7-image_20261211_160507.webp';
import star2 from 'container:///mnt/data/src/assets/e9977eac0b6aa5c7-image_20261211_160507_3.webp';
import paws1 from 'container:///mnt/data/src/assets/a87a8d4b3f0bbe44-image_20261211_160508_1.webp';
import paws2 from 'container:///mnt/data/src/assets/da4fb31f1a4b6b6d-image_20261211_160507_1.webp';

type SiteKey = 'fade' | 'casa' | 'star' | 'paws';

async function callApi(action: string, args: any) {
  const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, args }) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.error) throw new Error(json?.error || "Request failed");
  return json.data;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: 0.1 });
    el.querySelectorAll('.reveal').forEach(n => obs.observe(n));
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Counter({ to, suffix = '', label }: { to: number; suffix?: string; label: string }) {
  const [v, setV] = useState(0); const ref = useRef<HTMLDivElement>(null); const done = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver((es) => {
      if (es[0].isIntersecting && !done.current) { done.current = true;
        const start = performance.now();
        const tick = (t: number) => { const p = Math.min(1, (t - start) / 1400); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick); obs.disconnect();
      }
    }, { threshold: 0.4 }); obs.observe(el); return () => obs.disconnect();
  }, [to]);
  return <div ref={ref} className="text-center"><div className="display text-[clamp(3rem,8vw,6.5rem)] text-[#ffc400]">{v}{suffix}</div><div className="mt-2 text-sm md:text-base font-bold tracking-wide uppercase">{label}</div></div>;
}

function Magnetic({ children, onClick, className = '' }: { children: React.ReactNode; onClick?: () => void; className?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const move = (e: React.MouseEvent) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .22}px)`; };
  return <button ref={ref} onMouseMove={move} onMouseLeave={() => { if (ref.current) ref.current.style.transform = ''; }} onClick={onClick} className={`transition-transform ${className}`}>{children}</button>;
}

function BackBar({ onBack, title, sub, dark = false }: any) {
  return <div data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className={`sticky z-30 flex flex-wrap items-center justify-between gap-3 px-4 md:px-8 py-4 border-b ${dark ? 'bg-black text-white border-white/20' : 'bg-white text-black border-black/10'}`}>
    <button onClick={onBack} className="flex items-center gap-2 font-bold text-sm bg-[#2b4bff] text-white px-4 py-2.5 rounded-full"><ChevronLeft size={18} /> Back to Agency</button>
    <div className="text-right"><div className="display text-lg md:text-2xl leading-none">{title}</div><div className="text-[11px] tracking-[0.2em] uppercase opacity-70">{sub}</div></div>
  </div>;
}

function SliderBeforeAfter({ before, after, labelA = 'Before', labelB = 'After', accent = '#ffc400' }: any) {
  const [pos, setPos] = useState(50); const ref = useRef<HTMLDivElement>(null);
  const set = (e: React.PointerEvent) => { const r = ref.current?.getBoundingClientRect(); if (!r) return; setPos(Math.max(4, Math.min(96, ((e.clientX - r.left) / r.width) * 100))); };
  return <div><div ref={ref} onPointerDown={(e) => { (e.target as any).setPointerCapture?.(e.pointerId); set(e); }} onPointerMove={(e) => { if (e.buttons) set(e); }} className="relative h-[300px] md:h-[420px] rounded-[24px] overflow-hidden select-none touch-none cursor-ew-resize border-4 border-black">
    <img src={after} alt="After grooming or cut" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}><img src={before} alt="Before grooming or cut" className="absolute inset-0 w-full h-full object-cover max-w-none" style={{ width: ref.current?.clientWidth ? `${ref.current.clientWidth}px` : '100%' }} /></div>
    <div className="absolute top-0 bottom-0 w-[4px] bg-white shadow" style={{ left: `${pos}%` }}><span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black rounded-full px-3 py-1 text-xs font-black">↔</span></div>
    <span className="absolute left-3 top-3 bg-black text-white text-xs font-bold px-2 py-1 rounded-full">{labelA}</span><span className="absolute right-3 top-3 text-xs font-bold px-2 py-1 rounded-full" style={{ background: accent }}>{labelB}</span>
  </div><div className="flex items-center justify-between mt-3"><p className="text-xs font-semibold opacity-70">Drag the handle to compare. Same chair, same light — different day.</p><div className="flex gap-2"><button onClick={() => setPos(p => Math.max(4, p - 10))} className="px-3 py-1.5 rounded-full border border-black/20 font-black text-xs bg-white">◀ Less</button><button onClick={() => setPos(p => Math.min(96, p + 10))} className="px-3 py-1.5 rounded-full border border-black/20 font-black text-xs bg-white">More ▶</button></div></div></div>;
}

/* ---------- CONCEPT SITES ---------- */
function FadeSite({ onBack }: { onBack: () => void }) {
  const services = [{ n: 'Signature Fade', p: 35, d: 'Skin fade, razor line, hot-towel finish.' }, { n: 'Cut + Beard', p: 48, d: 'Precision cut, beard sculpt, oils + balm.' }, { n: 'Kids Cut', p: 28, d: 'Patient, quick, zero tears promised.' }, { n: 'The Full Works', p: 65, d: 'Cut, fade, beard, facial + head massage.' }];
  const [hover, setHover] = useState(0); const [sel, setSel] = useState<number | null>(null); const [barber, setBarber] = useState('Marcus'); const [addons, setAddons] = useState<string[]>([]); const [date, setDate] = useState(''); const [done, setDone] = useState(false);
  const addonsList = [{ n: 'Hot Towel', p: 8 }, { n: 'Beard Oil', p: 6 }, { n: 'Line Up', p: 10 }];
  const total = (sel !== null ? services[sel].p : 0) + addons.reduce((s, a) => s + (addonsList.find(x => x.n === a)?.p || 0), 0);
  return <div className="bg-[#0a0a0a] text-white min-h-full">
    <BackBar onBack={onBack} title="FADE FACTORY" sub="Barbershop • Walk-ins welcome" dark />
    <div className="relative h-[62vh] md:h-[74vh] overflow-hidden"><img src={fade1} alt="Fade Factory barbershop" className="w-full h-full object-cover opacity-90" /><div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" /><div className="absolute bottom-0 p-5 md:p-10"><div className="text-[#ffc400] font-black tracking-[0.3em] text-xs">EST. BLOCK BY BLOCK</div><h1 className="display text-[clamp(3rem,10vw,8rem)] leading-[0.85]">SHARP<br /><span className="text-[#ffc400]">IS A HABIT.</span></h1><p className="max-w-md mt-3 text-white/80">Fades that turn heads. No waiting around. Pick your cut, pick your barber, walk out brand new.</p></div></div>
    <div className="grid md:grid-cols-2 gap-0"><div className="p-5 md:p-10 border-b md:border-r border-white/10"><h2 className="display text-3xl md:text-5xl mb-6">SERVICES <span className="text-[#ffc400]">— HOVER TO FEEL IT</span></h2><div className="space-y-2">{services.map((s, i) => <button key={s.n} onMouseEnter={() => setHover(i)} onClick={() => setSel(i)} className={`w-full text-left p-4 rounded-2xl border flex justify-between items-center transition ${sel === i ? 'bg-[#ffc400] text-black border-[#ffc400]' : hover === i ? 'bg-white/15 border-white/30' : 'border-white/15 bg-white/5'}`}><span><span className="font-black">{s.n}</span><span className="block text-xs opacity-80">{hover === i || sel === i ? s.d : 'Hover to preview'}</span></span><b>${s.p}</b></button>)}</div></div>
    <div className="p-5 md:p-10"><h2 className="display text-3xl md:text-5xl mb-4">BOOK YOUR CHAIR</h2><p className="text-sm text-white/70 mb-4">Booking builder starts at $0 — add a service to begin.</p>
      <div className="flex flex-wrap gap-2 mb-4">{['Marcus', 'Jay', 'Dee'].map(b => <button key={b} onClick={() => setBarber(b)} className={`px-4 py-2 rounded-full font-bold border ${barber === b ? 'bg-white text-black' : 'border-white/30'}`}>{b}</button>)}</div>
      <label className="text-xs font-bold tracking-widest">DATE <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full mt-1 bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white" /></label>
      <div className="mt-4"><p className="text-xs font-bold tracking-widest mb-2">ADD-ONS</p><div className="flex flex-wrap gap-2">{addonsList.map(a => <button key={a.n} onClick={() => setAddons(p => p.includes(a.n) ? p.filter(x => x !== a.n) : [...p, a.n])} className={`px-3 py-2 rounded-full border text-sm font-bold ${addons.includes(a.n) ? 'bg-[#ffc400] text-black border-[#ffc400]' : 'border-white/25'}`}>{a.n} +${a.p}</button>)}</div></div>
      <div className="mt-6 bg-[#ffc400] text-black rounded-2xl p-5 flex justify-between items-center gap-3"><div><div className="text-xs font-black tracking-widest">YOUR TOTAL</div><div className="display text-4xl">${total}</div><div className="text-xs font-bold">{sel !== null ? services[sel].n : 'No service yet'} • {barber} • {date || 'Pick a date'}</div></div><button onClick={() => setDone(true)} className="bg-black text-white px-5 py-3 rounded-full font-black text-sm shrink-0">Book Now</button></div>
      {done && <div className="mt-3 bg-emerald-400 text-black font-bold p-3 rounded-xl flex gap-2 items-center"><Check /> Chair reserved — we’ll confirm shortly. Total ${total}.</div>}
    </div></div>
    <div className="p-5 md:p-10"><h2 className="display text-3xl md:text-5xl mb-5">BEFORE / AFTER <span className="text-[#ffc400]">DRAG IT</span></h2><SliderBeforeAfter before={fade2} after={fade1} /></div>
  </div>;
}

function CasaSite({ onBack }: { onBack: () => void }) {
  const menu = [{ n: 'Chili Lime Tacos', p: 14, mood: 'Spicy', d: 'Fire-grilled, lime crema, crunch.' }, { n: 'Green Garden Bowl', p: 16, mood: 'Fresh', d: 'Herbs, citrus, crisp greens.' }, { n: 'Smoked Short Rib', p: 28, mood: 'Smoky', d: '12-hour smoke, charred corn.' }, { n: 'Honey Glazed Plantain', p: 11, mood: 'Sweet', d: 'Caramelized, cinnamon, cream.' }, { n: 'Spicy Margarita', p: 13, mood: 'Spicy', d: 'Jalapeño, tajín rim, lime.' }, { n: 'Citrus Ceviche', p: 18, mood: 'Fresh', d: 'Bright, cold, addictive.' }];
  const [mood, setMood] = useState('All'); const [order, setOrder] = useState<string[]>([]); const [party, setParty] = useState(2); const [time, setTime] = useState('7:00 PM'); const [name, setName] = useState(''); const [booked, setBooked] = useState(false);
  const total = order.reduce((s, n) => s + (menu.find(m => m.n === n)?.p || 0), 0);
  const shown = mood === 'All' ? menu : menu.filter(m => m.mood === mood);
  return <div className="bg-[#f7ead9] text-[#163f2e] min-h-full">
    <BackBar onBack={onBack} title="CASA VERDE" sub="Restaurant • Eat in the garden" />
    <div className="relative h-[58vh] overflow-hidden"><img src={casa1} alt="Casa Verde restaurant" className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#163f2e]/80 to-transparent" /><div className="absolute bottom-0 p-5 md:p-10 text-white"><h1 className="display text-[clamp(3rem,10vw,7.5rem)] leading-[0.85]">EAT<br />IN COLOUR.</h1><p className="mt-3 max-w-md">Fresh from the garden. Bold on the plate. Pick a mood — we’ll match the menu.</p></div></div>
    <div className="p-5 md:p-10"><div className="flex flex-wrap gap-2 mb-6">{['All', 'Spicy', 'Fresh', 'Smoky', 'Sweet'].map(m => <button key={m} onClick={() => setMood(m)} className={`px-5 py-2.5 rounded-full font-black ${mood === m ? 'bg-[#163f2e] text-white' : 'bg-white border-2 border-[#163f2e]'}`}>{m}</button>)}</div>
      <div className="grid md:grid-cols-3 gap-4">{shown.map(item => <div key={item.n} className="bg-white rounded-[22px] overflow-hidden border-2 border-[#163f2e] shadow-[6px_6px_0_#c96f3f]"><img src={casa2} alt={item.n} className="w-full h-40 object-cover" /><div className="p-4"><span className="text-[11px] font-black tracking-widest bg-[#ffd7b0] px-2 py-1 rounded-full">{item.mood}</span><div className="flex justify-between mt-2 gap-2"><h3 className="font-black text-lg leading-tight">{item.n}</h3><b>${item.p}</b></div><p className="text-sm opacity-70">{item.d}</p><button onClick={() => setOrder(o => [...o, item.n])} className="mt-3 w-full bg-[#c96f3f] text-white font-black py-2.5 rounded-full">Add to Order +</button></div></div>)}</div>
      <div className="mt-8 grid md:grid-cols-2 gap-4"><div className="bg-[#163f2e] text-white rounded-[22px] p-5"><div className="flex justify-between items-center"><h2 className="display text-2xl">YOUR ORDER</h2><span className="display text-3xl text-[#ffc400]">${total}</span></div><p className="text-sm opacity-80 mt-2">{order.length ? order.join(' • ') : 'Order starts at $0. Add something delicious.'}</p><button onClick={() => setOrder([])} className="mt-3 text-sm underline font-bold">Clear order</button></div>
      <div className="bg-white rounded-[22px] p-5 border-2 border-[#163f2e]"><h2 className="display text-2xl">RESERVATION BUILDER</h2><div className="flex gap-2 mt-3 flex-wrap">{[2, 4, 6, 8].map(p => <button key={p} onClick={() => setParty(p)} className={`px-4 py-2 rounded-full font-bold border ${party === p ? 'bg-[#163f2e] text-white' : 'border-[#163f2e]'}`}>{p} guests</button>)}</div><div className="flex gap-2 mt-3 flex-wrap">{['6:00 PM', '7:00 PM', '8:30 PM'].map(t => <button key={t} onClick={() => setTime(t)} className={`px-3 py-2 rounded-full text-sm font-bold border ${time === t ? 'bg-[#c96f3f] text-white' : ''}`}>{t}</button>)}</div><input value={name} onChange={e => setName(e.target.value)} placeholder="Name for the table" className="w-full mt-3 border-2 border-[#163f2e] rounded-xl px-3 py-3" /><button onClick={() => setBooked(true)} className="mt-3 w-full bg-[#163f2e] text-white font-black py-3 rounded-full">Reserve Table</button>{booked && <p className="mt-2 font-bold text-emerald-700 flex gap-1 items-center"><Check size={18} /> Table for {party} at {time} — {name || 'Guest'}. See you soon.</p>}</div></div>
    </div>
  </div>;
}

function StarSite({ onBack }: { onBack: () => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 }); const [seats, setSeats] = useState<string[]>([]); const [concessions, setConcessions] = useState<string[]>([]); const [movie, setMovie] = useState('Midnight in Neon');
  const conc = [{ n: 'Popcorn', p: 7 }, { n: 'Nachos', p: 9 }, { n: 'Soda', p: 5 }, { n: 'Candy', p: 6 }];
  const seatPrice = 14; const total = seats.length * seatPrice + concessions.reduce((s, n) => s + (conc.find(c => c.n === n)?.p || 0), 0);
  const rows = ['A', 'B', 'C', 'D'];
  return <div className="bg-[#08080a] text-white min-h-full">
    <BackBar onBack={onBack} title="STARLIGHT CINEMA" sub="Cinema • Big screen, bigger feelings" dark />
    <div className="relative h-[58vh] overflow-hidden"><img src={star1} alt="Starlight Cinema" className="w-full h-full object-cover opacity-80" /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" /><div className="absolute bottom-0 p-5 md:p-10"><div className="text-[#ffc400] tracking-[0.3em] text-xs font-black">NOW SHOWING</div><h1 className="display text-[clamp(3rem,10vw,7.5rem)] leading-[0.85]">LIGHTS.<br /><span className="text-[#ff2e2e]">CAMERA.</span><br />GOLD.</h1></div></div>
    <div className="p-5 md:p-10"><h2 className="display text-3xl md:text-5xl mb-2">POSTER WALL <span className="text-[#ffc400]">— MOVE YOUR MOUSE</span></h2><p className="text-white/70 mb-5 text-sm">Tilt the posters. Pick a film. Own the night.</p>
      <div className="grid sm:grid-cols-3 gap-4" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientX - r.left) / r.width - .5) * 16, y: ((e.clientY - r.top) / r.height - .5) * 16 }); }}>
        {['Midnight in Neon', 'The Last Reel', 'Gold Rush'].map((m, i) => <button key={m} onClick={() => setMovie(m)} className={`text-left rounded-[22px] overflow-hidden border-4 transition ${movie === m ? 'border-[#ffc400]' : 'border-white/10'}`} style={{ transform: `perspective(800px) rotateY(${tilt.x}deg) rotateX(${-tilt.y}deg)` }}><img src={i === 1 ? star2 : star1} alt={`${m} poster`} className="w-full h-64 object-cover" /><div className="p-4 bg-[#141416]"><b>{m}</b><div className="text-xs opacity-70">{movie === m ? '★ Selected — 7:30 PM' : '7:30 PM • 9:45 PM'}</div></div></button>)}
      </div>
      <div className="grid md:grid-cols-2 gap-5 mt-8"><div className="bg-[#141416] rounded-[22px] p-5 border border-white/10"><h2 className="display text-2xl">PICK YOUR SEATS</h2><p className="text-xs text-white/60 mt-1">Starts at 0 seats. Tap to light them gold. $14 each.</p><div className="mt-4 bg-[#2b4bff] h-2 rounded-full mx-6 mb-6 opacity-70" /><div className="space-y-2">{rows.map(r => <div key={r} className="flex justify-center gap-2">{Array.from({ length: 8 }).map((_, j) => { const id = `${r}${j + 1}`; const on = seats.includes(id); return <button key={id} onClick={() => setSeats(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])} className={`w-9 h-9 md:w-11 md:h-11 rounded-t-xl text-[11px] font-black border ${on ? 'bg-[#ffc400] text-black border-[#ffc400] shadow-[0_0_18px_#ffc400]' : 'bg-white/10 border-white/20'}`}>{id}</button>; })}</div>)}</div><p className="text-center text-xs mt-3 text-white/60">{seats.length ? `Selected: ${seats.join(', ')}` : 'No seats yet'}</p></div>
      <div className="bg-[#ffc400] text-black rounded-[22px] p-5"><h2 className="display text-2xl">CONCESSIONS + SUMMARY</h2><div className="flex flex-wrap gap-2 mt-3">{conc.map(c => <button key={c.n} onClick={() => setConcessions(s => s.includes(c.n) ? s.filter(x => x !== c.n) : [...s, c.n])} className={`px-4 py-2 rounded-full font-bold border-2 ${concessions.includes(c.n) ? 'bg-black text-white border-black' : 'border-black'}`}>{c.n} ${c.p}</button>)}</div><div className="mt-5 bg-black text-white rounded-2xl p-4 text-sm space-y-1"><div className="flex justify-between gap-2"><span>Movie</span><b>{movie}</b></div><div className="flex justify-between"><span>Seats ({seats.length})</span><b>${seats.length * seatPrice}</b></div><div className="flex justify-between"><span>Snacks</span><b>{concessions.join(', ') || '—'}</b></div><div className="flex justify-between text-[#ffc400] pt-2 border-t border-white/20"><span className="font-black">TOTAL</span><span className="display text-2xl">${total}</span></div></div><p className="text-xs mt-2 font-bold">Ready when you are. Gold seats don’t stay empty long.</p></div></div>
    </div>
  </div>;
}

function PawsSite({ onBack }: { onBack: () => void }) {
  const sizes = [{ n: 'Small', base: 35 }, { n: 'Medium', base: 50 }, { n: 'Large', base: 65 }, { n: 'XL', base: 80 }];
  const [size, setSize] = useState<string | null>(null); const [services, setServices] = useState<string[]>([]); const [dog, setDog] = useState(''); const [date, setDate] = useState(''); const [done, setDone] = useState(false);
  const addons = [{ n: 'Bath & Brush', p: 20 }, { n: 'Nail Trim', p: 15 }, { n: 'De-shed', p: 18 }, { n: 'Paw Balm', p: 10 }];
  const total = (size ? sizes.find(s => s.n === size)?.base || 0 : 0) + services.reduce((s, n) => s + (addons.find(a => a.n === n)?.p || 0), 0);
  return <div className="bg-[#fff7f2] text-[#1d3a2f] min-h-full">
    <BackBar onBack={onBack} title="PAWS & CO." sub="Grooming • Happy dogs, soft fur" />
    <div className="relative h-[58vh] overflow-hidden"><img src={paws1} alt="Paws and Co grooming" className="w-full h-full object-cover" /><div className="absolute bottom-0 p-5 md:p-10"><span className="bg-[#ffd7e6] px-3 py-1 rounded-full text-xs font-black">GENTLE • KIND • CUTE</span><h1 className="display text-[clamp(3rem,10vw,7.5rem)] leading-[0.85] mt-3 text-white drop-shadow-lg">GOOD DOGS<br />GET PAMPERED.</h1></div></div>
    <div className="p-5 md:p-10 grid md:grid-cols-2 gap-5"><div className="bg-white rounded-[26px] p-5 border-2 border-[#ffd7e6] shadow-[8px_8px_0_#a8e6c5]"><h2 className="display text-2xl">1 · PICK A SIZE</h2><p className="text-sm opacity-70">Starts at $0 — choose a size to begin.</p><div className="flex gap-2 mt-3 flex-wrap">{sizes.map(s => <button key={s.n} onClick={() => setSize(s.n)} className={`px-5 py-3 rounded-full font-black border-2 ${size === s.n ? 'bg-[#1d3a2f] text-white border-[#1d3a2f]' : 'border-[#1d3a2f]'}`}>{s.n} • ${s.base}</button>)}</div>
      <h2 className="display text-2xl mt-6">2 · ADD SERVICES</h2><div className="flex gap-2 mt-3 flex-wrap">{addons.map(a => <button key={a.n} onClick={() => setServices(s => s.includes(a.n) ? s.filter(x => x !== a.n) : [...s, a.n])} className={`px-4 py-2 rounded-full font-bold border ${services.includes(a.n) ? 'bg-[#ffd7e6] border-[#ff7aa8]' : 'border-black/20'}`}>{a.n} +${a.p}</button>)}</div>
      <div className="mt-6"><label className="text-xs font-black tracking-widest">DOG’S NAME <input value={dog} onChange={e => setDog(e.target.value)} placeholder="Biscuit" className="w-full mt-1 border-2 rounded-xl px-3 py-3" /></label><label className="text-xs font-black tracking-widest block mt-3">DATE <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full mt-1 border-2 rounded-xl px-3 py-3" /></label></div>
      <div className="mt-5 bg-[#a8e6c5] rounded-2xl p-4 flex justify-between items-center gap-3"><div><div className="text-xs font-black">TOTAL</div><div className="display text-4xl">${total}</div><div className="text-xs font-bold">{size || 'Pick a size'} • {dog || 'Your pup'} • {date || 'Pick a date'}</div></div><button onClick={() => setDone(true)} className="bg-[#1d3a2f] text-white px-5 py-3 rounded-full font-black shrink-0">Book Groom</button></div>{done && <p className="mt-3 font-bold text-emerald-700 flex gap-1 items-center"><Check /> {dog || 'Your pup'} is booked! Total ${total}. Treats included.</p>}</div>
    <div><h2 className="display text-3xl md:text-4xl mb-4">BEFORE / AFTER <span className="text-[#ff7aa8]">DRAG IT</span></h2><SliderBeforeAfter before={paws2} after={paws1} accent="#ffd7e6" /><div className="grid grid-cols-3 gap-3 mt-4 text-center font-black text-sm"><div className="bg-[#ffd7e6] rounded-2xl p-3">Gentle products</div><div className="bg-[#a8e6c5] rounded-2xl p-3">No cages</div><div className="bg-white border-2 rounded-2xl p-3">Photo updates</div></div></div></div>
  </div>;
}

/* ---------- MAIN APP ---------- */
export default function App() {
  const [count, setCount] = useState(0); const [gone, setGone] = useState(false); const [removed, setRemoved] = useState(false);
  const [site, setSite] = useState<SiteKey | null>(null); const [hoverCard, setHoverCard] = useState<number | null>(null);
  const [plan, setPlan] = useState<string | null>(null); const [note, setNote] = useState('');
  const [bizType, setBizType] = useState(''); const [need, setNeed] = useState(''); const [name, setName] = useState(''); const [biz, setBiz] = useState(''); const [email, setEmail] = useState(''); const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false); const [savedMsg, setSavedMsg] = useState(''); const [saveError, setSaveError] = useState(''); const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const revealRef = useReveal();

  useEffect(() => {
    const t = setInterval(() => setCount(c => { if (c >= 100) { clearInterval(t); return 100; } return c + 4; }), 28);
    const a = setTimeout(() => setGone(true), 1700); const b = setTimeout(() => setRemoved(true), 2300);
    return () => { clearInterval(t); clearTimeout(a); clearTimeout(b); };
  }, []);
  useEffect(() => { const onScroll = () => setScrollY(window.scrollY); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  useEffect(() => { if (site) window.scrollTo({ top: 0 }); }, [site]);
  useEffect(() => { document.body.style.overflow = removed ? '' : 'hidden'; if (site) document.body.style.overflow = ''; return () => { document.body.style.overflow = ''; }; }, [removed, site]);

  const goPreview = (planName: string) => { setPlan(planName); setNote(`You're getting a free preview for: ${planName}`); setSavedMsg(''); requestAnimationFrame(() => document.getElementById('free-preview')?.scrollIntoView({ behavior: 'smooth' })); };
  const scrollTo = (id: string) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  async function createRow(row: any) { return callApi("records.create", { collection: "preview_requests", value: row, idempotency_key: `preview-${row.email}-${row.created_at}` }); }
  async function reloadRecords() { try { await callApi("records.list", { collection: "preview_requests", limit: 5 }); } catch { /* preview list is not shown publicly */ } }

  const submit = async () => {
    if (!name.trim() || !biz.trim() || !email.trim() || !phone.trim() || !need.trim()) { setSaveError('Please complete every field — name, business, email, phone, and what you need.'); return; }
    setSaving(true); setSaveError(''); setSavedMsg('');
    const row = { name: name.trim(), business: biz.trim(), email: email.trim(), phone: phone.trim(), need: need.trim(), businessType: bizType, plan: plan || 'Free Preview', created_at: new Date().toISOString() };
    let error: string | null = null; let saved = 0;
    try { await createRow(row); saved = 1; } catch (e) { error = e instanceof Error ? e.message : String(e); }
    let reloadError: string | null = null;
    try { await reloadRecords(); } catch (e) { reloadError = e instanceof Error ? e.message : String(e); }
    setSaving(false);
    if (error) { setSaveError(error + (reloadError ? ` • Reload: ${reloadError}` : '')); return; }
    if (saved) {
      setSavedMsg("Preview request sent - we'll build your free preview");
      setName(''); setBiz(''); setEmail(''); setPhone(''); setNeed(''); setBizType(''); setPlan(null); setNote('');
    }
  };

  const projects = [
    { key: 'fade' as SiteKey, name: 'Fade Factory', cat: 'Barbershop', img: fade1, hoverImg: fade2, bg: '#0a0a0a', accent: '#ffc400', text: '#fff', desc: 'Book a chair in 30 seconds. Fades, line-ups, hot towels.', tag: 'BLACK / GOLD' },
    { key: 'casa' as SiteKey, name: 'Casa Verde', cat: 'Restaurant', img: casa1, hoverImg: casa2, bg: '#163f2e', accent: '#c96f3f', text: '#fff', desc: 'Pick a mood. The menu follows. Reserve the garden table.', tag: 'GREEN / TERRACOTTA' },
    { key: 'star' as SiteKey, name: 'Starlight Cinema', cat: 'Cinema', img: star1, hoverImg: star2, bg: '#120a0a', accent: '#ff2e2e', text: '#fff', desc: 'Tilt the posters. Light up your seats in gold.', tag: 'BLACK / RED / GOLD' },
    { key: 'paws' as SiteKey, name: 'Paws & Co.', cat: 'Grooming', img: paws1, hoverImg: paws2, bg: '#ffd7e6', accent: '#1d3a2f', text: '#1d3a2f', desc: 'Size picker, services, before/after. Good dogs only.', tag: 'PINK / MINT' },
  ];

  const how = [{ n: '01', t: 'FREE PREVIEW', d: 'Tell us what you need. We build a real preview of your site — free. No payment. No pressure.', c: '#2b4bff' }, { n: '02', t: 'PAY', d: 'Love it? Pay your plan. Premium starts at $499 with a 50% deposit after quote, only after you approve the preview.', c: '#ffc400' }, { n: '03', t: 'LAUNCH', d: 'We polish, publish, and hand you the keys. Your business, finally looking like it should.', c: '#ff2e2e' }];

  return <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }} className="min-h-screen bg-[#050505] text-white overflow-x-clip" ref={revealRef}>
    {site ? <div className="min-h-screen bg-white text-black">
      {site === 'fade' && <FadeSite onBack={() => setSite(null)} />}{site === 'casa' && <CasaSite onBack={() => setSite(null)} />}{site === 'star' && <StarSite onBack={() => setSite(null)} />}{site === 'paws' && <PawsSite onBack={() => setSite(null)} />}
      <div className="bg-black text-white p-5 text-center text-xs font-bold tracking-widest">CONCEPT SITE BY BLOCK BY BLOCK • <button className="underline text-[#ffc400]" onClick={() => setSite(null)}>Back to Agency</button></div>
    </div> : <>

    {!removed && <div className={`fixed inset-0 z-[90] bg-black flex flex-col justify-between p-5 md:p-8 transition-transform duration-700 overflow-y-auto ${gone ? '-translate-y-full' : ''} pt-[max(1rem,var(--safe-area-inset-top))]`}>
      <div className="flex justify-between font-black text-xs tracking-[0.3em]"><span>BLOCK BY BLOCK</span><span className="text-[#ffc400]">AI STUDIO</span></div>
      <div className="text-center"><div className="flex justify-center gap-1 md:gap-2 items-end h-24 md:h-36">{Array.from({ length: 12 }).map((_, i) => <div key={i} className="bg-white" style={{ width: 14 + i, height: `${Math.min(100, count + i * 3)}%`, background: i % 3 === 0 ? '#ffc400' : i % 3 === 1 ? '#2b4bff' : '#fff', opacity: count > i * 8 ? 1 : 0.15 }} />)}</div>
        <div className="display text-[clamp(4rem,16vw,11rem)] leading-none mt-4">{count}<span className="text-[#ffc400]">%</span></div><div className="tracking-[0.4em] text-xs font-black">STACKING THE BLOCKS…</div></div>
      <div className="flex justify-between text-[11px] opacity-60 font-bold"><span>GOOD BUSINESSES DESERVE GREAT WEBSITES</span><span className="hidden md:inline">LOADING CREATIVITY</span></div>
    </div>}

    <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className="sticky z-40 bg-black/85 backdrop-blur border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 h-[64px] flex items-center justify-between gap-3">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 text-left"><span className="w-8 h-8 bg-[#ffc400] grid place-items-center font-black text-black text-lg shrink-0">B</span><span className="font-black tracking-tight leading-none text-sm md:text-base">BLOCK BY BLOCK<br /><span className="text-[10px] tracking-[0.3em] text-[#2b4bff]">AI STUDIO</span></span></button>
        <nav className="hidden lg:flex gap-7 text-sm font-bold"><button onClick={() => scrollTo('work')}>Work</button><button onClick={() => scrollTo('how')}>How It Works</button><button onClick={() => scrollTo('pricing')}>Pricing</button><button onClick={() => scrollTo('maintenance')}>Maintenance</button></nav>
        <div className="flex items-center gap-2"><a href="mailto:amf144@yahoo.com" className="hidden md:inline text-xs font-bold underline">amf144@yahoo.com</a><button onClick={() => goPreview('Free Preview')} className="bg-[#ffc400] text-black font-black px-4 md:px-5 py-2.5 rounded-full text-sm">Get a Free Preview →</button><button className="lg:hidden p-2" onClick={() => setMenuOpen(v => !v)} aria-label="Menu">{menuOpen ? <X /> : <Menu />}</button></div>
      </div>
      {menuOpen && <div className="lg:hidden px-4 pb-4 flex flex-col gap-2 font-bold border-t border-white/10 pt-3"><button className="text-left py-2" onClick={() => scrollTo('work')}>Work</button><button className="text-left py-2" onClick={() => scrollTo('how')}>How It Works</button><button className="text-left py-2" onClick={() => scrollTo('pricing')}>Pricing</button><button className="text-left py-2" onClick={() => scrollTo('maintenance')}>Maintenance</button><button className="text-left py-2" onClick={() => scrollTo('free-preview')}>Free Preview</button></div>}
    </header>

    {/* HERO — new diagonal, oversized, layered */}
    <section className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden">
      <img src={fade1} alt="Block by Block studio work" className="absolute inset-0 w-full h-full object-cover opacity-35" style={{ transform: `translateY(${scrollY * 0.08}px) scale(1.08)` }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
      <div className="absolute top-24 right-4 md:right-10 rotate-12 bg-[#2b4bff] text-white px-4 py-2 font-black text-xs md:text-sm floaty">★ NO TEMPLATES. EVER.</div>
      <div className="absolute top-36 left-4 md:left-10 -rotate-6 bg-[#ffc400] text-black px-3 py-2 font-black text-xs">100% CUSTOM</div>
      <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 rotate-90 origin-center gap-2 items-center text-[11px] font-black tracking-[0.35em] opacity-70"><MousePointer2 size={14} /> SCROLL — SEE IT FREE BEFORE YOU PAY</div>
      <div className="relative max-w-[1440px] mx-auto w-full px-4 md:px-8 pb-8 md:pb-12 pt-28">
        <p className="text-[#ffc400] font-black tracking-[0.25em] text-xs md:text-sm mb-3">● AI STUDIO — WE BUILD WEBSITES THAT SELL</p>
        <h1 className="display leading-[0.82] text-[clamp(3.6rem,13.5vw,12.5rem)]"><span className="block">BLOCK</span><span className="block hero-outline">BY BLOCK</span><span className="block text-[#2b4bff]">WE BUILD <span className="text-white">BOLD.</span></span></h1>
        <div className="mt-6 grid md:grid-cols-12 gap-5 items-end">
          <p className="md:col-span-5 text-lg md:text-2xl font-semibold leading-snug"><span className="text-[#ffc400]">Good businesses</span> deserve <span className="bg-white text-black px-2">great websites.</span><br />See it free before you pay a cent.</p>
          <div className="md:col-span-7 flex flex-wrap gap-3"><Magnetic onClick={() => goPreview('Free Preview')} className="bg-[#ffc400] text-black font-black px-7 py-4 rounded-full text-base md:text-lg shadow-[0_0_40px_rgba(255,196,0,.35)]">Get a Free Preview <ArrowRight className="inline" /></Magnetic><button onClick={() => scrollTo('work')} className="border-2 border-white font-black px-7 py-4 rounded-full">See Our Work <ArrowDown className="inline" size={18} /></button></div>
        </div>
        <div className="mt-8 flex flex-wrap gap-2 text-[11px] font-black tracking-widest"><span className="bg-white text-black px-3 py-1.5 rounded-full">24H PREVIEW</span><span className="bg-[#2b4bff] px-3 py-1.5 rounded-full">4 CONCEPT SITES</span><span className="border border-white/40 px-3 py-1.5 rounded-full">PAY ONLY IF YOU LOVE IT</span></div>
      </div>
    </section>

    <div className="bg-[#ffc400] text-black py-3 md:py-4 overflow-x-auto no-scrollbar border-y-4 border-black w-full max-w-full"><div className="marquee-track flex whitespace-nowrap w-max max-w-none"><span className="display text-2xl md:text-4xl pr-4">WEBSITES • BOOKING • INTERACTIVE • WEBSITES • BOOKING • INTERACTIVE •&nbsp;</span><span className="display text-2xl md:text-4xl pr-4">WEBSITES • BOOKING • INTERACTIVE • WEBSITES • BOOKING • INTERACTIVE •&nbsp;</span></div></div>

    {/* HOW IT WORKS — all three visible */}
    <section id="how" className="py-14 md:py-20 px-4 md:px-8 bg-[#0b0bff]">
      <div className="max-w-[1200px] mx-auto"><div className="reveal flex flex-wrap justify-between items-end gap-4"><h2 className="display text-[clamp(2.6rem,7vw,6rem)] leading-none">HOW IT<br />WORKS</h2><p className="font-bold text-sm max-w-[260px]">Three steps. No mystery. Free preview first, payment only after you approve it.</p></div>
        <div className="grid md:grid-cols-3 gap-4 mt-10">{how.map(s => <article key={s.n} className="reveal bg-black rounded-[28px] p-6 md:p-8 border-4 flex flex-col min-h-[280px]" style={{ borderColor: s.c }}><div className="display text-[clamp(3.5rem,8vw,5.5rem)] leading-none" style={{ color: s.c }}>{s.n}</div><h3 className="display text-2xl md:text-3xl mt-4">{s.t}</h3><p className="mt-3 text-white/80 leading-relaxed">{s.d}</p><button onClick={() => goPreview('Free Preview')} className="mt-auto pt-5 text-left font-black text-sm underline decoration-2 underline-offset-4" style={{ color: s.c }}>Start with Step 01 →</button></article>)}</div>
      </div>
    </section>

    <section className="bg-[#f4f1ea] text-black py-14 md:py-20 px-4 md:px-8"><div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10"><Counter to={4} label="Concept Sites — live & clickable" /><Counter to={100} suffix="%" label="Custom — no templates" /><div className="text-center"><div className="display text-[clamp(3rem,8vw,6.5rem)] text-[#2b4bff]">24h</div><div className="mt-2 text-sm md:text-base font-bold tracking-wide uppercase">Preview — see it fast</div></div></div></section>

    {/* PORTFOLIO — 2x2 grid */}
    <section id="work" className="py-14 md:py-20 bg-black">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8"><div className="reveal flex flex-wrap justify-between items-end gap-4"><div><h2 className="display text-[clamp(2.8rem,8vw,7rem)] leading-[0.85]">THE WORK<br /><span className="text-[#2b4bff]">HOVER IT.</span></h2><p className="mt-3 text-white/70 max-w-xl">Four concept sites. Four personalities. Click Visit Site to walk inside each one — they actually work.</p></div><span className="bg-[#ffc400] text-black px-4 py-2 rounded-full font-black text-xs">HOVER A CARD TO SWAP ITS PHOTO</span></div>
        <div className="grid md:grid-cols-2 gap-5 md:gap-6 mt-10">
          {projects.map((p, i) => <article key={p.key} onMouseEnter={() => setHoverCard(i)} onMouseLeave={() => setHoverCard(null)} className="reveal rounded-[28px] overflow-hidden border-4 flex flex-col" style={{ background: p.bg, color: p.text, borderColor: p.accent }}>
            <div className="relative h-[280px] md:h-[360px] overflow-hidden"><img src={hoverCard === i ? p.hoverImg : p.img} alt={p.name} className="w-full h-full object-cover transition duration-500" /><span className="absolute top-4 left-4 text-[11px] font-black tracking-widest px-3 py-1.5 rounded-full" style={{ background: p.accent, color: '#000' }}>{p.tag}</span><span className="absolute bottom-4 right-4 bg-black/80 text-white text-xs font-black px-3 py-2 rounded-full">{hoverCard === i ? '↔ HOVER VIEW' : 'HOVER TO SWAP'}</span></div>
            <div className="p-5 md:p-7 flex flex-col flex-1"><div className="flex justify-between gap-3"><div><div className="text-xs font-black tracking-[0.25em] opacity-70">{p.cat.toUpperCase()} • 0{i + 1}</div><h3 className="display text-3xl md:text-5xl mt-1">{p.name}</h3></div><span className="text-4xl shrink-0">{i === 0 ? <Scissors /> : i === 1 ? <UtensilsCrossed /> : i === 2 ? <Clapperboard /> : <Dog />}</span></div><p className="mt-3 opacity-80 flex-1">{p.desc}</p><button onClick={() => setSite(p.key)} className="mt-5 w-full font-black py-4 rounded-full flex items-center justify-center gap-2" style={{ background: p.accent, color: '#000' }}>Visit Site <ArrowUpRight /> — Walk Inside</button></div>
          </article>)}
        </div>
      </div>
    </section>

    {/* PRICING */}
    <section id="pricing" className="py-14 md:py-20 px-4 md:px-8 bg-[#f4f1ea] text-black"><div className="max-w-[1200px] mx-auto"><div className="reveal"><p className="font-black tracking-[0.25em] text-[#2b4bff] text-xs">PRICING — NO PLAN PRE-SELECTED</p><h2 className="display text-[clamp(2.6rem,7vw,6rem)] leading-[0.9] mt-2">PICK YOUR<br />STARTING BLOCK.</h2><p className="mt-3 max-w-xl font-semibold text-black/70">You choose after you see your free preview. Nothing is pre-selected. Nothing is charged until you approve.</p></div>
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {[{ name: 'One Page', price: '$149', desc: 'One sharp page that sells.', feats: ['1 page, custom design', 'Mobile-first', 'Contact + booking links', 'Launch in days'] }, { name: 'Business', price: '$299', desc: 'The full small-business site.', feats: ['Up to 5 pages', 'Booking / ordering tools', 'Google + social setup', 'Content help'] }, { name: 'Premium', price: 'Starts at $499', range: '$499–$799', desc: 'Big, interactive, unforgettable.', feats: ['Everything in Business', 'Interactive tools & animations', 'Custom pages & systems', '50% deposit after quote, after you approve free preview'] }].map((pl) => <div key={pl.name} className={`reveal h-full rounded-[28px] p-6 border-4 flex flex-col ${plan === pl.name ? 'border-[#2b4bff] bg-black text-white shadow-[10px_10px_0_#2b4bff]' : 'border-black bg-white'}`}><div className="flex justify-between gap-2"><span className="font-black tracking-widest text-xs">{pl.name.toUpperCase()}</span>{plan === pl.name && <span className="bg-[#ffc400] text-black text-[11px] font-black px-2 py-1 rounded-full">SELECTED FOR PREVIEW</span>}</div><div className="display text-5xl md:text-6xl mt-4">{pl.price}</div>{pl.range && <div className="font-black text-[#2b4bff] mt-1">{pl.range} • 50% deposit after quote</div>}<p className="mt-2 font-semibold opacity-80">{pl.desc}</p><ul className="mt-5 space-y-2 flex-1">{pl.feats.map(f => <li key={f} className="flex gap-2 text-sm font-semibold"><Check className="shrink-0 text-[#2b4bff]" size={18} /> {f}</li>)}</ul><button onClick={() => goPreview(pl.name)} className="mt-6 w-full bg-[#ffc400] text-black font-black py-4 rounded-full">Get a Free Preview</button></div>)}
      </div><p className="text-center text-sm font-bold mt-5 text-black/60">Free preview first. Pay only after you approve it.</p></div></section>

    {/* MAINTENANCE */}
    <section id="maintenance" className="py-14 md:py-20 px-4 md:px-8 bg-black"><div className="max-w-[1100px] mx-auto"><div className="flex flex-wrap justify-between items-end gap-4"><div><h2 className="display text-[clamp(2.6rem,7vw,6rem)] leading-[0.9]">WE STAY<br /><span className="text-[#ffc400]">AFTER LAUNCH.</span></h2><p className="text-white/70 mt-3 max-w-lg">Your site should never go stale. We keep it fast, fresh, and fixed.</p></div><span className="bg-[#2b4bff] px-4 py-2 rounded-full font-black text-xs flex gap-1 items-center"><Shield size={16} /> NO SURPRISE FEES</span></div>
      <div className="grid md:grid-cols-2 gap-5 mt-10">
        <div className="reveal bg-white text-black rounded-[28px] p-6 md:p-8 flex flex-col"><h3 className="display text-3xl">BASIC</h3><div className="display text-5xl mt-3">$25<span className="text-xl">/mo</span></div><ul className="mt-5 space-y-2 font-semibold text-sm flex-1"><li className="flex gap-2"><Check /> Security + updates</li><li className="flex gap-2"><Check /> Small text / photo changes</li><li className="flex gap-2"><Check /> Monthly check-in</li></ul><button onClick={() => goPreview('Basic Maintenance — $25/mo')} className="mt-6 w-full bg-black text-white font-black py-4 rounded-full">Get a Free Preview</button></div>
        <div className="reveal relative bg-[#ffc400] text-black rounded-[28px] p-6 md:p-8 border-4 border-white shadow-[0_0_50px_rgba(255,196,0,.3)] flex flex-col"><span className="absolute -top-3 right-5 bg-[#ff2e2e] text-white text-xs font-black px-3 py-1.5 rounded-full flex gap-1 items-center"><Star size={14} /> MOST POPULAR</span><h3 className="display text-3xl">EXTENDED</h3><div className="display text-5xl mt-3">$59<span className="text-xl">/mo</span></div><ul className="mt-5 space-y-2 font-semibold text-sm flex-1"><li className="flex gap-2"><Check /> Everything in Basic</li><li className="flex gap-2"><Check /> Priority edits + new sections</li><li className="flex gap-2"><Check /> Performance + SEO care</li><li className="flex gap-2"><Check /> Same-week support</li></ul><button onClick={() => goPreview('Extended Maintenance — $59/mo')} className="mt-6 w-full bg-black text-white font-black py-4 rounded-full">Get a Free Preview</button></div>
      </div></div></section>

    {/* FREE PREVIEW */}
    <section id="free-preview" className="py-14 md:py-20 px-4 md:px-8 bg-[#2b4bff] text-white"><div className="max-w-[1200px] mx-auto"><div className="flex flex-wrap justify-between gap-4 items-end"><div><p className="font-black tracking-[0.25em] text-xs text-[#ffc400]">FREE PREVIEW</p><h2 className="display text-[clamp(2.6rem,7vw,6rem)] leading-[0.9] mt-2">BUILD YOUR<br />PREVIEW.</h2></div><div className="flex gap-2 items-center text-sm font-bold"><Calendar size={18} /> Tell us what you need — we build first.</div></div>
      {note && <div className="mt-6 bg-[#ffc400] text-black font-black p-4 rounded-2xl flex gap-2 items-center"><Sparkles /> {note}</div>}
      <div className="grid lg:grid-cols-12 gap-5 mt-6">
        <div className="lg:col-span-7 bg-black rounded-[28px] p-5 md:p-8">
          <div className="flex items-center gap-2 text-[#ffc400] font-black text-xs tracking-widest"><Zap size={16} /> WHAT KIND OF BUSINESS?</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">{['Barbershop', 'Restaurant', 'Salon / Spa', 'Gym / Fitness', 'Retail / Shop', 'Services', 'Creator', 'Other'].map(t => <button key={t} onClick={() => setBizType(t)} className={`p-3 rounded-2xl border-2 text-left font-black text-sm ${bizType === t ? 'bg-[#ffc400] text-black border-[#ffc400]' : 'border-white/20 hover:border-white'}`}>{t}</button>)}</div>
          <label className="block mt-6 text-xs font-black tracking-widest">WHAT DO YOU NEED?<textarea value={need} onChange={e => setNeed(e.target.value)} placeholder="I need a booking site for my barbershop. I want customers to pick a service and a barber..." className="w-full mt-2 bg-white/10 border border-white/20 rounded-2xl p-4 min-h-[120px] text-white placeholder:text-white/50" /></label>
          <div className="flex flex-wrap gap-2 mt-3">{['New website', 'Redesign', 'Booking', 'Online ordering', 'Branding'].map(x => <button key={x} onClick={() => setNeed(n => n ? `${n} • ${x}` : x)} className="px-3 py-2 rounded-full bg-white/10 font-bold text-sm">{x} <Plus className="inline" size={14} /></button>)}</div>
          <div className="grid sm:grid-cols-2 gap-3 mt-5"><label className="text-xs font-black tracking-widest">NAME<input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className="w-full mt-1 bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white placeholder:text-white/50" /></label><label className="text-xs font-black tracking-widest">BUSINESS<input value={biz} onChange={e => setBiz(e.target.value)} placeholder="Business name" className="w-full mt-1 bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white placeholder:text-white/50" /></label><label className="text-xs font-black tracking-widest">EMAIL<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className="w-full mt-1 bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white placeholder:text-white/50" /></label><label className="text-xs font-black tracking-widest">PHONE<input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(555) 000-0000" className="w-full mt-1 bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white placeholder:text-white/50" /></label></div>
          {saveError && <p className="mt-4 bg-[#ff2e2e] p-3 rounded-xl font-bold text-sm">{saveError}</p>}{savedMsg && <p className="mt-4 bg-emerald-400 text-black p-3 rounded-xl font-black flex gap-2 items-center"><Check /> {savedMsg}</p>}
          <button onClick={submit} disabled={saving} className="mt-6 w-full bg-[#ffc400] text-black font-black py-4 rounded-full disabled:opacity-60">{saving ? 'Sending…' : 'Submit — Get My Free Preview'}</button><p className="text-xs text-white/60 mt-3 font-semibold">No pricing dropdown. No payment. We build first, you decide after.</p>
        </div>
        <aside className="lg:col-span-5 bg-[#ffc400] text-black rounded-[28px] p-5 md:p-7"><div className="flex justify-between items-center"><h3 className="display text-2xl md:text-3xl">LIVE PREVIEW<br />SUMMARY</h3><span className="bg-black text-white text-[11px] font-black px-2 py-1 rounded-full flex gap-1 items-center"><span className="w-2 h-2 bg-emerald-400 rounded-full blink" /> LIVE</span></div><div className="mt-5 space-y-3 font-bold"><div className="bg-white rounded-2xl p-4 flex justify-between gap-2"><span>Business type</span><span className="[overflow-wrap:anywhere] text-right">{bizType || '—'}</span></div><div className="bg-white rounded-2xl p-4"><span>What you need</span><p className="font-semibold text-sm mt-1 [overflow-wrap:anywhere]">{need || 'Tell us what you need…'}</p></div><div className="bg-white rounded-2xl p-4 grid grid-cols-2 gap-2 text-sm"><span>Name<br /><b className="[overflow-wrap:anywhere]">{name || '—'}</b></span><span>Business<br /><b className="[overflow-wrap:anywhere]">{biz || '—'}</b></span><span>Email<br /><b className="[overflow-wrap:anywhere]">{email || '—'}</b></span><span>Phone<br /><b className="[overflow-wrap:anywhere]">{phone || '—'}</b></span></div><div className="bg-black text-white rounded-2xl p-4 flex justify-between items-center gap-2"><span>Plan interest</span><b className="text-[#ffc400] text-right [overflow-wrap:anywhere]">{plan || 'Free Preview'}</b></div></div><div className="mt-4 flex items-center gap-2 text-sm font-bold"><Clock size={16} /> Typical preview: within 24 hours</div><button onClick={() => { setNeed(''); setBizType(''); }} className="mt-4 w-full bg-white font-black py-3 rounded-full flex items-center justify-center gap-2"><Minus size={16} /> Clear business details</button></aside>
      </div></div></section>

    <footer className="bg-black pt-14 pb-8 px-4 md:px-8 overflow-hidden"><div className="max-w-[1440px] mx-auto"><div className="flex flex-wrap justify-between gap-4 items-center"><p className="font-black tracking-[0.25em] text-xs text-[#ffc400]">READY WHEN YOU ARE</p><a href="mailto:amf144@yahoo.com" className="font-black text-lg md:text-2xl underline decoration-[#2b4bff] decoration-4 underline-offset-4 [overflow-wrap:anywhere]">amf144@yahoo.com</a></div><h2 className="display text-[clamp(3rem,11.5vw,11rem)] leading-[0.85] mt-6 text-center">BLOCK<br /><span className="hero-outline">BY BLOCK</span></h2><div className="mt-8 flex flex-wrap justify-between gap-4 items-center border-t border-white/15 pt-5 text-sm font-bold"><span>Instagram <a href="https://instagram.com/blockbyblockai" target="_blank" rel="noopener" className="text-[#ffc400] underline">@blockbyblockai</a></span><span className="flex gap-3"><button onClick={() => scrollTo('work')}>Work</button><button onClick={() => scrollTo('pricing')}>Pricing</button><button onClick={() => scrollTo('free-preview')}>Free Preview</button></span><span className="opacity-60">© {new Date().getFullYear()} Block by Block AI Studio. All rights reserved.</span></div></div></footer>
    </>}
  </div>;
}
