/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { AtelieCanvas } from './components/AtelieCanvas';
import { GaleriaViva } from './components/GaleriaViva';
import { MentoriasStudio } from './components/MentoriasStudio';
import { DesafiosHub } from './components/DesafiosHub';
import { ArMuralStudio } from './components/ArMuralStudio';
import { JamSessionRoom } from './components/JamSessionRoom';
import { HistoriasVisuais } from './components/HistoriasVisuais';
import { MercadoCriativo } from './components/MercadoCriativo';
import { PerfilInterativo } from './components/PerfilInterativo';
import { TabletMonitorModal } from './components/TabletMonitorModal';

import { 
  TabType, 
  UserProfile, 
  ArtworkPost, 
  CritiquePin, 
  Challenge, 
  MentorshipLesson, 
  ComicStory, 
  MarketplaceItem, 
  CommissionRequest 
} from './types';

import { 
  INITIAL_USER, 
  INITIAL_ARTWORKS, 
  INITIAL_CHALLENGES, 
  INITIAL_LESSONS, 
  INITIAL_COMICS, 
  INITIAL_MARKETPLACE, 
  INITIAL_COMMISSIONS 
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('atelie');

  // App Central Persistent State
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [artworks, setArtworks] = useState<ArtworkPost[]>(INITIAL_ARTWORKS);
  const [challenges, setChallenges] = useState<Challenge[]>(INITIAL_CHALLENGES);
  const [lessons, setLessons] = useState<MentorshipLesson[]>(INITIAL_LESSONS);
  const [comics, setComics] = useState<ComicStory[]>(INITIAL_COMICS);
  const [marketplaceItems, setMarketplaceItems] = useState<MarketplaceItem[]>(INITIAL_MARKETPLACE);
  const [commissions, setCommissions] = useState<CommissionRequest[]>(INITIAL_COMMISSIONS);

  // Remix & AR Pass-through state
  const [remixSourceArtwork, setRemixSourceArtwork] = useState<ArtworkPost | null>(null);
  const [arImageUrl, setArImageUrl] = useState<string | null>(null);

  // Mesa Digitalizadora / Tablet State
  const [tabletDetected, setTabletDetected] = useState(false);
  const [currentPressure, setCurrentPressure] = useState(0);
  const [isTabletModalOpen, setIsTabletModalOpen] = useState(false);

  // Notification Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Publish new Artwork to Living Gallery
  const handlePublishToGallery = (artData: {
    title: string;
    description: string;
    category: any;
    tags: string[];
    imageUrl: string;
  }) => {
    const newArt: ArtworkPost = {
      id: `art_${Date.now()}`,
      title: artData.title,
      artistId: user.id,
      artistName: user.name,
      artistAvatar: user.avatarUrl,
      artistBadge: 'Criadora do Ateliê',
      imageUrl: artData.imageUrl,
      originalArtworkId: remixSourceArtwork?.id,
      originalArtistName: remixSourceArtwork?.artistName,
      description: artData.description,
      tags: artData.tags,
      category: artData.category,
      likesCount: 1,
      isLiked: true,
      remixCount: 0,
      commentsCount: 0,
      createdAt: 'Agora mesmo',
      critiquePins: [],
    };

    setArtworks(prev => [newArt, ...prev]);

    // Award XP and ArtCoins
    setUser(prev => ({
      ...prev,
      xp: prev.xp + 150,
      artCoins: prev.artCoins + 80,
      artworksCount: prev.artworksCount + 1,
    }));

    setRemixSourceArtwork(null);
    showToast('🎉 Obra publicada na Galeria Viva com sucesso! +150 XP e +80 ArtCoins!');
    setActiveTab('galeria');
  };

  // Like / Unlike Artwork
  const handleLikeArtwork = (id: string) => {
    setArtworks(prev => prev.map(art => {
      if (art.id === id) {
        const isLiked = !art.isLiked;
        return {
          ...art,
          isLiked,
          likesCount: isLiked ? art.likesCount + 1 : art.likesCount - 1,
        };
      }
      return art;
    }));
  };

  // Add Critique Pin to Artwork
  const handleAddCritiquePin = (artworkId: string, pin: CritiquePin) => {
    setArtworks(prev => prev.map(art => {
      if (art.id === artworkId) {
        return {
          ...art,
          critiquePins: [...art.critiquePins, pin],
        };
      }
      return art;
    }));
    showToast('📍 Ponto de crítica e mentoria adicionado à obra!');
  };

  // Start Remix / Evolution on Ateliê Canvas
  const handleRemixArtwork = (artwork: ArtworkPost) => {
    setRemixSourceArtwork(artwork);
    setActiveTab('atelie');
    showToast(`🔄 Carregando "${artwork.title}" no Ateliê Digital para evoluir e remixar!`);
  };

  // Open AR Projection
  const handleOpenAR = (imageUrl: string) => {
    setArImageUrl(imageUrl);
    setActiveTab('ar');
  };

  // Open Ateliê with Practice Prompt
  const handleOpenAtelieWithPrompt = (promptText: string) => {
    setActiveTab('atelie');
    showToast(`🎨 Ateliê carregado para o exercício: "${promptText}"`);
  };

  // Vote on Challenge Submission
  const handleVoteSubmission = (challengeId: string, submissionId: string) => {
    setChallenges(prev => prev.map(chal => {
      if (chal.id === challengeId) {
        return {
          ...chal,
          submissions: chal.submissions.map(sub => {
            if (sub.id === submissionId) {
              const isVoted = !sub.isVoted;
              return {
                ...sub,
                isVoted,
                votes: isVoted ? sub.votes + 1 : sub.votes - 1,
              };
            }
            return sub;
          })
        };
      }
      return chal;
    }));
    showToast('👍 Voto computado no Desafio Semanal!');
  };

  // Buy Marketplace Item
  const handleBuyItem = (item: MarketplaceItem) => {
    if (user.artCoins < item.priceArtCoins) {
      alert(`Saldo insuficiente! Você tem ${user.artCoins} AC e o item custa ${item.priceArtCoins} AC.`);
      return;
    }
    setUser(prev => ({
      ...prev,
      artCoins: prev.artCoins - item.priceArtCoins,
    }));
    showToast(`🛍️ Adquirido com sucesso: "${item.title}"! Item adicionado ao seu Ateliê.`);
  };

  // Create Commission
  const handleCreateCommission = (commData: Omit<CommissionRequest, 'id'>) => {
    const newComm: CommissionRequest = {
      ...commData,
      id: `comm_${Date.now()}`,
    };
    setCommissions(prev => [newComm, ...prev]);
    showToast('💼 Pedido de comissão registrado com sucesso na Mesa de Comissões!');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenTabletModal={() => setIsTabletModalOpen(true)}
        tabletDetected={tabletDetected}
        currentPressure={currentPressure}
      />

      {/* Main Tab Content Display */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {activeTab === 'atelie' && (
          <AtelieCanvas
            onPublishToGallery={handlePublishToGallery}
            onRequestAiMentorship={() => setActiveTab('mentorias')}
            onOpenAR={handleOpenAR}
            remixSourceArtwork={remixSourceArtwork}
            onClearRemixSource={() => setRemixSourceArtwork(null)}
            onUpdateTabletPressure={(p, det) => {
              setCurrentPressure(p);
              if (det && !tabletDetected) setTabletDetected(true);
            }}
          />
        )}

        {activeTab === 'galeria' && (
          <GaleriaViva
            artworks={artworks}
            onLikeArtwork={handleLikeArtwork}
            onAddCritiquePin={handleAddCritiquePin}
            onRemixArtwork={handleRemixArtwork}
            onOpenAR={handleOpenAR}
          />
        )}

        {activeTab === 'mentorias' && (
          <MentoriasStudio
            lessons={lessons}
            onOpenAtelieWithPrompt={handleOpenAtelieWithPrompt}
          />
        )}

        {activeTab === 'desafios' && (
          <DesafiosHub
            challenges={challenges}
            onVoteSubmission={handleVoteSubmission}
            onOpenAtelieWithPrompt={handleOpenAtelieWithPrompt}
          />
        )}

        {activeTab === 'ar' && (
          <ArMuralStudio
            initialImageUrl={arImageUrl}
            artworks={artworks}
          />
        )}

        {activeTab === 'jam' && (
          <JamSessionRoom />
        )}

        {activeTab === 'historias' && (
          <HistoriasVisuais
            comics={comics}
            onOpenAtelieWithPrompt={handleOpenAtelieWithPrompt}
          />
        )}

        {activeTab === 'mercado' && (
          <MercadoCriativo
            items={marketplaceItems}
            commissions={commissions}
            userArtCoins={user.artCoins}
            onBuyItem={handleBuyItem}
            onCreateCommission={handleCreateCommission}
          />
        )}

        {activeTab === 'perfil' && (
          <PerfilInterativo
            user={user}
            artworks={artworks}
            onOpenTabletModal={() => setIsTabletModalOpen(true)}
            onOpenAtelie={() => setActiveTab('atelie')}
          />
        )}

      </main>

      {/* Tablet / Pen Hardware Calibration Modal */}
      <TabletMonitorModal
        isOpen={isTabletModalOpen}
        onClose={() => setIsTabletModalOpen(false)}
        pressureCurve={user.pressureCurve}
        onChangePressureCurve={(curve) => setUser(prev => ({ ...prev, pressureCurve: curve }))}
        hardwareTabletName={user.hardwareTablet}
      />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-purple-900/90 border border-purple-400 text-white px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-md text-xs font-semibold animate-bounce">
          {toastMessage}
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 bg-zinc-950 py-6 text-center text-xs text-zinc-500">
        <p>© 2026 Ateliê Vivo • Comunidade Interativa para Artistas Visuais • Criado por Stefany Cruz</p>
      </footer>

    </div>
  );
}
