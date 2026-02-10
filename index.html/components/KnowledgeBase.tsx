
import React, { useState } from 'react';
import { Database, ChevronRight, Hash, Clock, FilterX } from 'lucide-react';
import { KB_DATA } from '../constants';

const KnowledgeBase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>('NETWORKING');
  const categories = ['ALL', 'NETWORKING', 'SECURITY', 'INFRASTRUCTURE', 'DATABASES', 'DEVOPS'];

  const filteredArticles = selectedCategory === 'ALL' || !selectedCategory
    ? KB_DATA
    : KB_DATA.filter(article => article.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Database className="w-5 h-5 text-emerald-500" />
          DATABASE_CENTRE
        </h2>
        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest hidden md:inline">Index_Status: Synchronized</span>
          <span className="text-xs font-mono text-zinc-500">LAST SYNC: JUST NOW</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-4 bg-zinc-900/40 border border-zinc-800 rounded-lg sticky top-24">
            <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-4">Categories</h4>
            <nav className="space-y-1">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`
                    w-full text-left px-3 py-2 rounded text-sm transition-all duration-300 flex items-center justify-between group
                    ${selectedCategory === cat 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 translate-x-1' 
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-emerald-400 hover:translate-x-1 border border-transparent'}
                  `}
                >
                  <span className="font-mono tracking-tight text-xs">{cat}</span>
                  <ChevronRight className={`w-3 h-3 transition-all duration-300 ${selectedCategory === cat ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-lg hover:border-emerald-500/30 transition-all duration-300 group">
             <div className="flex items-center gap-2 mb-2">
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
               <span className="text-[10px] font-mono text-emerald-500/80 uppercase font-bold group-hover:text-emerald-400">Quick_Stat</span>
             </div>
             <p className="text-[10px] font-mono text-zinc-500 leading-tight">
               Currently indexing {KB_DATA.length} verified technical procedures.
             </p>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 space-y-6">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <article 
                key={article.id} 
                className="bg-zinc-900/40 border border-zinc-800 rounded-lg p-6 group hover:border-emerald-500/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                  <Hash className="w-24 h-24" />
                </div>
                
                <header className="mb-4 relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <Hash className="w-3 h-3 text-emerald-500 group-hover:scale-125 transition-transform duration-300" />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest group-hover:text-zinc-400 transition-colors">{article.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors duration-300">
                    {article.title}
                  </h3>
                </header>
                
                <div className="prose prose-invert max-w-none mb-6 relative z-10">
                  <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                    {article.content}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-zinc-800/50 relative z-10">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                    <Clock className="w-3 h-3 group-hover:text-emerald-500 transition-colors" />
                    UPDATED: {article.updatedAt}
                  </div>
                  <button className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-500 hover:text-emerald-300 uppercase tracking-widest font-bold group/btn">
                    Read Full Doc <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="h-64 flex flex-col items-center justify-center border border-dashed border-zinc-800 rounded-lg text-zinc-600 bg-zinc-900/20">
              <FilterX className="w-12 h-12 mb-4 opacity-20" />
              <p className="font-mono text-sm tracking-widest uppercase">No_Records_Found_For_Category</p>
              <button 
                onClick={() => setSelectedCategory('ALL')}
                className="mt-4 text-[10px] font-mono text-emerald-500 hover:text-emerald-400 hover:underline transition-all duration-300"
              >
                Reset_Filter
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
