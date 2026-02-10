
import React, { useState, useEffect } from 'react';

const TerminalHero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = `[SYS] INITIATING_BOOT_PROTOCOL_v4.2
[SYS] KERNEL_LOADED: 0x88239AB
[SYS] USER_AUTH: devansh_svc
[SYS] PERMISSIONS: ROOT_ADMIN

-- IDENTITY_MANIFEST --
NAME: Devansh
ROLE: Tech Support Architect
SPECIALTY: Cloud_Ops // Infra_Security
LOC: Mumbai_DC_01
-----------------------

[!] SYSTEM_STATUS: ONLINE
[!] SCANNING_NETWORK... COMPLETE
[!] SECURITY_CLEARANCE: LEVEL_5

READY FOR INPUT_`;
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 25);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative group overflow-hidden bg-zinc-900/40 border border-zinc-800 rounded-xl p-4 sm:p-6 mb-10 font-mono shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 opacity-20"></div>
      
      <div className="flex items-center gap-2 mb-4 border-b border-zinc-800 pb-3">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
          <div className="w-2 h-2 rounded-full bg-amber-500/40"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-500/40"></div>
        </div>
        <span className="ml-2 text-[9px] text-zinc-600 uppercase tracking-widest truncate">tTY1 // SSH // encrypted</span>
      </div>

      <pre className="text-zinc-300 whitespace-pre-wrap text-[11px] sm:text-sm leading-relaxed overflow-x-auto">
        {text}
        <span className="inline-block w-2 h-4 bg-emerald-500 ml-1 animate-pulse align-middle"></span>
      </pre>

      <div className="absolute top-2 right-2 opacity-5 flex flex-col items-end pointer-events-none">
        <span className="text-[40px] sm:text-[60px] font-bold select-none leading-none">01</span>
        <span className="text-[8px] sm:text-[10px] uppercase tracking-tighter">node_active</span>
      </div>
    </div>
  );
};

export default TerminalHero;
