
import React from 'react';
import { Terminal, CheckCircle2, AlertCircle, Search, Activity } from 'lucide-react';
import { LogEntry, LogStatus } from '../types';
import { LOG_DATA } from '../constants';

const LogFeed: React.FC = () => {
  const getStatusIcon = (status: LogStatus) => {
    switch (status) {
      case LogStatus.RESOLVED: return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case LogStatus.DEBUGGING: return <Activity className="w-4 h-4 text-amber-500" />;
      case LogStatus.INVESTIGATING: return <Search className="w-4 h-4 text-blue-500" />;
      case LogStatus.MONITORING: return <Terminal className="w-4 h-4 text-zinc-400" />;
    }
  };

  const getStatusColor = (status: LogStatus) => {
    switch (status) {
      case LogStatus.RESOLVED: return 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5';
      case LogStatus.DEBUGGING: return 'border-amber-500/30 text-amber-400 bg-amber-500/5';
      case LogStatus.INVESTIGATING: return 'border-blue-500/30 text-blue-400 bg-blue-500/5';
      case LogStatus.MONITORING: return 'border-zinc-500/30 text-zinc-400 bg-zinc-500/5';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-500" />
          SYSTEM_LOGS
        </h2>
        <span className="text-xs font-mono text-zinc-500 uppercase">Showing last {LOG_DATA.length} events</span>
      </div>

      <div className="relative border-l border-zinc-800 ml-4 pl-8 space-y-8">
        {LOG_DATA.map((log) => (
          <div key={log.id} className="relative group">
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center z-10 group-hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-emerald-500 group-hover:scale-125 transition-all duration-300"></div>
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-lg transition-all duration-300 hover:bg-zinc-900/60 hover:border-zinc-700/50 hover:shadow-2xl hover:shadow-emerald-500/5 hover:-translate-y-1">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase flex items-center gap-1.5 transition-all duration-300 ${getStatusColor(log.status)}`}>
                    {getStatusIcon(log.status)}
                    {log.status}
                  </span>
                  <h3 className="font-semibold text-zinc-100 group-hover:text-white transition-colors duration-300">{log.title}</h3>
                </div>
                <time className="text-xs font-mono text-zinc-500">{log.timestamp}</time>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                {log.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {log.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-mono bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded hover:bg-zinc-700 hover:text-emerald-400 hover:scale-105 cursor-default transition-all duration-300">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogFeed;
