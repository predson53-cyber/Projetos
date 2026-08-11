import React, { useState } from 'react';
import { 
  Trophy, 
  Award, 
  Coins, 
  Clock, 
  Flame, 
  ThumbsUp, 
  Sparkles, 
  Paintbrush, 
  CheckCircle,
  Crown
} from 'lucide-react';
import { Challenge } from '../types';

interface DesafiosHubProps {
  challenges: Challenge[];
  onVoteSubmission: (challengeId: string, submissionId: string) => void;
  onOpenAtelieWithPrompt: (promptText: string) => void;
}

export const DesafiosHub: React.FC<DesafiosHubProps> = ({
  challenges,
  onVoteSubmission,
  onOpenAtelieWithPrompt,
}) => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge>(challenges[0]);

  return (
    <div id="desafios-hub-root" className="flex flex-col gap-8">
      
      {/* Featured Challenge Hero Banner */}
      {selectedChallenge && (
        <div className="bg-gradient-to-r from-amber-950/80 via-purple-950 to-zinc-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          
          <div className="flex flex-col gap-4 max-w-xl z-10">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Desafio Semanal Ativo
              </span>
              <span className="bg-zinc-800 text-zinc-300 text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-400" />
                {selectedChallenge.endDate}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-100 tracking-tight">
              {selectedChallenge.title}
            </h2>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {selectedChallenge.description}
            </p>

            <div className="bg-zinc-950/80 border border-amber-500/30 p-3 rounded-2xl flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <p className="text-[10px] text-zinc-400 font-bold uppercase">Tema & Restrição Criativa:</p>
                <p className="text-xs font-bold text-amber-200">{selectedChallenge.themePrompt}</p>
              </div>
            </div>

            {/* Rewards Row */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Award className="w-4 h-4" />
                <span>+{selectedChallenge.prizeXp} XP</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <Coins className="w-4 h-4" />
                <span>+{selectedChallenge.prizeArtCoins} ArtCoins</span>
              </div>
              <div className="text-xs text-purple-300 font-semibold">
                Medalha: {selectedChallenge.badgeReward}
              </div>
            </div>

            {/* Action to Start Drawing */}
            <div className="pt-2">
              <button
                onClick={() => onOpenAtelieWithPrompt(selectedChallenge.themePrompt)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-extrabold text-xs shadow-xl hover:bg-amber-400 transition-all flex items-center gap-2"
              >
                <Paintbrush className="w-4 h-4" />
                <span>Desenhar para o Desafio</span>
              </button>
            </div>
          </div>

          {/* Banner Graphic Image */}
          <div className="w-full md:w-80 h-56 rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl relative shrink-0">
            <img src={selectedChallenge.bannerImage} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 text-xs font-bold text-zinc-200">
              {selectedChallenge.participantsCount} Artistas Participando
            </div>
          </div>

        </div>
      )}

      {/* Submissions & Voting Gallery */}
      <div className="flex flex-col gap-4">
        <h3 className="text-base font-bold text-zinc-100 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            Galeria de Obras Submetidas ao Desafio
          </span>
          <span className="text-xs text-zinc-400">Vote nas suas favoritas!</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedChallenge.submissions.map((sub) => (
            <div key={sub.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col p-4 gap-3 shadow-xl">
              <div className="aspect-square rounded-xl overflow-hidden bg-zinc-950">
                <img src={sub.imageUrl} alt={sub.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-zinc-100">{sub.title}</h4>
                  <p className="text-[11px] text-zinc-400">Por {sub.artistName}</p>
                </div>

                <button
                  onClick={() => onVoteSubmission(selectedChallenge.id, sub.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    sub.isVoted
                      ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{sub.votes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hall of Fame Leaderboard */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-4 shadow-xl">
        <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
          <Crown className="w-5 h-5 text-amber-400" />
          Ranking Semanal dos Mestres do Ateliê
        </h3>

        <div className="flex flex-col gap-2">
          {[
            { rank: 1, name: 'Stefany Cruz', xp: '4,250 XP', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', badge: '🥇 Campeã do Mês' },
            { rank: 2, name: 'Beatriz "Flora" Lima', xp: '3,890 XP', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', badge: '🥈 Mestre Aquarela' },
            { rank: 3, name: 'Lucas "Kuro" Vance', xp: '3,410 XP', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', badge: '🥉 Mestre Neon' },
          ].map((item) => (
            <div key={item.rank} className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`w-6 h-6 rounded-full font-bold text-xs flex items-center justify-center ${
                  item.rank === 1 ? 'bg-amber-400 text-zinc-950' : 'bg-zinc-800 text-zinc-300'
                }`}>
                  #{item.rank}
                </span>
                <img src={item.avatar} alt="" className="w-8 h-8 rounded-full object-cover ring-1 ring-purple-500/30" />
                <div>
                  <p className="text-xs font-bold text-zinc-100">{item.name}</p>
                  <p className="text-[10px] text-amber-300">{item.badge}</p>
                </div>
              </div>
              <span className="text-xs font-mono font-bold text-purple-300">{item.xp}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
