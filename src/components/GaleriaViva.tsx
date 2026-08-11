import React, { useState } from 'react';
import { 
  Heart, 
  MessageSquare, 
  Repeat, 
  Share2, 
  Search, 
  Filter, 
  MapPin, 
  Sparkles, 
  Download, 
  X, 
  Send,
  Eye,
  Plus
} from 'lucide-react';
import { ArtworkPost, CritiquePin } from '../types';

interface GaleriaVivaProps {
  artworks: ArtworkPost[];
  onLikeArtwork: (id: string) => void;
  onAddCritiquePin: (artworkId: string, pin: CritiquePin) => void;
  onRemixArtwork: (artwork: ArtworkPost) => void;
  onOpenAR: (imageUrl: string) => void;
}

export const GaleriaViva: React.FC<GaleriaVivaProps> = ({
  artworks,
  onLikeArtwork,
  onAddCritiquePin,
  onRemixArtwork,
  onOpenAR,
}) => {
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  
  // Pin Drop State in Modal Inspector
  const [isPinModeActive, setIsPinModeActive] = useState(false);
  const [pinCommentText, setPinCommentText] = useState('');
  const [tempPinCoords, setTempPinCoords] = useState<{ x: number; y: number } | null>(null);

  const categories = ['Todas', 'Pintura Digital', 'Pixel Art', 'Ilustração', 'Concept Art', 'Quadrinhos'];

  const filteredArtworks = artworks.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.artistName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCat = selectedCategory === 'Todas' || art.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleImageClickForPin = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPinModeActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
    const yPercent = ((e.clientY - rect.top) / rect.height) * 100;
    setTempPinCoords({ x: xPercent, y: yPercent });
  };

  const handleConfirmPin = () => {
    if (!selectedArtwork || !tempPinCoords || !pinCommentText.trim()) return;
    const newPin: CritiquePin = {
      id: `pin_${Date.now()}`,
      author: 'Stefany Cruz',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      xPercent: tempPinCoords.x,
      yPercent: tempPinCoords.y,
      comment: pinCommentText,
      createdAt: 'Agora',
    };
    onAddCritiquePin(selectedArtwork.id, newPin);

    // Update local state for immediate feedback
    setSelectedArtwork(prev => prev ? {
      ...prev,
      critiquePins: [...prev.critiquePins, newPin]
    } : null);

    setTempPinCoords(null);
    setPinCommentText('');
    setIsPinModeActive(false);
  };

  return (
    <div id="galeria-viva-root" className="flex flex-col gap-6">
      
      {/* Search & Category Filter Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Buscar por título, artista, tag (ex: Cyberpunk, Aquarela)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-zinc-200 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Category Pill Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-600/20'
                  : 'bg-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Artwork Grid Feed */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredArtworks.map((art) => (
          <div
            key={art.id}
            className="group bg-zinc-900 border border-zinc-800/80 rounded-2xl overflow-hidden flex flex-col transition-all hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
          >
            {/* Artwork Image Container */}
            <div 
              className="relative aspect-[4/3] overflow-hidden bg-zinc-950 cursor-pointer"
              onClick={() => setSelectedArtwork(art)}
            >
              <img
                src={art.imageUrl}
                alt={art.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Overlay Badges */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="bg-zinc-950/80 backdrop-blur-md text-amber-300 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-md">
                  {art.category}
                </span>
                {art.critiquePins.length > 0 && (
                  <span className="bg-purple-950/80 backdrop-blur-md text-purple-300 border border-purple-500/30 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-purple-400" />
                    {art.critiquePins.length}
                  </span>
                )}
              </div>

              {/* Remix Badge ifDerivative */}
              {art.originalArtworkId && (
                <div className="absolute bottom-3 left-3 bg-indigo-950/90 backdrop-blur-md text-indigo-300 text-[10px] px-2 py-0.5 rounded-md border border-indigo-500/30 flex items-center gap-1">
                  <Repeat className="w-3 h-3 text-indigo-400" />
                  Evolução de {art.originalArtistName}
                </div>
              )}
            </div>

            {/* Artwork Details & Artist Bar */}
            <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
              <div>
                <h4 
                  onClick={() => setSelectedArtwork(art)}
                  className="font-bold text-sm text-zinc-100 hover:text-amber-300 cursor-pointer transition-colors line-clamp-1"
                >
                  {art.title}
                </h4>
                <p className="text-xs text-zinc-400 line-clamp-2 mt-1">
                  {art.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {art.tags.slice(0, 3).map((tag, idx) => (
                  <span key={idx} className="text-[10px] text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded-md border border-zinc-800">
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Artist Info & Interaction Stats Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <img
                    src={art.artistAvatar}
                    alt={art.artistName}
                    className="w-6 h-6 rounded-full object-cover ring-1 ring-purple-500/30"
                  />
                  <span className="text-xs font-medium text-zinc-300 truncate max-w-[100px]">
                    {art.artistName}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-400">
                  <button
                    onClick={() => onLikeArtwork(art.id)}
                    className={`flex items-center gap-1 hover:text-rose-400 transition-colors ${
                      art.isLiked ? 'text-rose-500 font-bold' : ''
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${art.isLiked ? 'fill-rose-500' : ''}`} />
                    <span>{art.likesCount}</span>
                  </button>

                  <button 
                    onClick={() => onRemixArtwork(art)}
                    title="Remixar / Evoluir esta arte no Ateliê"
                    className="flex items-center gap-1 hover:text-indigo-300 transition-colors"
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span>{art.remixCount}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Artwork Inspector Modal */}
      {selectedArtwork && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-hidden flex flex-col lg:flex-row shadow-2xl relative">
            
            {/* Close Modal Button */}
            <button
              onClick={() => setSelectedArtwork(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-950/80 hover:bg-zinc-800 text-zinc-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Image Canvas Display with Pin Drops */}
            <div className="lg:w-7/12 bg-zinc-950 flex flex-col items-center justify-center p-4 relative border-b lg:border-b-0 lg:border-r border-zinc-800">
              
              <div className="relative max-w-full max-h-[60vh] lg:max-h-[75vh] rounded-xl overflow-hidden group border border-zinc-800 shadow-2xl" onClick={handleImageClickForPin}>
                <img
                  src={selectedArtwork.imageUrl}
                  alt={selectedArtwork.title}
                  className="w-full h-auto object-contain cursor-crosshair"
                />

                {/* Render Existing Critique Pins */}
                {selectedArtwork.critiquePins.map((pin) => (
                  <div
                    key={pin.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group/pin"
                    style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
                  >
                    <div className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold text-[10px] flex items-center justify-center border-2 border-amber-300 shadow-lg animate-bounce">
                      <MapPin className="w-3 h-3" />
                    </div>

                    {/* Hover Pin Popup Tooltip */}
                    <div className="hidden group-hover/pin:block absolute bottom-8 left-1/2 -translate-x-1/2 w-48 bg-zinc-900 border border-purple-500/50 p-2.5 rounded-xl shadow-2xl text-[11px] text-zinc-100 z-30">
                      <p className="font-bold text-amber-300 mb-0.5">{pin.author}</p>
                      <p className="text-zinc-300">{pin.comment}</p>
                    </div>
                  </div>
                ))}

                {/* Temp Pending Pin Drop */}
                {tempPinCoords && (
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    style={{ left: `${tempPinCoords.x}%`, top: `${tempPinCoords.y}%` }}
                  >
                    <div className="w-7 h-7 rounded-full bg-rose-500 text-white flex items-center justify-center border-2 border-white shadow-lg animate-pulse">
                      <Plus className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </div>

              {/* Pin Drop Toggle Instructions */}
              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => setIsPinModeActive(!isPinModeActive)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isPinModeActive
                      ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{isPinModeActive ? 'Clique na imagem para apontar a crítica' : '+ Adicionar Marcador de Crítica na Imagem'}</span>
                </button>
              </div>

              {/* Form to submit pin comment */}
              {tempPinCoords && (
                <div className="mt-3 w-full bg-zinc-900 border border-purple-500/40 p-3 rounded-2xl flex flex-col gap-2">
                  <p className="text-xs text-purple-200 font-semibold">Novo comentário no ponto selecionado:</p>
                  <input
                    type="text"
                    placeholder="Ex: O degradê neste ponto está incrivelmente suave..."
                    value={pinCommentText}
                    onChange={(e) => setPinCommentText(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-100"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setTempPinCoords(null)}
                      className="px-3 py-1 rounded-lg bg-zinc-800 text-xs text-zinc-400"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={handleConfirmPin}
                      className="px-3 py-1 rounded-lg bg-purple-600 text-xs text-white font-bold"
                    >
                      Salvar Ponto de Crítica
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Critique Pins & Artist Details */}
            <div className="lg:w-5/12 p-6 flex flex-col gap-5 overflow-y-auto max-h-[80vh]">
              
              {/* Artist Header */}
              <div className="flex items-center gap-3">
                <img
                  src={selectedArtwork.artistAvatar}
                  alt={selectedArtwork.artistName}
                  className="w-12 h-12 rounded-2xl object-cover ring-2 ring-purple-500/40"
                />
                <div>
                  <h3 className="font-bold text-base text-zinc-100">{selectedArtwork.title}</h3>
                  <p className="text-xs text-zinc-400">Por {selectedArtwork.artistName} • {selectedArtwork.createdAt}</p>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
                {selectedArtwork.description}
              </p>

              {/* Quick Action Buttons: Remix / AR Projection */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onRemixArtwork(selectedArtwork);
                    setSelectedArtwork(null);
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-purple-600/20 hover:brightness-110"
                >
                  <Repeat className="w-4 h-4" />
                  <span>Remixar no Ateliê</span>
                </button>

                <button
                  onClick={() => {
                    onOpenAR(selectedArtwork.imageUrl);
                    setSelectedArtwork(null);
                  }}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:bg-amber-400"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Projetar em AR</span>
                </button>
              </div>

              {/* List of Critique Pins */}
              <div className="flex flex-col gap-3">
                <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-2 border-b border-zinc-800 pb-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  Pontos de Crítica e Mentoria Coletiva ({selectedArtwork.critiquePins.length})
                </h4>

                {selectedArtwork.critiquePins.length === 0 ? (
                  <p className="text-xs text-zinc-500 italic">Nenhum marcador de crítica adicionado ainda. Seja o primeiro a opinar na imagem!</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {selectedArtwork.critiquePins.map((p) => (
                      <div key={p.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-start gap-2.5">
                        <img src={p.authorAvatar} alt="" className="w-6 h-6 rounded-full object-cover" />
                        <div>
                          <p className="text-xs font-bold text-amber-300">{p.author}</p>
                          <p className="text-xs text-zinc-300 mt-0.5">{p.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
