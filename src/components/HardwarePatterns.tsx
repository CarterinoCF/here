import { Cpu, Play, Settings2 } from "lucide-react";
import { Pattern } from "../constants";

interface HardwarePatternsProps {
  onTrigger: (name: string) => void;
}

export default function HardwarePatterns({ onTrigger }: HardwarePatternsProps) {
  const mockPatterns: Pattern[] = [
    { name: "sine", description: "Smooth sinusoidal wave motion. Gentle, continuous.", pattern: { start: [], loop: ["400,50", "400,20"] } },
    { name: "fast_stroke", description: "Quick full-range strokes. Rapid up and down.", pattern: { start: [], loop: ["250,0", "250,100"] } },
    { name: "slow_tease", description: "Slow, deliberate strokes with pauses.", pattern: { start: ["2000,50"], loop: ["3000,90", "1000,90"] } },
    { name: "pulse", description: "Rhythmic pulsing motion in mid-range.", pattern: { start: [], loop: ["150,55", "150,45"] } },
    { name: "depth_thrust", description: "Full depth thrusting motion. Deep strokes.", pattern: { start: ["1000,100"], loop: ["400,0", "300,50"] } },
  ];

  return (
    <div className="flex flex-col gap-6 h-full overflow-y-auto p-4">
      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cpu size={18} className="text-brand-blue" />
            <h2 className="font-sans font-bold text-sm uppercase tracking-widest text-white">Hardware Control & Patterns</h2>
          </div>
          <div className="flex items-center gap-3 bg-black/40 px-3 py-1.5 rounded-lg border border-glass-border shadow-inner">
            <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-[10px] font-mono text-white/50 uppercase tracking-tighter">Intiface connected: ws://localhost:12345</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockPatterns.map((pattern) => (
            <div 
              key={pattern.name}
              className="bg-white/5 border border-glass-border rounded-xl p-5 flex flex-col justify-between group hover:border-brand-blue/50 hover:bg-white/10 transition-all shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-mono text-[11px] text-white uppercase font-bold tracking-widest">{pattern.name}</h3>
                  <Settings2 size={12} className="text-white/20 group-hover:text-white/60 cursor-pointer transition-colors" />
                </div>
                <p className="text-[11px] text-white/40 leading-relaxed mb-6 italic">"{pattern.description}"</p>
              </div>
              <button 
                onClick={() => onTrigger(pattern.name)}
                className="ham-btn-blue w-full p-2.5 rounded-lg flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-brand-blue/10"
              >
                <Play size={14} fill="currentColor" />
                Execute
              </button>
            </div>
          ))}
        </div>

        <div className="bg-black/40 p-6 rounded-xl border border-glass-border space-y-4 shadow-inner">
          <h3 className="text-[10px] font-mono uppercase text-white/30 tracking-widest font-bold">Manual API Packet Injector</h3>
          <textarea 
            className="ham-textarea-json h-28 border-glass-border bg-black/60 focus:border-brand-blue transition-all"
            placeholder='{ "cmd": "MOVE", "pattern": "sine", "intensity": 0.8 }'
          />
          <div className="flex justify-between items-center">
            <p className="text-[10px] text-white/20 font-mono italic">Protobuf v3.x WebSocket Framing</p>
            <button className="ham-btn-blue px-8 py-2.5 rounded-lg font-mono text-[10px] uppercase tracking-widest shadow-lg shadow-brand-blue/20">
              Send Packet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
