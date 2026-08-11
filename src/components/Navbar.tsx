import React from 'react';
import { 
  Palette, 
  Image as ImageIcon, 
  GraduationCap, 
  Trophy, 
  Camera, 
  Users, 
  BookOpen, 
  ShoppingBag, 
  User, 
  Coins, 
  Tablet, 
  Sparkles 
} from 'lucide-react';
import { TabType, UserProfile } from '../types';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  user: UserProfile;
  onOpenTabletModal: () => void;
  tabletDetected: boolean;
  currentPressure: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  user,
  onOpenTabletModal,
  tabletDetected,
  currentPressure,
}) => {
  const navItems: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'atelie', label: 'Ateliê Digital', icon: <Palette className="w-4 h-4" /> },
    { id: 'galeria', label: 'Galeria Viva', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'mentorias', label: 'Mentorias IA', icon: <GraduationCap className="w-4 h-4" />, badge: 'IA' },
    { id: 'desafios', label: 'Desafios', icon: <Trophy className="w-4 h-4" />, badge: 'Semanal' },
    { id: 'ar', label: 'Mural AR', icon: <Camera className="w-4 h-4" /> },
    { id: 'jam', label: 'Jam Session', icon: <Users className="w-4 h-4" />, badge: 'Ao Vivo' },
    { id: 'historias', label: 'Histórias', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'mercado', label: 'Mercado', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'perfil', label: 'Perfil', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/80 text-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('atelie')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-amber-500 p-0.5 shadow-lg shadow-purple-500/20">
              <div className="w-full h-full bg-zinc-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-zinc-100 via-purple-200 to-amber-300 bg-clip-text text-transparent">
                  Ateliê Vivo
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Comunidade
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 hidden sm:block">Por Stefany Cruz & Artistas</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap relative ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600/30 to-indigo-600/30 text-purple-200 border border-purple-500/40 shadow-sm shadow-purple-500/10'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                  }`}
                >
                  <span className={isActive ? 'text-amber-400' : 'text-zinc-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider ${
                      item.badge === 'Ao Vivo' 
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse' 
                        : item.badge === 'IA'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Status, Tablet Monitor & ArtCoins */}
          <div className="flex items-center gap-3">
            
            {/* Tablet Status Indicator */}
            <button
              id="tablet-status-btn"
              onClick={onOpenTabletModal}
              title="Status da Mesa Digitalizadora / Caneta"
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                tabletDetected
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300 shadow-sm shadow-emerald-500/10'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
              }`}
            >
              <Tablet className={`w-3.5 h-3.5 ${tabletDetected ? 'text-emerald-400 animate-pulse' : 'text-zinc-500'}`} />
              <div className="hidden sm:flex flex-col items-start leading-none text-[10px]">
                <span className="font-semibold">{tabletDetected ? 'Mesa Conectada' : 'Caneta / Touch'}</span>
                <span className="text-[9px] text-zinc-500">
                  {tabletDetected ? `Pressão: ${Math.round(currentPressure * 100)}%` : 'Testar Pressão'}
                </span>
              </div>
            </button>

            {/* ArtCoins Balance */}
            <div 
              id="artcoins-badge"
              onClick={() => setActiveTab('mercado')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs font-semibold cursor-pointer hover:bg-amber-900/30 transition-colors"
            >
              <Coins className="w-3.5 h-3.5 text-amber-400" />
              <span>{user.artCoins}</span>
              <span className="text-[10px] text-amber-400/70 hidden lg:inline">AC</span>
            </div>

            {/* Profile Level Avatar */}
            <button
              id="profile-avatar-btn"
              onClick={() => setActiveTab('perfil')}
              className="flex items-center gap-2 p-1 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 transition-all text-left"
            >
              <div className="relative">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-lg object-cover ring-1 ring-purple-500/40"
                />
                <span className="absolute -bottom-1 -right-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-[9px] font-black px-1 rounded-full text-white shadow-sm">
                  {user.level}
                </span>
              </div>
              <div className="hidden lg:block pr-2">
                <p className="text-xs font-medium leading-none text-zinc-200">{user.name}</p>
                <p className="text-[10px] text-zinc-400 leading-none mt-0.5">{user.handle}</p>
              </div>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Navigation Scrollbar */}
      <div className="md:hidden flex items-center gap-1 overflow-x-auto px-4 py-2 bg-zinc-900/90 border-t border-zinc-800/60 scrollbar-none">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 bg-zinc-800/50'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
