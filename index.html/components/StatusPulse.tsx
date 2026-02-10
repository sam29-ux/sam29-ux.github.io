
import React from 'react';

interface StatusPulseProps {
  label: string;
  color?: 'emerald' | 'amber' | 'red' | 'blue';
}

const StatusPulse: React.FC<StatusPulseProps> = ({ label, color = 'emerald' }) => {
  const colorMap = {
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
  };

  const shadowMap = {
    emerald: 'shadow-[0_0_10px_rgba(16,185,129,0.5)]',
    amber: 'shadow-[0_0_10px_rgba(245,158,11,0.5)]',
    red: 'shadow-[0_0_10px_rgba(239,68,68,0.5)]',
    blue: 'shadow-[0_0_10px_rgba(59,130,246,0.5)]',
  };

  return (
    <div className="flex items-center gap-2 px-2 py-1 rounded border border-zinc-800 bg-zinc-900/50">
      <div className={`w-2 h-2 rounded-full ${colorMap[color]} ${shadowMap[color]} pulse-emerald`}></div>
      <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-medium">
        {label}
      </span>
    </div>
  );
};

export default StatusPulse;
