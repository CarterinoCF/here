import { OperationMode } from "../constants";
import { User, Gamepad2, Hand, BatteryFull } from "lucide-react";
import { motion } from "motion/react";

interface ModeSelectorProps {
  currentMode: OperationMode;
  setMode: (mode: OperationMode) => void;
}

export default function ModeSelector({ currentMode, setMode }: ModeSelectorProps) {
  const modes: { id: OperationMode; label: string; icon: any; color: string; desc: string }[] = [
    { id: "FRIEND", label: "Friend Mode", icon: User, color: "text-brand-green", desc: "Local LM Studio + ChromaDB RAG. Low Latency." },
    { id: "GAMING", label: "Gaming Mode", icon: Gamepad2, color: "text-brand-yellow", desc: "JoyCaption (1.8s loop) + Gemini walkthroughs." },
    { id: "HANDY", label: "Handy Mode", icon: Hand, color: "text-brand-blue", desc: "Local LM Studio + Intiface Websocket parsing." },
    { id: "FULL_CHARGE", label: "Full Charge", icon: BatteryFull, color: "text-brand-red", desc: "Vision, RAG, Audio & Motion active." },
  ];

  return (
    <div className="flex flex-col gap-2 p-1 h-full">
      <h3 className="text-[11px] font-sans font-semibold uppercase text-white/40 tracking-widest mb-4">Active Pipeline</h3>
      <div className="flex flex-col gap-3">
        {modes.map((mode) => {
          const isActive = currentMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => setMode(mode.id)}
              className={`flex flex-col items-start gap-1 p-3 rounded-xl border transition-all text-left ${
                isActive 
                ? `bg-brand-blue/10 border-brand-blue/50 ring-1 ring-brand-blue/20` 
                : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`text-[13px] font-bold ${isActive ? 'text-white' : 'text-white/80'}`}>
                  {isActive ? "✓" : ""} {mode.label}
                </span>
              </div>
              <p className="text-[11px] text-white/50 leading-tight">
                {mode.desc}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <h3 className="text-[11px] font-sans font-semibold uppercase text-white/40 tracking-widest mb-4">Directory Map</h3>
        <div className="text-[10px] font-mono text-white/60 space-y-2 border-l-2 border-brand-blue pl-3 py-1 bg-white/5 rounded-r">
          <div className="truncate">/RAG: AI_Roleplay_ProjectMemory_Files</div>
          <div className="truncate">/SOULS: AI_Roleplay_ProjectMemorySouls</div>
          <div className="truncate">/GALLERY: AI_Roleplay_ProjectImage_Gallery</div>
        </div>
      </div>
    </div>
  );
}
