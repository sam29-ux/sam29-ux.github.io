
import React, { useState, useRef, useEffect } from 'react';
import { Cpu, Send, Terminal, Loader2, User, Lock, Globe, ExternalLink, ShieldCheck } from 'lucide-react';
import { getGeminiChat } from '../services/geminiService';
import { GenerateContentResponse } from "@google/genai";

interface Source {
  uri: string;
  title: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
}

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '[LINK_ESTABLISHED] // NEURAL_CORE_v4.5_ONLINE. SEARCH_GROUNDING: ENABLED. HOW CAN I ASSIST?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatRef.current) {
        chatRef.current = getGeminiChat();
      }

      const response: GenerateContentResponse = await chatRef.current.sendMessage({ message: userMessage });
      const botResponse = response.text || "[ERROR] UNABLE_TO_REACH_CORE.";
      
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const sources: Source[] = [];
      if (groundingChunks) {
        groundingChunks.forEach((chunk: any) => {
          if (chunk.web?.uri && chunk.web?.title) {
            sources.push({ uri: chunk.web.uri, title: chunk.web.title });
          }
        });
      }
      
      const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: botResponse,
        sources: uniqueSources.length > 0 ? uniqueSources : undefined
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: '[ERR] NEURAL_CORE_OFFLINE. SYSTEM_HALT.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] sm:h-[80vh] bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="bg-zinc-900/60 border-b border-zinc-800 px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)] animate-pulse"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] sm:text-xs font-mono text-zinc-100 font-bold uppercase tracking-widest truncate max-w-[120px] sm:max-w-none">Neural_Core_v4.5</span>
            <span className="text-[8px] sm:text-[9px] font-mono text-emerald-500/70 uppercase">Search: ENABLED</span>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
           <div className="hidden xs:flex items-center gap-2 px-2 py-1 bg-emerald-500/5 border border-emerald-500/10 rounded text-[9px] font-mono text-emerald-500">
             <ShieldCheck size={10} />
             SECURE
           </div>
           <Lock size={14} className="text-zinc-500" />
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 sm:space-y-8 font-mono">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`flex gap-3 sm:gap-4 max-w-[95%] sm:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' : 'bg-zinc-800 border-zinc-700 text-zinc-400'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Cpu size={16} />}
              </div>
              <div className="space-y-3 min-w-0">
                <div className={`p-3 sm:p-4 text-[12px] sm:text-sm leading-relaxed rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-emerald-500/5 border border-emerald-500/10 text-emerald-50' 
                    : 'bg-zinc-800/50 border border-zinc-700/50 text-zinc-200 shadow-lg'
                }`}>
                  <div className="whitespace-pre-wrap break-words">{msg.content}</div>
                </div>
                
                {msg.sources && msg.sources.length > 0 && (
                  <div className="p-3 bg-zinc-950/50 border border-zinc-800/50 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                      <Globe size={11} className="text-emerald-500" />
                      Extracted_Intel
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((source, idx) => (
                        <a 
                          key={idx}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-2 py-1 bg-zinc-900 border border-zinc-800 rounded hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group max-w-full"
                        >
                          <span className="text-[9px] text-zinc-400 group-hover:text-emerald-400 truncate max-w-[120px] sm:max-w-[200px]">
                            {source.title}
                          </span>
                          <ExternalLink size={9} className="text-zinc-600 group-hover:text-emerald-500 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start items-center gap-3 sm:gap-4">
             <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-zinc-700 bg-zinc-800 flex items-center justify-center text-zinc-500">
               <Loader2 className="animate-spin" size={16} />
             </div>
             <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-emerald-500 font-mono text-[9px] italic tracking-widest uppercase">
                  Processing_Intel...
                </div>
                <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-1/2 animate-[shimmer_1.5s_infinite_linear]"></div>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 sm:p-4 bg-zinc-900/60 border-t border-zinc-800">
        <div className="relative flex items-center group">
          <div className="absolute left-4 text-emerald-500/50 group-focus-within:text-emerald-500 transition-colors pointer-events-none">
            <Terminal size={16} />
          </div>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type command..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-10 pr-10 py-3 text-[12px] sm:text-sm font-mono text-zinc-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder:text-zinc-700"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-3 p-1.5 text-zinc-500 hover:text-emerald-500 disabled:opacity-30 transition-all"
            title="Execute"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default AIAssistant;
