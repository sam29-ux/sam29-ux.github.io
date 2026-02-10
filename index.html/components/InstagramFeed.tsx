
import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink, Camera } from 'lucide-react';
import { INSTAGRAM_DATA } from '../constants';

const InstagramFeed: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2 group cursor-default">
          <Instagram className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
          SOCIAL_INTEL
        </h2>
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs font-mono text-zinc-500 hover:text-emerald-500 hover:translate-x-[-2px] flex items-center gap-2 transition-all duration-300 group"
        >
          VIEW_FULL_PROFILE <ExternalLink className="w-3 h-3 group-hover:scale-125 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INSTAGRAM_DATA.map((post) => (
          <div key={post.id} className="bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden group hover:border-emerald-500/40 hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-emerald-500/5">
            <div className="relative aspect-square overflow-hidden bg-zinc-950">
              <img 
                src={post.imageUrl} 
                alt="Instagram post" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex gap-8">
                  <div className="flex items-center gap-2 text-white group/stat">
                    <Heart className="w-6 h-6 fill-emerald-500 text-emerald-500 group-hover/stat:scale-125 transition-transform duration-300" />
                    <span className="font-bold">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white group/stat">
                    <MessageCircle className="w-6 h-6 fill-white group-hover/stat:scale-125 transition-transform duration-300" />
                    <span className="font-bold">{post.comments}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-zinc-600 group-hover:text-emerald-500/50 transition-colors" />
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest group-hover:text-zinc-400">FEED_POST_{post.id.toUpperCase()}</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-600">{post.date}</span>
              </div>
              <p className="text-sm text-zinc-400 font-mono leading-relaxed line-clamp-2 group-hover:text-zinc-300 transition-colors">
                {post.caption}
              </p>
              <div className="pt-4 border-t border-zinc-800/50 flex gap-4">
                 <span className="text-[9px] font-mono text-emerald-500/50 hover:text-emerald-400 cursor-default uppercase transition-colors">#TECH</span>
                 <span className="text-[9px] font-mono text-emerald-500/50 hover:text-emerald-400 cursor-default uppercase transition-colors">#ENGINEERING</span>
                 <span className="text-[9px] font-mono text-emerald-500/50 hover:text-emerald-400 cursor-default uppercase transition-colors">#VLOGS</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Extra spacer to increase page length as requested */}
      <div className="py-20 border-t border-dashed border-zinc-800 flex flex-col items-center justify-center text-zinc-700">
         <Instagram className="w-12 h-12 mb-4 opacity-10 hover:opacity-30 hover:scale-110 transition-all duration-500 cursor-default" />
         <p className="text-[10px] font-mono uppercase tracking-[0.5em]">End of Social Feed</p>
      </div>
    </div>
  );
};

export default InstagramFeed;
