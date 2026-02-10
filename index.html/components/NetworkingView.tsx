
import React, { useState, useEffect } from 'react';
import { 
  Network, 
  Wifi, 
  Globe, 
  Share2, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Binary, 
  Activity, 
  Server, 
  ArrowDownUp,
  Cpu,
  Layers,
  Search,
  Terminal as TerminalIcon
} from 'lucide-react';
import { KB_DATA } from '../constants';
import StatusPulse from './StatusPulse';

const BandwidthChart: React.FC<{ data: number[], color: string }> = ({ data, color }) => {
  const max = Math.max(...data, 100);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * 100},${40 - (v / max) * 35}`).join(' ');
  
  return (
    <svg viewBox="0 0 100 40" className="w-full h-12 overflow-visible">
      <defs>
        <linearGradient id="grad-net" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: color, stopOpacity: 0.3 }} />
          <stop offset="100%" style={{ stopColor: color, stopOpacity: 0 }} />
        </linearGradient>
      </defs>
      <path
        d={`M 0 40 L ${points} L 100 40 Z`}
        fill="url(#grad-net)"
        className="transition-all duration-700 ease-in-out"
      />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        points={points}
        className="transition-all duration-700 ease-in-out"
      />
    </svg>
  );
};

const NetworkingView: React.FC = () => {
  const networkingArticles = KB_DATA.filter(article => article.category === 'NETWORKING');
  const [throughput, setThroughput] = useState<number[]>(Array(30).fill(40));
  const [latency, setLatency] = useState(42);
  const [packetLoss, setPacketLoss] = useState(0.002);
  const [activeSockets, setActiveSockets] = useState(14204);

  useEffect(() => {
    const interval = setInterval(() => {
      setThroughput(prev => [...prev.slice(1), Math.max(20, Math.min(100, prev[prev.length - 1] + (Math.random() * 20 - 10)))]);
      setLatency(prev => Math.max(38, Math.min(55, prev + (Math.random() * 4 - 2))));
      setPacketLoss(prev => Math.max(0.001, Math.min(0.005, prev + (Math.random() * 0.0004 - 0.0002))));
      setActiveSockets(prev => prev + Math.floor(Math.random() * 11 - 5));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
      {/* NOC Control Panel Header */}
      <div className="relative p-5 sm:p-8 bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none rotate-12">
          <Network className="w-64 sm:w-96 h-64 sm:h-96 text-emerald-500" />
        </div>
        
        <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6 sm:gap-10">
          <div className="space-y-4 max-w-xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full text-[9px] font-mono font-bold tracking-widest uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                CORE_NOC
              </div>
              <StatusPulse label="Stable" color="emerald" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight flex items-center gap-3 sm:gap-4">
              <Network className="w-8 h-8 sm:w-10 h-10 text-emerald-500" />
              Network Ops
            </h2>
            <p className="text-zinc-400 font-mono text-xs sm:text-sm leading-relaxed">
              Global traffic analysis, protocol debugging, and infrastructure routing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
            <div className="px-5 py-4 bg-zinc-950/60 border border-zinc-800/50 rounded-xl">
              <div className="text-[10px] font-mono text-zinc-500 uppercase mb-2 flex items-center justify-between">
                <span>Ingress</span>
                <ArrowDownUp className="w-3 h-3 text-emerald-500" />
              </div>
              <div className="text-2xl font-mono font-bold text-zinc-100 mb-2">4.82 <span className="text-xs text-zinc-600">Gbps</span></div>
              <BandwidthChart data={throughput} color="#10b981" />
            </div>
            
            <div className="px-5 py-4 bg-zinc-950/60 border border-zinc-800/50 rounded-xl">
              <div className="text-[10px] font-mono text-zinc-500 uppercase mb-2 flex items-center justify-between">
                <span>Latency</span>
                <Zap className="w-3 h-3 text-blue-500" />
              </div>
              <div className="text-2xl font-mono font-bold text-zinc-100 mb-2">{latency.toFixed(1)} <span className="text-xs text-zinc-600">ms</span></div>
              <div className="h-12 flex items-end gap-1 px-1">
                {throughput.slice(-15).map((v, i) => (
                  <div key={i} className="flex-1 bg-blue-500/20 rounded-t-sm" style={{ height: `${v * 0.6}%` }}></div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block px-5 py-4 bg-zinc-950/60 border border-zinc-800/50 rounded-xl">
              <div className="text-[10px] font-mono text-zinc-500 uppercase mb-2 flex items-center justify-between">
                <span>Loss</span>
                <Activity className="w-3 h-3 text-amber-500" />
              </div>
              <div className="text-2xl font-mono font-bold text-zinc-100 mb-2">{packetLoss.toFixed(4)} <span className="text-xs text-zinc-600">%</span></div>
              <div className="flex flex-col gap-1.5 mt-2">
                <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[2%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#0f0f11] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="bg-zinc-900/40 px-6 py-4 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Binary className="w-4 h-4 sm:w-5 h-5 text-emerald-500" />
                <h3 className="text-[10px] sm:text-xs font-mono font-bold text-zinc-200 uppercase tracking-widest">PROTOCOL_ANALYSIS</h3>
              </div>
            </div>
            
            <div className="divide-y divide-zinc-800/40">
              {networkingArticles.map((article, idx) => (
                <div key={article.id} className="p-6 sm:p-8 hover:bg-zinc-800/10 transition-all group">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
                    <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 group-hover:text-emerald-500 transition-all font-mono text-sm sm:text-lg font-bold">
                      0{idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-[8px] font-mono text-emerald-500 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 uppercase tracking-widest">
                          Network_SOP
                        </span>
                        <time className="text-[9px] font-mono text-zinc-600 uppercase tracking-wider">{article.updatedAt}</time>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors mb-3">
                        {article.title}
                      </h3>
                      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-mono line-clamp-4">
                        {article.content}
                      </p>
                      <button className="flex items-center gap-2 text-[9px] font-mono text-emerald-500 hover:text-emerald-400 font-bold uppercase tracking-widest transition-all">
                        View Full Doc <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-zinc-950/40 border border-zinc-800 rounded-xl p-6">
            <h4 className="text-[10px] font-mono font-bold text-zinc-300 uppercase tracking-widest mb-6 flex items-center gap-3">
              <Activity className="w-4 h-4 text-emerald-500" />
              Live Route Topology
            </h4>
            <div className="space-y-6 relative">
               <div className="absolute left-[5.5px] top-0 bottom-0 w-px bg-zinc-800 border-l border-dashed border-zinc-700"></div>
               {[
                 { label: 'Ingress_Edge', status: 'OK', ip: '10.0.0.1', rtt: '1ms' },
                 { label: 'Auth_Proxy_L7', status: 'OK', ip: '10.0.0.2', rtt: '2ms' },
                 { label: 'Envoy_Mesh', status: 'OK', ip: '10.0.1.4', rtt: '4ms' },
                 { label: 'Storage_VPC', status: 'OK', ip: '10.0.5.1', rtt: '8ms' },
               ].map((node, i) => (
                 <div key={i} className="flex items-center gap-4 relative pl-5">
                    <div className="absolute left-0 w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] border-2 border-[#0d0d0e]"></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-mono text-zinc-200 font-bold truncate">{node.label}</div>
                      <div className="text-[8px] font-mono text-zinc-600">{node.ip}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[9px] font-mono text-emerald-500 font-bold">{node.status}</div>
                      <div className="text-[8px] font-mono text-zinc-700">{node.rtt}</div>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <div className="bg-emerald-500/[0.03] border border-emerald-500/10 rounded-xl p-5 sm:p-6 relative overflow-hidden">
             <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 pulse-emerald"></div>
                <h4 className="text-[9px] font-mono text-emerald-500 uppercase tracking-widest font-bold">Health AI Report</h4>
             </div>
             <p className="text-[10px] sm:text-[11px] font-mono text-zinc-400 leading-relaxed italic">
               "BGP convergence is optimal. QUIC adoption has successfully mitigated bufferbloat by 14.2% globally."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkingView;
