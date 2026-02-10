
import React from 'react';
import { Network, Code2, Cloud, Zap, Globe, Cpu, Database } from 'lucide-react';

const SystemGraphics: React.FC = () => {
  return (
    <div className="space-y-6 mb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Networking Graphic */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Network className="w-16 h-16 text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">Network_Traffic</span>
          </div>
          <div className="flex items-end gap-1 h-12 mb-2">
            {[40, 70, 45, 90, 65, 80, 30, 55, 75, 50, 85, 60].map((h, i) => (
              <div 
                key={i} 
                className="flex-1 bg-emerald-500/20 group-hover:bg-emerald-500/40 transition-all rounded-t-sm" 
                style={{ height: `${h}%` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-mono text-zinc-500">
            <span>RX: 1.2 GB/s</span>
            <span>TX: 840 MB/s</span>
          </div>
        </div>

        {/* SDE Graphic */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Code2 className="w-16 h-16 text-blue-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-blue-500" />
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">SDE_Build_Status</span>
          </div>
          <div className="space-y-2">
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[88%] animate-pulse"></div>
            </div>
            <div className="flex justify-between text-[10px] font-mono">
              <span className="text-zinc-500">PIPELINE: PROD_DEPLOY</span>
              <span className="text-blue-400">88% SYNC</span>
            </div>
            <div className="text-[9px] font-mono text-zinc-600 truncate">
              CMD: git push origin main --force-with-lease
            </div>
          </div>
        </div>

        {/* Cloud Graphic */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Cloud className="w-16 h-16 text-zinc-400" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Database className="w-4 h-4 text-zinc-400" />
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">Cloud_Cluster</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className={`h-2 rounded-sm ${i === 2 ? 'bg-amber-500/50 pulse-emerald' : 'bg-emerald-500/30'}`}></div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Cpu className="w-3 h-3 text-zinc-500" />
              <span className="text-[9px] font-mono text-zinc-500">LOAD: 12%</span>
            </div>
            <div className="flex items-center gap-1">
              <Network className="w-3 h-3 text-zinc-500" />
              <span className="text-[9px] font-mono text-zinc-500">NODES: 24/24</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Images Rack */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">Live_Infra_Telemetry</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: 'cloud', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400', label: 'Sat_Link' },
            { id: 'server', url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=400', label: 'Rack_D4' },
            { id: 'code', url: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400', label: 'Kernel_Log' },
            { id: 'network', url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400', label: 'Node_Map' }
          ].map((img) => (
            <div key={img.id} className="relative aspect-[16/10] bg-zinc-900 border border-zinc-800 rounded overflow-hidden group">
              <img 
                src={img.url} 
                alt={img.label}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-40 group-hover:opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div className="absolute bottom-2 left-2 text-[8px] font-mono text-emerald-500/70 group-hover:text-emerald-400 flex items-center gap-1">
                <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                {img.label} // 0xAF{Math.floor(Math.random() * 1000)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemGraphics;
