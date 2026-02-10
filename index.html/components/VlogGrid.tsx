
import React from 'react';
import { Play, Eye, Calendar, Clock, Video } from 'lucide-react';
import { VLOG_DATA } from '../constants';

const VlogGrid: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Video className="w-5 h-5 text-emerald-500" />
          VLOG_GALLERY
        </h2>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-zinc-800 rounded text-xs font-mono hover:bg-emerald-500/20 hover:text-emerald-400 hover:translate-y-[-1px] transition-all duration-300">ALL</button>
          <button className="px-3 py-1 bg-zinc-900 text-zinc-500 rounded text-xs font-mono hover:bg-zinc-800 hover:text-zinc-300 transition-all duration-300">POSTMORTEMS</button>
          <button className="px-3 py-1 bg-zinc-900 text-zinc-500 rounded text-xs font-mono hover:bg-zinc-800 hover:text-zinc-300 transition-all duration-300">TUTORIALS</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {VLOG_DATA.map((vlog) => (
          <div key={vlog.id} className="group relative bg-zinc-900/40 border border-zinc-800 rounded-lg overflow-hidden flex flex-col hover:border-emerald-500/40 hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-emerald-500/5">
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={vlog.thumbnail} 
                alt={vlog.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 text-black fill-current translate-x-0.5" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 rounded text-[10px] font-mono font-bold text-white flex items-center gap-1 group-hover:bg-emerald-500 transition-colors duration-300">
                <Clock className="w-3 h-3" />
                {vlog.duration}
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-semibold text-zinc-100 mb-2 group-hover:text-emerald-400 transition-colors duration-300 line-clamp-2">
                {vlog.title}
              </h3>
              <p className="text-zinc-500 text-xs mb-4 line-clamp-2 flex-1 group-hover:text-zinc-400 transition-colors duration-300">
                {vlog.description}
              </p>
              
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800/50">
                <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-500">
                  <span className="flex items-center gap-1 group-hover:text-emerald-500/70 transition-colors">
                    <Eye className="w-3 h-3" />
                    {vlog.views}
                  </span>
                  <span className="flex items-center gap-1 group-hover:text-zinc-400 transition-colors">
                    <Calendar className="w-3 h-3" />
                    {vlog.date}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VlogGrid;
