import React, { useState } from 'react';
import { 
  BookOpen, 
  MessageCircle, 
  Plus, 
  Heart, 
  Share2, 
  Sparkles, 
  Paintbrush, 
  Layers 
} from 'lucide-react';
import { ComicStory } from '../types';

interface HistoriasVisuaisProps {
  comics: ComicStory[];
  onOpenAtelieWithPrompt: (promptText: string) => void;
}

export const HistoriasVisuais: React.FC<HistoriasVisuaisProps> = ({
  comics,
  onOpenAtelieWithPrompt,
}) => {
  const [selectedStory, setSelectedStory] = useState<ComicStory>(comics[0]);

  return (
    <div id="historias-visuais-root" className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-zinc-900 border border-indigo-500/40 rounded-3xl p-6 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit mb-2">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            Quadrinhos & Narrativas Visuais
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-100">
            Histórias Visuais Colaborativas
          </h2>
          <p className="text-xs text-zinc-300 mt-1">
            Crie tiras e quadrinhos webcomic quadro a quadro ou ajude a desenhar o próximo capítulo das histórias abertas da comunidade!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Comic Story Panel Reader */}
        {selectedStory && (
          <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-6 shadow-2xl">
            
            {/* Story Title & Author */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <img src={selectedStory.authorAvatar} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/40" />
                <div>
                  <h3 className="font-bold text-base text-zinc-100">{selectedStory.title}</h3>
                  <p className="text-xs text-zinc-400">Gênero: {selectedStory.genre} • Por {selectedStory.authorName}</p>
                </div>
              </div>

              {selectedStory.isOpenForCollab && (
                <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  Aberta para Continuação!
                </span>
              )}
            </div>

            {/* Comic Panels Grid Display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedStory.panels.map((panel) => (
                <div key={panel.id} className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden relative group shadow-xl">
                  
                  {/* Panel Artwork Image */}
                  <img src={panel.imageUrl} alt="" className="w-full h-64 object-cover" />

                  {/* Render Dialog Bubbles */}
                  {panel.dialogBubbles.map((bubble) => (
                    <div
                      key={bubble.id}
                      className="absolute max-w-[180px] bg-white text-zinc-950 p-2.5 rounded-2xl shadow-2xl text-[11px] font-bold border-2 border-black z-10 animate-fade-in"
                      style={{ left: `${bubble.xPercent}%`, top: `${bubble.yPercent}%` }}
                    >
                      {bubble.text}
                    </div>
                  ))}

                  {/* Panel Caption */}
                  {panel.caption && (
                    <div className="absolute bottom-2 left-2 right-2 bg-zinc-950/90 text-amber-300 p-2 rounded-xl border border-amber-500/30 text-xs font-semibold">
                      {panel.caption}
                    </div>
                  )}

                  <div className="absolute top-2 left-2 bg-zinc-950/80 text-zinc-300 text-[10px] font-bold px-2 py-0.5 rounded-md">
                    Quadro #{panel.panelNumber} • {panel.artistName}
                  </div>
                </div>
              ))}

              {/* Collab Slot: Draw Next Panel */}
              {selectedStory.isOpenForCollab && (
                <div 
                  onClick={() => onOpenAtelieWithPrompt(`Desenhe o Quadro #${selectedStory.panels.length + 1} para: ${selectedStory.title}`)}
                  className="bg-zinc-950/60 border-2 border-dashed border-purple-500/40 hover:border-purple-400 rounded-2xl h-64 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all hover:bg-purple-950/20 group"
                >
                  <Paintbrush className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform mb-2" />
                  <p className="text-xs font-bold text-purple-200">Desenhar o Quadro #{selectedStory.panels.length + 1}</p>
                  <p className="text-[11px] text-zinc-400 mt-1">Contribua para a continuação desta HQ no Ateliê Digital!</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Right Sidebar: Stories List & Create Story */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col gap-3 shadow-xl">
            <h3 className="text-xs font-bold text-zinc-200 flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" />
                Histórias da Comunidade
              </span>
            </h3>

            <div className="flex flex-col gap-2">
              {comics.map((st) => (
                <div
                  key={st.id}
                  onClick={() => setSelectedStory(st)}
                  className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                    selectedStory.id === st.id
                      ? 'bg-purple-950/40 border-purple-500/60'
                      : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <h4 className="font-bold text-xs text-zinc-100">{st.title}</h4>
                  <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">{st.synopsis}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
