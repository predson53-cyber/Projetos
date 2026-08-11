import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Coins, 
  Star, 
  Briefcase, 
  Plus, 
  CheckCircle, 
  Clock, 
  Sparkles, 
  Download, 
  UserCheck 
} from 'lucide-react';
import { MarketplaceItem, CommissionRequest } from '../types';

interface MercadoCriativoProps {
  items: MarketplaceItem[];
  commissions: CommissionRequest[];
  userArtCoins: number;
  onBuyItem: (item: MarketplaceItem) => void;
  onCreateCommission: (comm: Omit<CommissionRequest, 'id'>) => void;
}

export const MercadoCriativo: React.FC<MercadoCriativoProps> = ({
  items,
  commissions,
  userArtCoins,
  onBuyItem,
  onCreateCommission,
}) => {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'commissions'>('marketplace');
  const [showCommissionModal, setShowCommissionModal] = useState(false);

  // New Commission Form State
  const [commTitle, setCommTitle] = useState('');
  const [commArtist, setCommArtist] = useState('Stefany Cruz');
  const [commBudget, setCommBudget] = useState(500);
  const [commDesc, setCommDesc] = useState('');
  const [commDeadline, setCommDeadline] = useState('25 de Agosto');

  const handleConfirmCommission = () => {
    if (!commTitle.trim()) return;
    onCreateCommission({
      clientName: 'Membro do Ateliê',
      clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      artistName: commArtist,
      artistAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      title: commTitle,
      budgetArtCoins: commBudget,
      deadline: commDeadline,
      status: 'Pendente',
      description: commDesc,
    });
    setShowCommissionModal(false);
    setCommTitle('');
    setCommDesc('');
  };

  return (
    <div id="mercado-criativo-root" className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-purple-950 to-zinc-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit mb-2">
            <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
            Economia do Ateliê
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-100">
            Mercado Criativo & Mesa de Comissões
          </h2>
          <p className="text-xs text-zinc-300 mt-1">
            Compre pincéis exclusivos, troque serviços de arte digital e contrate ou ofereça comissões.
          </p>
        </div>

        {/* ArtCoins Balance Display */}
        <div className="bg-zinc-950 border border-amber-500/40 p-4 rounded-2xl flex items-center gap-3">
          <Coins className="w-8 h-8 text-amber-400 animate-pulse" />
          <div>
            <p className="text-[10px] text-zinc-400 font-bold uppercase">Seu Saldo:</p>
            <p className="text-xl font-extrabold text-amber-300">{userArtCoins} ArtCoins</p>
          </div>
        </div>
      </div>

      {/* Toggle View: Marketplace vs Commissions */}
      <div className="flex items-center gap-3 border-b border-zinc-800 pb-3">
        <button
          onClick={() => setActiveTab('marketplace')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'marketplace'
              ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20'
              : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Ativos & Pincéis</span>
        </button>

        <button
          onClick={() => setActiveTab('commissions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'commissions'
              ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20'
              : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Mesa de Comissões ({commissions.length})</span>
        </button>
      </div>

      {/* View 1: Marketplace Items */}
      {activeTab === 'marketplace' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col p-5 gap-4 shadow-xl">
              <div className="aspect-video rounded-2xl overflow-hidden bg-zinc-950">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded-md border border-amber-500/30">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-amber-400 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                <h4 className="font-bold text-sm text-zinc-100">{item.title}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">{item.description}</p>
                <p className="text-[11px] text-zinc-400">Por {item.artistName}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <div className="flex items-center gap-1 text-sm font-extrabold text-amber-300">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>{item.priceArtCoins} AC</span>
                </div>

                <button
                  onClick={() => onBuyItem(item)}
                  className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs shadow-lg hover:bg-amber-400 transition-all flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Adquirir</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View 2: Commissions Desk */}
      {activeTab === 'commissions' && (
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-zinc-200">Pedidos de Comissão Ativos</h3>
            <button
              onClick={() => setShowCommissionModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Solicitar Nova Comissão</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commissions.map((comm) => (
              <div key={comm.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col gap-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={comm.clientAvatar} alt="" className="w-9 h-9 rounded-full object-cover ring-2 ring-purple-500/40" />
                    <div>
                      <h4 className="font-bold text-sm text-zinc-100">{comm.title}</h4>
                      <p className="text-xs text-zinc-400">Cliente: {comm.clientName} → Artista: {comm.artistName}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border ${
                    comm.status === 'Em Progresso'
                      ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                      : comm.status === 'Concluído'
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                      : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                  }`}>
                    {comm.status}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  {comm.description}
                </p>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-800">
                  <span className="font-bold text-amber-300 flex items-center gap-1">
                    <Coins className="w-4 h-4" />
                    {comm.budgetArtCoins} ArtCoins
                  </span>
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Prazo: {comm.deadline}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Create Commission Request */}
      {showCommissionModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-lg w-full p-6 flex flex-col gap-4 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-amber-400" />
              Solicitar Pedido de Comissão
            </h3>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs text-zinc-400 mb-1 block">Título do Projeto</label>
                <input
                  type="text"
                  placeholder="Ex: Ilustração de Capa para Livro de Fantasia"
                  value={commTitle}
                  onChange={(e) => setCommTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-400 mb-1 block">Orçamento (ArtCoins)</label>
                <input
                  type="number"
                  value={commBudget}
                  onChange={(e) => setCommBudget(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-400 mb-1 block">Descrição do Pedido / Briefing</label>
                <textarea
                  rows={3}
                  placeholder="Descreva a cena, paleta de cores, estilo desejado e formato..."
                  value={commDesc}
                  onChange={(e) => setCommDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowCommissionModal(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-xs text-zinc-300"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmCommission}
                className="px-5 py-2 rounded-xl bg-amber-500 text-zinc-950 font-bold text-xs hover:bg-amber-400"
              >
                Criar Pedido de Comissão
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
