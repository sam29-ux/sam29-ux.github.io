
import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Terminal, 
  Cpu, 
  LayoutDashboard,
  Github,
  Linkedin,
  Twitter,
  Menu,
  X,
  Bell,
  Database,
  Network,
  Video,
  Instagram,
  Share2,
  Check
} from 'lucide-react';
import { ViewType } from './types';
import StatusPulse from './components/StatusPulse';
import TerminalHero from './components/TerminalHero';
import LogFeed from './components/LogFeed';
import VlogGrid from './components/VlogGrid';
import KnowledgeBase from './components/KnowledgeBase';
import AIAssistant from './components/AIAssistant';
import SystemGraphics from './components/SystemGraphics';
import LiveStats from './components/LiveStats';
import NetworkingView from './components/NetworkingView';
import InstagramFeed from './components/InstagramFeed';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ViewType>('db');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  const navItems = [
    { id: 'db', label: 'DATABASE_CENTRE', icon: Database },
    { id: 'networking', label: 'NETWORKING', icon: Network },
    { id: 'ai', label: 'NEURAL_CORE', icon: Cpu },
    { id: 'vlogs', label: 'VLOG_GALLERY', icon: Video },
    { id: 'instagram', label: 'SOCIAL_INTEL', icon: Instagram },
    { id: 'logs', label: 'SYSTEM_LOGS', icon: Terminal },
  ];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const isHomeView = activeTab === 'db' || activeTab === 'logs';

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0d0d0e] text-zinc-200">
      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 w-[280px] sm:w-72 bg-[#0d0d0e] border-r border-zinc-800 transform transition-transform duration-300 ease-in-out z-[60]
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 md:flex md:flex-col h-full
      `}>
        <div className="hidden md:flex items-center gap-2 px-8 py-10">
          <div className="relative">
             <LayoutDashboard className="w-8 h-8 text-emerald-500" />
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#0d0d0e]"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-mono font-bold text-sm leading-none text-white">COMMAND_CENTER</span>
            <span className="text-[10px] text-zinc-500 font-mono tracking-widest mt-1 uppercase">v3.4.1-stable</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 pt-20 md:pt-0 overflow-y-auto">
          <div className="md:hidden mb-6 px-4">
            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em]">Navigation_Menu</span>
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as ViewType);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group
                ${activeTab === item.id 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 translate-x-1 shadow-[0_0_15px_rgba(16,185,129,0.05)]' 
                  : 'text-zinc-500 hover:bg-zinc-800/50 hover:text-zinc-200 hover:translate-x-1 border border-transparent'}
              `}
            >
              <item.icon className={`w-5 h-5 transition-colors duration-300 ${activeTab === item.id ? 'text-emerald-500' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
              <span className="font-mono text-xs font-semibold tracking-wide uppercase transition-all duration-300">{item.label}</span>
              {activeTab === item.id && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,1)]"></div>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 space-y-4">
          <button 
            onClick={handleShare}
            className={`
              w-full flex items-center justify-center gap-2 py-3 rounded-lg border font-mono text-[10px] uppercase tracking-widest transition-all duration-300
              ${copySuccess 
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-white'}
            `}
          >
            {copySuccess ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
            {copySuccess ? 'LINK_COPIED' : 'COPY_SYSTEM_LINK'}
          </button>

          <div className="p-4 bg-zinc-900/40 border border-zinc-800 rounded-xl space-y-3">
            <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Live Status</h4>
            <StatusPulse label="Global Clusters: 100%" color="emerald" />
            <StatusPulse label="Network: Stable" color="emerald" />
            <StatusPulse label="Pending Tasks: 2" color="amber" />
          </div>

          <div className="flex items-center justify-around py-4">
             <a href="#" className="p-2 text-zinc-500 hover:text-emerald-500 hover:scale-125 transition-all duration-300"><Github className="w-5 h-5" /></a>
             <a href="#" className="p-2 text-zinc-500 hover:text-emerald-500 hover:scale-125 transition-all duration-300"><Linkedin className="w-5 h-5" /></a>
             <a href="#" className="p-2 text-zinc-500 hover:text-emerald-500 hover:scale-125 transition-all duration-300"><Instagram className="w-5 h-5" /></a>
             <a href="#" className="p-2 text-zinc-500 hover:text-emerald-500 hover:scale-125 transition-all duration-300"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-20 md:px-12 md:py-10">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8 pb-8 border-b border-zinc-800/50">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white flex flex-wrap items-center gap-2">
                Hello, Devansh
                <span className="text-zinc-500 font-normal text-sm">— Tech Support Eng</span>
              </h1>
              <p className="text-zinc-500 text-[9px] mt-1 uppercase font-mono tracking-widest">Active_Session: {activeTab.toUpperCase()}</p>
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-[#0d0d0e] bg-zinc-800 flex items-center justify-center hover:z-10 hover:scale-110 transition-transform cursor-pointer">
                    <img src={`https://picsum.photos/seed/${i+10}/32/32`} className="rounded-full" alt={`Avatar ${i}`} />
                  </div>
                ))}
              </div>
              <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-800/50 rounded-lg transition-all duration-300">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0d0d0e]"></span>
              </button>
            </div>
          </div>

          {isHomeView && (
            <div className="animate-in fade-in duration-500 space-y-8 md:space-y-10">
              <LiveStats />
              <TerminalHero />
            </div>
          )}

          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-[60vh]">
            {activeTab === 'db' && <KnowledgeBase />}
            {activeTab === 'networking' && <NetworkingView />}
            {activeTab === 'ai' && <AIAssistant />}
            {activeTab === 'vlogs' && <VlogGrid />}
            {activeTab === 'instagram' && <InstagramFeed />}
            {activeTab === 'logs' && (
              <div className="space-y-10">
                <SystemGraphics />
                <LogFeed />
              </div>
            )}
          </section>

          <footer className="mt-20 md:mt-32 pt-8 border-t border-zinc-800/50 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-600 text-[10px] font-mono uppercase tracking-[0.2em] text-center md:text-left">
            <div>© 2024 Devansh // Technical Support Engineering // Session_Len: 14h 22m</div>
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <a href="#" className="hover:text-emerald-500 hover:translate-y-[-1px] transition-all duration-300">ROOT_PRIVACY</a>
              <a href="#" className="hover:text-emerald-500 hover:translate-y-[-1px] transition-all duration-300">USER_TERMS</a>
              <a href="#" className="hover:text-emerald-500 hover:translate-y-[-1px] transition-all duration-300">SECURITY_MANIFESTO</a>
            </div>
          </footer>
        </div>
      </main>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#0d0d0e]/95 backdrop-blur-md z-[70]">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-500" />
          <span className="font-mono font-bold text-sm tracking-tight text-white">ENG_COMMAND</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          className="p-2 text-zinc-400 hover:text-white transition-colors duration-300"
          aria-label="Toggle navigation"
        >
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>
    </div>
  );
};

export default App;
