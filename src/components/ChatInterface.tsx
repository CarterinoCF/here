import React, { useState, useRef, useEffect } from "react";
import { Send, Mic, Play, Square, Image as ImageIcon, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Message } from "../types";
import { OperationMode } from "../constants";

interface ChatInterfaceProps {
  mode: OperationMode;
  activePattern: string;
  hardwareStatus: string;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export default function ChatInterface({
  mode,
  activePattern,
  hardwareStatus,
  messages,
  onSendMessage,
}: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput("");
  };

  const getStatusColor = () => {
    switch(hardwareStatus) {
      case "READY": return "ready";
      case "ERROR": return "error";
      case "PLAYING": return "playing";
      default: return "idle";
    }
  };

  return (
    <div className="flex flex-col h-full glass-card overflow-hidden relative">
      {/* Hardware Status Overlay */}
      <div className="absolute top-4 right-4 z-20">
        <span className={`ham-status-indicator ${getStatusColor()} shadow-xl backdrop-blur-md border border-white/10`}>
          {activePattern ? `Active Pattern: ${activePattern}` : hardwareStatus}
        </span>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-black/10"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`max-w-[80%] rounded-xl px-5 py-3.5 text-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                : 'bg-white/5 border border-glass-border text-white/90 backdrop-blur-sm'
              }`}>
                {msg.content}
                {msg.image && (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mt-4 rounded-lg overflow-hidden border border-glass-border shadow-2xl"
                  >
                    <img src={msg.image} alt="AI Memory" className="w-full h-auto object-cover max-h-68" />
                    <div className="bg-black/60 p-2.5 text-[10px] font-mono flex items-center justify-between border-t border-glass-border">
                      <div className="flex items-center gap-2">
                        <ImageIcon size={12} className="text-brand-green" />
                        <span className="opacity-70">Visual_Memory://{msg.image.split('/').pop()?.substring(0, 15)}...</span>
                      </div>
                      <span className="text-brand-green uppercase tracking-tighter">Ready</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-5 border-t border-glass-border bg-black/40 backdrop-blur-xl">
        <form onSubmit={handleSubmit} className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsRecording(!isRecording)}
            className={`w-11 h-11 flex items-center justify-center rounded-full transition-all border ${
              isRecording 
              ? 'bg-brand-red border-brand-red text-white animate-pulse' 
              : 'bg-white/5 border-glass-border text-white/60 hover:text-white hover:bg-white/10'
            }`}
          >
            {isRecording ? <Square size={18} /> : <Mic size={18} />}
          </button>
          
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type or use voice input (Faster-Whisper active)..."
              className="w-full bg-black/30 border border-glass-border rounded-lg px-5 py-3 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20 outline-none transition-all placeholder:text-white/20"
            />
            {isRecording && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
                <span className="text-[10px] font-mono text-brand-red/80 uppercase font-bold tracking-tighter">Listen</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="ham-btn-green h-11 px-6 rounded-lg font-mono text-xs uppercase tracking-widest shadow-xl shadow-brand-green/20"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
