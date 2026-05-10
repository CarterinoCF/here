import { useState } from "react";
import { UserPlus, Upload, RefreshCw, Layers } from "lucide-react";
import { motion } from "motion/react";

export default function SoulForge() {
  const [name, setName] = useState("");
  const [persona, setPersona] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncGallery = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full overflow-y-auto p-4">
      {/* Creation Pane */}
      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <UserPlus size={18} className="text-brand-green" />
          <h2 className="font-sans font-bold text-sm uppercase tracking-widest text-white">Create New Soul</h2>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase text-white/40 tracking-widest font-bold">Character Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-black/30 border border-glass-border rounded-lg p-3 text-sm focus:border-brand-green outline-none transition-all"
              placeholder="e.g. Luna"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase text-white/40 tracking-widest font-bold">Voice Clone (.wav)</label>
            <div className="border border-dashed border-glass-border rounded-lg p-8 flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-colors cursor-pointer group">
              <Upload size={24} className="text-white/20 group-hover:text-brand-blue" />
              <span className="text-[11px] text-white/40">Upload Reference for AllTalk</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono uppercase text-white/40 tracking-widest font-bold">Base Persona</label>
            <textarea 
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              rows={5}
              className="w-full bg-black/30 border border-glass-border rounded-lg p-3 text-sm focus:border-brand-green outline-none resize-none transition-all"
              placeholder="Define character traits, speech patterns, and background..."
            />
          </div>

          <button className="w-full ham-btn-green p-3.5 rounded-lg font-mono text-xs uppercase tracking-widest shadow-lg shadow-brand-green/10 active:scale-[0.98] transition-all">
            Forge Identity
          </button>
        </div>
      </div>

      {/* Vision Sync Pane */}
      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-2 mb-4">
          <Layers size={18} className="text-brand-yellow" />
          <h2 className="font-sans font-bold text-sm uppercase tracking-widest text-white">Vision & Sync</h2>
        </div>

        <div className="space-y-6">
          <div className="bg-black/20 p-5 rounded-lg border border-glass-border">
            <p className="text-[11px] text-white/50 mb-5 leading-relaxed">
              Triggers a scan of the character's Gallery folder. Uses Concedo JoyCaption GGUF to generate metadata for Visual_Memory RAG.
            </p>
            
            <button 
              onClick={handleSyncGallery}
              disabled={isSyncing}
              className={`w-full ham-btn-yellow p-3.5 rounded-lg font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-brand-yellow/10 transition-all ${isSyncing ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98]'}`}
            >
              {isSyncing ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <RefreshCw size={16} />
              )}
              {isSyncing ? 'Syncing...' : 'Sync Gallery Memory'}
            </button>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-mono uppercase text-white/40 tracking-widest font-bold">Model Pipeline Status</label>
            <div className="ham-code-block font-mono text-[10px] space-y-2 border-glass-border bg-black/40">
              <div className="flex justify-between items-center">
                <span className="text-white/60">JoyCaption GGUF</span>
                <span className="text-brand-green font-bold">● OK</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/60">ProMMProj (Vision)</span>
                <span className="text-brand-green font-bold">● OK</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/60">ChromaDB Sync</span>
                <span className="text-brand-blue font-bold">● CONNECTED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
