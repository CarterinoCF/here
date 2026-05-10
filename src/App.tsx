/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import StealthHeader from "./components/StealthHeader";
import ModeSelector from "./components/ModeSelector";
import ChatInterface from "./components/ChatInterface";
import SoulForge from "./components/SoulForge";
import HardwarePatterns from "./components/HardwarePatterns";
import { OperationMode, DIRECTORY_MAP } from "./constants";
import { AppState, Message } from "./types";
import { generateGamingAdvice } from "./services/geminiService";
import { GoogleGenAI } from "@google/genai";

export default function App() {
  const [state, setState] = useState<AppState>({
    currentMode: "FRIEND",
    geminiKey: "",
    handyKey: "",
    isStealthEnabled: false,
    activePattern: "",
    messages: [
      { role: "assistant", content: "System initialized. Local LM Studio heart beating. How can I accompany you today?" }
    ],
    activeSoul: {
      name: "Trish",
      voiceClone: "trish_voice_base.wav",
      persona: "A witty, supportive, and slightly tech-obsessed companion."
    },
    hardwareStatus: "READY",
  });

  const [activeTab, setActiveTab] = useState<"CHAT" | "SOUL" | "HARDWARE">("CHAT");

  // Gaming Mode Loop - Simulation
  useEffect(() => {
    let interval: any;
    if (state.currentMode === "GAMING" || state.currentMode === "FULL_CHARGE") {
      interval = setInterval(() => {
        // Simulate background JoyCaption conversion
        console.log("[VISION] Capturing screen frame... Converting to text (GGUF)...");
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [state.currentMode]);

  const handleSendMessage = async (text: string) => {
    const newUserMsg: Message = { role: "user", content: text };
    setState(prev => ({ ...prev, messages: [...prev.messages, newUserMsg] }));

    // Mock processing Delay
    setTimeout(async () => {
      let responseContent = "";
      let image: string | undefined;

      if (state.currentMode === "GAMING" || (state.currentMode === "FULL_CHARGE" && text.toLowerCase().includes("game"))) {
        if (state.geminiKey) {
          responseContent = await generateGamingAdvice(
            state.geminiKey, 
            "The player is currently in a dark dungeon, holding an Iron Sword. A locked chest sits in the corner with a blue glow.",
            text
          );
        } else {
          responseContent = "I'm detecting you're in the Shadow Crypt. To unlock that glowing chest, you need the Azure Key found in the earlier hallway.";
        }
      } else {
        // Standard Local LLM mock
        responseContent = `I understand. I'm processing your request using local LM Studio. [MOVE: slow_tease]`;
        
        // Random image trigger mock
        if (Math.random() > 0.7) {
          responseContent += " Check this out! [SHOW: vibe_check.jpg]";
        }
      }

      // Parse commands
      const moveMatch = responseContent.match(/\[MOVE: (.*?)\]/);
      if (moveMatch) {
         const pattern = moveMatch[1];
         setState(prev => ({ ...prev, activePattern: pattern, hardwareStatus: "PLAYING" }));
         setTimeout(() => setState(prev => ({ ...prev, hardwareStatus: "READY" })), 5000);
      }

      const showMatch = responseContent.match(/\[SHOW: (.*?)\]/);
      if (showMatch) {
        // Mock image from gallery
        image = "https://images.unsplash.com/photo-1614728263952-84ea206f99b6?w=800&auto=format&fit=crop";
      }

      const assistantMsg: Message = { 
        role: "assistant", 
        content: responseContent.replace(/\[MOVE: .*?\]/, "").replace(/\[SHOW: .*?\]/, "").trim(),
        image
      };

      setState(prev => ({ ...prev, messages: [...prev.messages, assistantMsg] }));
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col pt-[60px]">
      <StealthHeader 
        geminiKey={state.geminiKey}
        setGeminiKey={(val) => setState(prev => ({ ...prev, geminiKey: val }))}
        handyKey={state.handyKey}
        setHandyKey={(val) => setState(prev => ({ ...prev, handyKey: val }))}
        isStealthEnabled={state.isStealthEnabled}
        setIsStealthEnabled={(val) => setState(prev => ({ ...prev, isStealthEnabled: val }))}
      />

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[260px] bg-white/[0.02] border-r border-glass-border p-5 flex flex-col gap-6 overflow-y-auto">
          <ModeSelector 
            currentMode={state.currentMode}
            setMode={(mode) => setState(prev => ({ ...prev, currentMode: mode }))}
          />
          
          <div className="glass-card p-4 bg-white/[0.03]">
            <h3 className="text-[11px] font-sans font-semibold uppercase text-white/40 tracking-widest mb-4">Active Soul</h3>
            <div className="space-y-4">
              <div className="bg-black/30 p-3 rounded-lg border border-glass-border shadow-inner">
                <div className="text-sm font-bold text-white mb-0.5">{state.activeSoul?.name}</div>
                <div className="text-[9px] text-white/40 font-mono tracking-widest">ID://TRISH_V1</div>
              </div>
              <p className="text-[11px] text-white/50 leading-loose italic">
                "{state.activeSoul?.persona}"
              </p>
              <div className="pt-4 border-t border-glass-border space-y-3">
                 <div className="text-[10px] font-mono uppercase text-white/30 tracking-widest font-bold">RAG Memory</div>
                 <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green text-[9px] font-bold border border-brand-green/20 uppercase tracking-tighter">Lore</span>
                    <span className="px-2 py-0.5 rounded-full bg-brand-blue/10 text-brand-blue text-[9px] font-bold border border-brand-blue/20 uppercase tracking-tighter">Visual</span>
                    <span className="px-2 py-0.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-[9px] font-bold border border-brand-yellow/20 uppercase tracking-tighter">Soul</span>
                 </div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-glass-border">
            <div className="flex items-center gap-3 text-[10px] text-white/40 font-mono">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-green shadow-[0_0_8px_rgba(43,158,75,0.6)]" />
              Latency: 142ms
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden gap-5">
          {/* Tabs */}
          <nav className="flex gap-1.5">
            {[
              { id: "CHAT", label: "Main Interface" },
              { id: "SOUL", label: "Soul Forge" },
              { id: "HARDWARE", label: "Hardware & Patterns", hidden: !state.isStealthEnabled }
            ].map(tab => !tab.hidden && (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-2.5 text-[11px] font-sans font-bold uppercase tracking-widest rounded-t-lg border-x border-t transition-all ${
                  activeTab === tab.id 
                  ? 'bg-brand-blue text-white border-brand-blue shadow-lg shadow-brand-blue/20 translate-y-[1px] relative z-10' 
                  : 'bg-white/5 text-white/40 border-transparent hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Viewport */}
          <div className="flex-1 min-h-0 relative">
            <AnimatePresence mode="wait">
              {activeTab === "CHAT" && (
                <motion.div 
                  key="chat"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full"
                >
                  <ChatInterface 
                    mode={state.currentMode}
                    activePattern={state.activePattern}
                    hardwareStatus={state.hardwareStatus}
                    messages={state.messages}
                    onSendMessage={handleSendMessage}
                  />
                </motion.div>
              )}

              {activeTab === "SOUL" && (
                <motion.div 
                  key="soul"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full overflow-hidden"
                >
                  <SoulForge />
                </motion.div>
              )}

              {activeTab === "HARDWARE" && state.isStealthEnabled && (
                <motion.div 
                  key="hardware"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full"
                >
                  <HardwarePatterns onTrigger={(name) => setState(prev => ({ ...prev, activePattern: name, hardwareStatus: "PLAYING" }))} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Status */}
          <div className="flex items-center justify-between px-2">
            <div className="flex gap-6">
              <div className="flex items-center gap-2 text-[10px] font-mono text-white/40">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                LM Studio (1234): Active
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono text-white/40">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                Intiface (12345): Ready
              </div>
            </div>
            <div className="text-[10px] font-mono text-white/30 uppercase tracking-tighter">
              Faster-Whisper (Tiny.en) ON
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
