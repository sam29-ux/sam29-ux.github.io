
import React, { useState, useEffect } from 'react';
import { Cpu, Database, Zap, Clock, ShieldCheck, Fingerprint } from 'lucide-react';

const StatBox: React.FC<{ icon: any, label: string, value: string, sub: string, color?: string }> = ({ icon: Icon, label, value, sub, color = "text-emerald-500" }) => (
  <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-xl relative group hover:border-zinc-700 transition-all">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">{label}</span>
      </div>
      <div className="flex gap-0.5">
        {[1,2,3].map(i => <div key={i} className={`w-1 h-3 rounded-full ${i <= 2 ? 'bg-emerald-500/40' : 'bg-zinc-800'}`}></div>)}
      </div>
    </div>
    <div className="text-3xl font-mono font-bold tracking-tighter mb-1 text-zinc-100">{value}</div>
    <div className="text-[9px] font-mono text-zinc-600 uppercase">{sub}</div>
  </div>
);

const LiveStats: React.FC = () => {
  const [load, setLoad] = useState(12.4);
  const [mem, setMem] = useState(8.2);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoad(l => Math.max(5, Math.min(95, l + (Math.random() * 4 - 2))));
      setMem(m => Math.max(2, Math.min(16, m + (Math.random() * 0.2 - 0.1))));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      <StatBox 
        icon={Cpu} 
        label="proc_cluster_a" 
        value={`${load.toFixed(1)}%`} 
        sub={`load_avg: ${ (load/4).toFixed(2) }`} 
      />
      <StatBox 
        icon={Database} 
        label="mem_buffer_x" 
        value={`${mem.toFixed(1)}GB`} 
        sub="ecc_ready: active" 
      />
      <StatBox 
        icon={ShieldCheck} 
        label="security_node" 
        value="STABLE" 
        sub="vulnerabilities: 0" 
      />
      <StatBox 
        icon={Fingerprint} 
        label="session_id" 
        value="0xAF7C" 
        sub="auth_type: keypair" 
      />
    </div>
  );
};

export default LiveStats;
