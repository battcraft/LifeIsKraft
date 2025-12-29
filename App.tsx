
import React, { useState, useEffect, useRef } from 'react';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { ProductCard } from './components/ProductCard';
import { Overlay } from './components/Overlay';
import { MODELS, CHILLER_MODELS, TECHNICAL_DOCS, GLOBAL_FOUNDRIES, CASE_STUDIES, TESTIMONIALS, FOUNDRY_LOGS, SERVICE_TIERS } from './constants';
import { TechnicalDoc } from './types';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  var aistudio: AIStudio;
}

const App: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState<TechnicalDoc | null>(null);
  const [showPortal, setShowPortal] = useState<'build' | 'foundries' | 'support' | 'archive' | 'cases' | null>(null);
  const [activeVertical, setActiveVertical] = useState<'freezer' | 'chiller'>('freezer');
  const [scrolled, setScrolled] = useState(false);
  const [roiUsage, setRoiUsage] = useState(12);

  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          entry.target.classList.remove('reveal-hidden');
        }
      });
    }, { threshold: 0.1 });

    revealRefs.current.forEach((ref) => {
      if (ref) {
        ref.classList.add('reveal-hidden');
        observer.observe(ref);
      }
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const calculatedSavings = Math.round(roiUsage * 1530);

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-gray-200 selection:bg-brass-mid/30">
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'h-16 bg-obsidian/95 border-b border-brass-mid/20 backdrop-blur-md' : 'h-24 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto h-full px-8 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className={`w-8 h-8 flex items-center justify-center border border-brass-mid rounded transition-all duration-500 ${scrolled ? 'bg-brass-mid text-obsidian' : 'text-brass-bright'}`}>
              <span className="font-black text-xs">Z</span>
            </div>
            <span className="font-black text-lg tracking-tighter text-white uppercase transition-all group-hover:tracking-normal">ZaZen <span className="text-brass-mid">Systems</span></span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            {['roi', 'solutions', 'products'].map((id) => (
              <button key={id} onClick={() => scrollTo(id)} className="hover:text-brass-bright transition-colors relative group">
                {id}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brass-mid transition-all group-hover:w-full"></span>
              </button>
            ))}
            <button onClick={() => setShowPortal('foundries')} className="hover:text-brass-bright transition-colors relative group">foundries</button>
            <button onClick={() => setShowPortal('build')} className="px-6 py-2 border border-brass-mid/40 text-brass-bright hover:bg-brass-mid hover:text-obsidian transition-all text-[9px]">Consult</button>
          </div>
        </div>
      </nav>

      <Hero />
      <Ticker />

      <main className="py-24 space-y-48">
        <section id="roi" ref={(el) => (revealRefs.current[0] = el)} className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <span className="text-verdigris font-mono text-[10px] uppercase tracking-[0.6em] block">Economic Analysis Protocol</span>
            <h2 className="text-6xl font-black text-white leading-none uppercase tracking-tighter">Savings <br/><span className="text-brass-mid">Calculated</span>.</h2>
            <p className="text-gray-400 font-light max-w-lg leading-relaxed">Estimate your annual overhead reduction based on daily operating cycles compared to conventional AC units.</p>
            <div className="space-y-6 bg-white/5 p-8 border border-white/10 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-brass-mid/30"></div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Cycle (Hrs/Day)</span>
                <span className="text-brass-bright font-mono text-xl">{roiUsage}h</span>
              </div>
              <input type="range" min="4" max="24" value={roiUsage} onChange={(e) => setRoiUsage(parseInt(e.target.value))} className="w-full h-1 bg-white/10 accent-brass-mid cursor-pointer" />
              <div className="pt-8 border-t border-white/5 flex justify-between items-end">
                <div>
                   <span className="text-[10px] text-gray-500 font-black uppercase block mb-1 tracking-widest">Est. Annual Reduction</span>
                   <span className="text-4xl font-black text-white transition-all">₹{calculatedSavings.toLocaleString()}</span>
                </div>
                <div className="text-right">
                   <span className="text-[10px] text-verdigris font-black uppercase block mb-1 tracking-widest">Payback Period</span>
                   <span className="text-xl font-black text-verdigris">2.3 Years</span>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             {[
               { t: 'Solar Priority', d: 'DC-link bypasses inverter losses.' },
               { t: 'BLDC Control', d: 'Energy usage cut by 40%.' },
               { t: 'Thermal Mass', d: 'PCM buffer reduces active cooling.' },
               { t: 'Heat Rejection', d: 'Outdoor split saves internal AC.' }
             ].map((f, i) => (
               <div key={i} className="p-8 border border-white/5 bg-white/[0.02] space-y-2 hover:border-brass-mid/30 transition-all group cursor-default">
                 <h4 className="text-xs font-black text-white uppercase group-hover:text-brass-bright transition-colors">{f.t}</h4>
                 <p className="text-[10px] text-gray-500 leading-relaxed uppercase font-mono">{f.d}</p>
               </div>
             ))}
          </div>
        </section>

        <section id="solutions" ref={(el) => (revealRefs.current[1] = el)} className="max-w-7xl mx-auto px-8 space-y-16">
          <div className="text-center space-y-4">
             <span className="text-brass-mid font-mono text-[10px] uppercase tracking-[0.6em] block">Modern India Architecture</span>
             <h2 className="text-6xl font-black text-white uppercase tracking-tighter leading-none">Specialized <br/><span className="text-brass-mid">Industry Verticals</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { t: 'Dairy Industry', d: 'Farm collection to retail. Solar chillers maintain 4°C despite 8hr outages.', i: '🥛' },
              { t: 'Pharmaceutical', d: 'Precise ±0.5°C accuracy for vaccine storage. Compliance ready.', i: '💉' },
              { t: 'F&B Service', d: 'Reduces food waste by 30% through Air-Based evaporation.', i: '🍔' },
              { t: 'Agriculture', d: 'Harvest preservation in remote off-grid farms with DC link.', i: '🌾' }
            ].map((v, i) => (
              <div key={i} className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group relative overflow-hidden hover:-translate-y-2 duration-500">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">{v.i}</div>
                <h4 className="text-lg font-black text-white uppercase mb-4 tracking-tighter">{v.t}</h4>
                <p className="text-gray-500 text-xs font-light leading-relaxed">{v.d}</p>
                <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-brass-mid opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brass-mid/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              </div>
            ))}
          </div>
        </section>

        <section ref={(el) => (revealRefs.current[2] = el)} className="bg-black py-24 border-y border-white/5 relative group">
          <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row gap-24 items-center">
            <div className="w-full md:w-1/3 space-y-6">
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">IoT Telemetry Logs</h3>
              <p className="text-xs text-gray-500 font-mono uppercase tracking-widest leading-relaxed">Active node tracking for predictive maintenance and zero-spoilage assurance.</p>
              <div className="flex gap-4">
                <div className="w-2.5 h-2.5 bg-verdigris rounded-full glow-status"></div>
                <span className="text-[10px] font-black text-verdigris uppercase tracking-widest">Satellite Uplink Active</span>
              </div>
            </div>
            <div className="flex-1 w-full bg-[#020202] border border-white/10 p-8 h-64 overflow-hidden relative">
              <div className="space-y-2 animate-[scroll_40s_linear_infinite]">
                {[...FOUNDRY_LOGS, ...FOUNDRY_LOGS, ...FOUNDRY_LOGS, ...FOUNDRY_LOGS].map((log, i) => (
                  <div key={i} className="font-mono text-[10px] text-gray-600 border-l border-brass-mid/30 pl-4 py-1 hover:text-brass-bright transition-colors cursor-default hover:bg-white/5">
                    {`> ${log}`}
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-[#020202] via-transparent to-[#020202] pointer-events-none"></div>
              <div className="absolute inset-0 border-[0.5px] border-white/5 pointer-events-none"></div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 space-y-16">
           <div className="text-center space-y-4">
             <span className="text-brass-mid font-mono text-[10px] uppercase tracking-[0.6em] block">Remote Command</span>
             <h2 className="text-6xl font-black text-white uppercase tracking-tighter leading-none">Global <br/><span className="text-brass-mid">Monitoring</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div className="relative mx-auto border-[12px] border-[#1a1a1a] rounded-[2.5rem] h-[600px] w-[300px] bg-obsidian overflow-hidden shadow-2xl">
                 <div className="absolute top-0 w-full h-8 bg-[#1a1a1a] flex justify-center items-center z-20">
                    <div className="w-16 h-4 bg-[#0d0d0d] rounded-full"></div>
                 </div>
                 <div className="p-6 space-y-6 pt-12 relative z-10 h-full bg-gradient-to-b from-obsidian to-[#050505]">
                    <div className="flex justify-between items-center border-b border-white/10 pb-4">
                       <span className="text-brass-mid font-black uppercase text-xs">ZaZen Mobile</span>
                       <div className="w-2 h-2 bg-verdigris rounded-full glow-status"></div>
                    </div>
                    <div className="space-y-2">
                       <span className="text-[10px] text-gray-500 font-mono uppercase">Unit_ID: Z-550L-A4</span>
                       <div className="text-4xl font-black text-white">-22.4°C</div>
                    </div>
                    <div className="h-32 bg-white/5 border border-white/10 relative overflow-hidden">
                       <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-verdigris/20 to-transparent"></div>
                       <svg className="absolute bottom-0 left-0 w-full h-24 text-verdigris" viewBox="0 0 100 24" preserveAspectRatio="none">
                          <path d="M0,24 L10,20 L20,22 L30,18 L40,19 L50,15 L60,18 L70,14 L80,16 L90,12 L100,14 V24 H0 Z" fill="currentColor" opacity="0.4" />
                          <path d="M0,24 L10,20 L20,22 L30,18 L40,19 L50,15 L60,18 L70,14 L80,16 L90,12 L100,14" fill="none" stroke="currentColor" strokeWidth="2" />
                       </svg>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                       <div className="p-3 bg-white/5 rounded border border-white/5">
                          <span className="block text-[8px] text-gray-500 uppercase">Battery</span>
                          <span className="text-sm font-bold text-white">98%</span>
                       </div>
                       <div className="p-3 bg-white/5 rounded border border-white/5">
                          <span className="block text-[8px] text-gray-500 uppercase">Input</span>
                          <span className="text-sm font-bold text-brass-mid">SOLAR</span>
                       </div>
                    </div>
                 </div>
             </div>
             <div className="space-y-8">
                <div className="space-y-4">
                   <h3 className="text-4xl font-black text-white uppercase tracking-tighter">Control from Anywhere</h3>
                   <p className="text-gray-400 font-light leading-relaxed">Real-time telemetry at your fingertips. Adjust set-points, monitor battery reserves, and receive instant alerts for grid failures or thermal drift.</p>
                </div>
                <div className="space-y-4">
                   {[
                      { l: "Instant Alerts", d: "Push notifications for power state changes." },
                      { l: "Historical Logs", d: "Export 12-month temperature data for compliance." },
                      { l: "Fleet View", d: "Manage multiple units across different territories." }
                   ].map((f, i) => (
                      <div key={i} className="flex gap-4 items-start">
                         <div className="w-6 h-6 border border-brass-mid/30 flex items-center justify-center text-brass-mid mt-1">
                            <div className="w-1.5 h-1.5 bg-brass-mid"></div>
                         </div>
                         <div>
                            <h4 className="text-white font-bold uppercase text-sm">{f.l}</h4>
                            <p className="text-gray-500 text-xs font-mono mt-1">{f.d}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        </section>

        <section id="products" ref={(el) => (revealRefs.current[3] = el)} className="max-w-7xl mx-auto px-8 space-y-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <h2 className="text-5xl font-black text-white uppercase tracking-tighter">Hardware Array</h2>
              <div className="flex gap-4">
                <button onClick={() => setActiveVertical('freezer')} className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${activeVertical === 'freezer' ? 'bg-brass-mid text-obsidian shadow-[0_0_20px_rgba(181,166,66,0.3)]' : 'bg-white/5 text-gray-400'}`}>Freezers</button>
                <button onClick={() => setActiveVertical('chiller')} className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${activeVertical === 'chiller' ? 'bg-brass-mid text-obsidian shadow-[0_0_20px_rgba(181,166,66,0.3)]' : 'bg-white/5 text-gray-400'}`}>Chillers</button>
              </div>
            </div>
            <div className="flex gap-6 text-[10px] font-black uppercase text-gray-600 tracking-widest">
               <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-verdigris rounded-full glow-status"></div> Dust Proof</span>
               <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-verdigris rounded-full glow-status"></div> Moisture Proof</span>
               <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-verdigris rounded-full glow-status"></div> Voltage Guard</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeVertical === 'freezer' ? MODELS : CHILLER_MODELS).map(model => (
              <ProductCard key={model.id} model={model} />
            ))}
          </div>
        </section>

        <section ref={(el) => (revealRefs.current[4] = el)} className="max-w-7xl mx-auto px-8">
          <div className="bg-gradient-to-r from-brass-dark/20 to-obsidian border border-brass-mid/20 p-12 md:p-24 relative overflow-hidden group">
             <div className="relative z-10 max-w-2xl space-y-10">
                <h2 className="text-6xl font-black text-white tracking-tighter leading-none uppercase group-hover:text-brass-bright transition-colors duration-700">Bespoke <br/><span className="text-brass-mid">Consultation</span>.</h2>
                <p className="text-gray-400 text-lg font-light leading-relaxed">Ready to transform your cooling infrastructure? Initiate the consultation protocol today.</p>
                <button onClick={() => setShowPortal('build')} className="px-12 py-5 bg-brass-mid text-obsidian font-black text-xs uppercase tracking-[0.3em] hover:bg-brass-bright transition-all shadow-xl mechanical-hover">Start Protocol</button>
             </div>
             <div className="absolute top-1/2 right-0 transform translate-x-1/4 -translate-y-1/2 text-brass-mid/5 font-black text-[20vw] pointer-events-none select-none uppercase tracking-tighter italic transition-all duration-1000 group-hover:opacity-10 group-hover:scale-110">ZAZEN</div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 space-y-16">
          <div className="text-center space-y-4">
             <span className="text-brass-mid font-mono text-[10px] uppercase tracking-[0.6em] block">Field Verification</span>
             <h2 className="text-6xl font-black text-white uppercase tracking-tighter leading-none">Client <br/><span className="text-brass-mid">Testimonials</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             {TESTIMONIALS.map((t, i) => (
                <div key={i} className="p-10 border border-white/5 bg-white/[0.02] relative group hover:border-brass-mid/30 transition-all">
                   <div className="text-4xl text-brass-mid/20 font-serif absolute top-6 left-6">"</div>
                   <p className="text-gray-400 font-light italic leading-relaxed mb-6 relative z-10">{t.quote}</p>
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white font-black uppercase text-xs">{t.name.charAt(0)}</div>
                      <div>
                         <h4 className="text-white font-bold uppercase text-xs tracking-wider">{t.name}</h4>
                         <span className="text-brass-mid text-[9px] font-mono uppercase tracking-widest">{t.role}</span>
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-8 space-y-16">
          <div className="text-center space-y-4">
             <span className="text-brass-mid font-mono text-[10px] uppercase tracking-[0.6em] block">Service Protocols</span>
             <h2 className="text-6xl font-black text-white uppercase tracking-tighter leading-none">Support <br/><span className="text-brass-mid">Tiers</span></h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 items-center">
             {SERVICE_TIERS.map((tier, i) => (
                <div key={i} className={`p-10 border space-y-8 relative ${i === 1 ? 'bg-white/5 border-brass-mid shadow-2xl scale-105 z-10' : 'bg-transparent border-white/10 hover:border-white/30'}`}>
                   {i === 1 && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brass-mid text-obsidian text-[9px] font-black uppercase px-4 py-1 tracking-widest">Recommended</div>}
                   <div className="space-y-2 text-center">
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter">{tier.name}</h3>
                      <div className="text-3xl font-mono text-brass-bright">{tier.price}</div>
                   </div>
                   <ul className="space-y-4">
                      {tier.features.map((f, j) => (
                         <li key={j} className="flex items-center gap-3 text-xs text-gray-400 font-mono uppercase">
                            <div className="w-1.5 h-1.5 bg-verdigris rounded-full"></div>
                            {f}
                         </li>
                      ))}
                   </ul>
                   <button onClick={() => setShowPortal('build')} className={`w-full py-4 font-black uppercase text-[10px] tracking-[0.3em] transition-all ${i === 1 ? 'bg-brass-mid text-obsidian hover:bg-brass-bright' : 'border border-white/20 text-white hover:bg-white/10'}`}>Select Protocol</button>
                </div>
             ))}
          </div>
        </section>
      </main>

      <footer className="bg-black py-24 px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-center">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 border border-brass-mid flex items-center justify-center font-black text-brass-mid">Z</div>
             <span className="font-black text-2xl tracking-tighter text-white uppercase">ZaZen Systems</span>
          </div>
          <div className="flex justify-center gap-12 text-[10px] font-black uppercase tracking-widest text-gray-600">
             <button onClick={() => setShowPortal('archive')} className="hover:text-white transition-colors">Engineering</button>
             <button onClick={() => setShowPortal('cases')} className="hover:text-white transition-colors">Case Studies</button>
             <button onClick={() => setShowPortal('support')} className="hover:text-white transition-colors">Support</button>
          </div>
          <div className="text-right text-[10px] font-mono text-gray-700">© 2024 ZAZEN_SYSTEMS // INDIA_REFRIGERATION_GROUP</div>
        </div>
      </footer>

      <Overlay isOpen={showPortal === 'foundries'} onClose={() => setShowPortal(null)} title="GLOBAL_FOUNDRY_MAP_L2">
        <div className="grid md:grid-cols-3 gap-8">
          {GLOBAL_FOUNDRIES.map((f, i) => (
            <div key={i} className="p-8 border border-white/5 bg-white/5 space-y-6 hover:border-brass-mid/40 transition-all duration-500">
              <div className="flex justify-between items-center">
                <span className="text-brass-mid font-mono text-[9px] uppercase tracking-widest">{f.status}</span>
                <div className="w-2 h-2 bg-verdigris rounded-full glow-status"></div>
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{f.location}</h3>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">{f.focus}</p>
            </div>
          ))}
        </div>
      </Overlay>

      <Overlay isOpen={showPortal === 'build'} onClose={() => setShowPortal(null)} title="INITIATE_CONSULTATION_PROTOCOL">
        <div className="max-w-3xl mx-auto space-y-12 pb-10 animate-power-on">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Project Parameters</h2>
              <p className="text-gray-500 text-[10px] uppercase tracking-widest font-mono italic">Define your cooling requirements for engineering assessment.</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert('Request transmitted to engineering team.'); setShowPortal(null); }} className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                   <div className="group">
                      <label className="block text-[9px] font-black uppercase tracking-widest text-brass-mid mb-2 group-hover:text-brass-bright transition-colors">Organization_ID</label>
                      <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 text-white font-mono focus:border-brass-mid outline-none transition-colors placeholder:text-gray-700 uppercase" placeholder="COMPANY NAME" />
                   </div>
                   <div className="group">
                      <label className="block text-[9px] font-black uppercase tracking-widest text-brass-mid mb-2 group-hover:text-brass-bright transition-colors">Contact_Vector</label>
                      <input type="email" className="w-full bg-transparent border-b border-white/20 py-2 text-white font-mono focus:border-brass-mid outline-none transition-colors placeholder:text-gray-700 uppercase" placeholder="EMAIL ADDRESS" />
                   </div>
                </div>
                <div className="space-y-8">
                   <div className="group">
                      <label className="block text-[9px] font-black uppercase tracking-widest text-brass-mid mb-2 group-hover:text-brass-bright transition-colors">Target_Sector</label>
                      <select className="w-full bg-obsidian border-b border-white/20 py-2 text-white font-mono focus:border-brass-mid outline-none transition-colors uppercase">
                        <option>Dairy Processing</option>
                        <option>Pharmaceutical Cold Chain</option>
                        <option>Agricultural Storage</option>
                        <option>Retail / HORECA</option>
                        <option>Other / Custom</option>
                      </select>
                   </div>
                   <div className="group">
                      <label className="block text-[9px] font-black uppercase tracking-widest text-brass-mid mb-2 group-hover:text-brass-bright transition-colors">Est_Volume</label>
                      <select className="w-full bg-obsidian border-b border-white/20 py-2 text-white font-mono focus:border-brass-mid outline-none transition-colors uppercase">
                        <option>1 - 10 Units</option>
                        <option>10 - 50 Units</option>
                        <option>50 - 100 Units</option>
                        <option>100+ Units (Enterprise)</option>
                      </select>
                   </div>
                </div>
              </div>
              <div className="group">
                 <label className="block text-[9px] font-black uppercase tracking-widest text-brass-mid mb-2 group-hover:text-brass-bright transition-colors">Technical_Brief</label>
                 <textarea className="w-full bg-transparent border-b border-white/20 py-2 text-white font-mono focus:border-brass-mid outline-none transition-colors placeholder:text-gray-700 h-24 resize-none uppercase" placeholder="DESCRIBE SPECIFIC REQUIREMENTS OR CHALLENGES..."></textarea>
              </div>
              <button type="submit" className="w-full py-6 bg-brass-mid text-obsidian font-black uppercase text-xs tracking-[0.4em] hover:bg-brass-bright transition-all shadow-xl mechanical-hover">Transmit Request</button>
            </form>
        </div>
      </Overlay>

      <Overlay isOpen={showPortal === 'cases'} onClose={() => setShowPortal(null)} title="CASE_STUDY_ARCHIVE">
        <div className="grid md:grid-cols-2 gap-8 animate-power-on">
          {CASE_STUDIES.map((study, i) => (
             <div key={i} className="p-10 border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-all group space-y-6 relative overflow-hidden">
                <div className="space-y-2">
                   <span className="text-verdigris font-mono text-[9px] uppercase tracking-widest">{study.location}</span>
                   <h3 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:text-brass-bright transition-colors">{study.title}</h3>
                </div>
                <div className="space-y-4 pt-4 border-t border-white/5">
                   <div>
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block mb-1">Challenge</span>
                      <p className="text-gray-400 text-sm font-light leading-relaxed">{study.challenge}</p>
                   </div>
                   <div>
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block mb-1">Solution</span>
                      <p className="text-gray-400 text-sm font-light leading-relaxed">{study.solution}</p>
                   </div>
                   <div className="bg-brass-mid/10 p-4 border border-brass-mid/20">
                      <span className="text-[9px] font-black text-brass-mid uppercase tracking-widest block mb-1">Impact</span>
                      <p className="text-white text-sm font-bold">{study.results}</p>
                   </div>
                </div>
             </div>
          ))}
        </div>
      </Overlay>

      <Overlay isOpen={showPortal === 'support'} onClose={() => setShowPortal(null)} title="TECHNICAL_SUPPORT_UPLINK">
         <div className="grid md:grid-cols-2 gap-12 animate-power-on">
            <div className="space-y-8">
               <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Direct Uplink Channels</h3>
               <div className="space-y-6">
                  <div className="p-6 border border-white/10 flex items-center gap-6 hover:border-brass-mid/50 transition-all cursor-pointer group">
                     <div className="w-12 h-12 bg-white/5 flex items-center justify-center text-brass-mid group-hover:bg-brass-mid group-hover:text-obsidian transition-all">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                     </div>
                     <div>
                        <span className="block text-[9px] font-black uppercase tracking-widest text-gray-500">Emergency Line</span>
                        <span className="text-xl font-mono text-white group-hover:text-brass-bright">+91 1800-ZAZEN-SOS</span>
                     </div>
                  </div>
                  <div className="p-6 border border-white/10 flex items-center gap-6 hover:border-brass-mid/50 transition-all cursor-pointer group">
                     <div className="w-12 h-12 bg-white/5 flex items-center justify-center text-brass-mid group-hover:bg-brass-mid group-hover:text-obsidian transition-all">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                     </div>
                     <div>
                        <span className="block text-[9px] font-black uppercase tracking-widest text-gray-500">Technical Mail</span>
                        <span className="text-xl font-mono text-white group-hover:text-brass-bright">support@zazen.systems</span>
                     </div>
                  </div>
               </div>
            </div>
            <div className="space-y-8">
               <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Diagnostic FAQ</h3>
               <div className="space-y-4">
                  {[
                     { q: "Unit showing 'Solar Priority' but grid is on?", a: "System automatically prefers solar DC input to minimize costs. This is normal behavior." },
                     { q: "Core temperature drift of 0.5°C?", a: "Within acceptable parameters. PCM buffer will stabilize if drift exceeds 1.0°C." },
                     { q: "How to reset telemetry module?", a: "Hold the 'Z' logo on the control panel for 5 seconds to initiate a soft reboot." }
                  ].map((faq, i) => (
                     <div key={i} className="p-6 bg-white/[0.02] border-l-2 border-brass-mid/20 hover:border-brass-mid transition-all">
                        <h4 className="text-white font-bold uppercase text-xs mb-2 tracking-wide">{faq.q}</h4>
                        <p className="text-gray-500 text-xs leading-relaxed">{faq.a}</p>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </Overlay>

      <Overlay isOpen={showPortal === 'archive'} onClose={() => setShowPortal(null)} title="ENGINEERING_ARCHIVE_V2">
         <div className="space-y-12 animate-power-on">
            <div className="grid md:grid-cols-2 gap-8">
               {TECHNICAL_DOCS.map((doc) => (
                  <div key={doc.id} onClick={() => { setShowPortal(null); setActiveDoc(doc); }} className="p-8 border border-white/10 hover:border-brass-mid cursor-pointer group transition-all">
                     <span className="text-[9px] font-mono text-brass-mid uppercase tracking-widest block mb-4">Doc_ID: {doc.id.toUpperCase()}</span>
                     <h3 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:text-brass-bright mb-4">{doc.title}</h3>
                     <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">{doc.content}</p>
                     <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-white group-hover:translate-x-2 transition-transform">
                        <span>Read Protocol</span>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                     </div>
                  </div>
               ))}
               <div className="p-8 border border-white/5 border-dashed flex flex-col items-center justify-center text-center space-y-4 group opacity-50 hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/20 group-hover:text-white group-hover:border-white transition-all">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                  </div>
                  <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Request Legacy Schematics</span>
               </div>
            </div>
         </div>
      </Overlay>

      <Overlay isOpen={!!activeDoc} onClose={() => setActiveDoc(null)} title={`SPEC // ${activeDoc?.id.toUpperCase()}`}>
        <div className="space-y-8 animate-power-on">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">{activeDoc?.title}</h2>
          <div className="text-lg text-gray-400 font-light whitespace-pre-wrap leading-relaxed border-l-2 border-brass-mid/30 pl-8">{activeDoc?.content}</div>
        </div>
      </Overlay>
    </div>
  );
};

export default App;
