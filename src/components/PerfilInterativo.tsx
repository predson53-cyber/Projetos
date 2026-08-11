import React, { useState } from 'react';
import { 
  User, 
  Award, 
  Coins, 
  Tablet, 
  Settings, 
  Image as ImageIcon, 
  Check, 
  Sparkles, 
  Paintbrush, 
  Layers 
} from 'lucide-react';
import { UserProfile, ArtworkPost } from '../types';

interface PerfilInterativoProps {
  user: UserProfile;
  artworks: ArtworkPost[];
  onOpenTabletModal: () => void;
  onOpenAtelie: () => void;
}

export const PerfilInterativo: React.FC<PerfilInterativoProps> = ({
  user,
  artworks,
  onOpenTabletModal,
  onOpenAtelie,
}) => {
  const userArtworks = artworks.filter(a => a.artistId === 'user_stefany' || a.artistName === user.name);

  return (
    <div id="perfil-interativo-root" className="flex flex-col gap-8">
      
      {/* Profile Header Hero Card */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-zinc-900 border border-purple-500/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative">
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover ring-4 ring-purple-500/50 shadow-2xl"
            />
            <span className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-black text-xs px-2.5 py-0.5 rounded-full shadow-lg">
              Nível {user.level}
            </span>
          </div>

          <div className="flex flex-col text-center sm:text-left gap-1">
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-100">{user.name}</h2>
            <p className="text-xs text-purple-300 font-medium">{user.handle}</p>
            <p className="text-xs text-zinc-300 leading-relaxed max-w-md mt-1">{user.bio}</p>

            {/* Level XP Progress Bar */}
            <div className="flex flex-col gap-1 mt-3 max-w-sm">
              <div className="flex justify-between text-[11px] text-zinc-400">
                <span>Progresso para Nível {user.level + 1}</span>
                <span className="font-mono text-purple-300">{user.xp} / 5000 XP</span>
              </div>
              <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
                <div 
                  className="h-full bg-gradient-to-r from-purple-500 to-amber-400" 
                  style={{ width: `${(user.xp / 5000) * 100}%` }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 w-full md:w-auto">
          <button
            onClick={onOpenTabletModal}
            className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-emerald-500/40 text-emerald-300 text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <Tablet className="w-4 h-4 text-emerald-400" />
            <span>Configurar Mesa Digitalizadora</span>
          </button>

          <button
            onClick={onOpenAtelie}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs shadow-lg hover:bg-amber-400 transition-all flex items-center justify-center gap-2"
          >
            <Paintbrush className="w-4 h-4" />
            <span>Criar Nova Arte no Ateliê</span>
          </button>
        </div>

      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-xs text-zinc-400 font-bold uppercase">Obras Criadas</span>
          <span className="text-2xl font-extrabold text-purple-300 mt-1">{user.artworksCount}</span>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-xs text-zinc-400 font-bold uppercase">Saldo ArtCoins</span>
          <span className="text-2xl font-extrabold text-amber-300 mt-1">{user.artCoins} AC</span>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-xs text-zinc-400 font-bold uppercase">Seguidores</span>
          <span className="text-2xl font-extrabold text-indigo-300 mt-1">{user.followersCount}</span>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
          <span className="text-xs text-zinc-400 font-bold uppercase">Conquistas</span>
          <span className="text-2xl font-extrabold text-emerald-300 mt-1">{user.badges.length}</span>
        </div>
      </div>

      {/* Badges Showcase */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-4 shadow-xl">
        <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-zinc-800 pb-3">
          <Award className="w-5 h-5 text-amber-400" />
          Medalhas e Conquistas do Artista
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {user.badges.map((b) => (
            <div key={b.id} className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-start gap-3">
              <span className="text-3xl">{b.icon}</span>
              <div className="flex flex-col">
                <span className="font-bold text-xs text-zinc-100">{b.name}</span>
                <span className="text-[11px] text-zinc-400 leading-tight mt-0.5">{b.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hardware & Tablet Specs */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-3 shadow-xl">
        <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
          <Tablet className="w-5 h-5 text-emerald-400" />
          Equipamento Digital Ativo
        </h3>
        <p className="text-xs text-zinc-300 bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
          {user.hardwareTablet} • Curva de Pressão Configurada: <span className="font-bold text-emerald-400 capitalize">{user.pressureCurve}</span>
        </p>
      </div>

      {/* Personal Portfolio */}
      <div className="flex flex-col gap-4">
        <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-purple-400" />
          Portfólio Pessoal na Comunidade ({userArtworks.length})
        </h3>

        {userArtworks.length === 0 ? (
          <p className="text-xs text-zinc-500 italic">Sua primeira arte publicada aparecerá aqui no seu portfólio.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {userArtworks.map((art) => (
              <div key={art.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="aspect-square bg-zinc-950 overflow-hidden">
                  <img src={art.imageUrl} alt={art.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-3">
                  <h4 className="font-bold text-xs text-zinc-100">{art.title}</h4>
                  <p className="text-[10px] text-zinc-400">{art.category} • {art.likesCount} Curtidas</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
