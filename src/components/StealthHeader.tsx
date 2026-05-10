import { useState } from "react";
import { Eye, EyeOff, ShieldCheck, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StealthHeaderProps {
  geminiKey: string;
  setGeminiKey: (val: string) => void;
  handyKey: string;
  setHandyKey: (val: string) => void;
  isStealthEnabled: boolean;
  setIsStealthEnabled: (val: boolean) => void;
}

export default function StealthHeader({
  geminiKey,
  setGeminiKey,
  handyKey,
  setHandyKey,
  isStealthEnabled,
  setIsStealthEnabled,
}: StealthHeaderProps) {
  const [showGemini, setShowGemini] = useState(false);
  const [showHandy, setShowHandy] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-[60px] bg-black/40 backdrop-blur-[10px] border-b border-glass-border z-50 px-6 flex items-center justify-between shadow-lg">
      <div className="flex items-center gap-4">
        <h1 className="font-sans font-extrabold text-base tracking-widest text-brand-blue uppercase">
          S.O.U.L. <span className="text-white">STUDIO</span>
        </h1>
        <div className="h-6 w-px bg-glass-border mx-2" />
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-mono uppercase text-white/50 tracking-widest font-semibold">Gemini API</label>
            <div className="relative group">
              <input
                type={showGemini ? "text" : "password"}
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                placeholder="sk-gemini-..."
                className="bg-white/5 border border-glass-border rounded-md px-3 py-1.5 text-[11px] font-mono w-56 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 outline-none transition-all placeholder:opacity-30"
              />
              <button 
                onClick={() => setShowGemini(!showGemini)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              >
                {showGemini ? <EyeOff size={12} /> : <Eye size={12} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isStealthEnabled && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2"
              >
                <label className="text-[10px] font-mono uppercase text-white/50 tracking-widest font-semibold">Handy Key</label>
                <div className="relative group">
                  <input
                    type={showHandy ? "text" : "password"}
                    value={handyKey}
                    onChange={(e) => setHandyKey(e.target.value)}
                    placeholder="key-7788-..."
                    className="bg-white/5 border border-glass-border rounded-md px-3 py-1.5 text-[11px] font-mono w-40 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/30 outline-none transition-all placeholder:opacity-30"
                  />
                  <button 
                    onClick={() => setShowHandy(!showHandy)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  >
                    {showHandy ? <EyeOff size={12} /> : <Eye size={12} />}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 cursor-pointer select-none group">
          <span className="text-[20px] transition-all group-hover:scale-110 active:scale-95 grayscale hover:grayscale-0" title="Toggle Hardware Systems">👋</span>
          <input 
            type="checkbox" 
            checked={isStealthEnabled}
            onChange={(e) => setIsStealthEnabled(e.target.checked)}
            className="hidden"
          />
        </label>
      </div>
    </header>
  );
}
