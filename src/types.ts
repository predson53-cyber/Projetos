export type TabType = 
  | 'atelie' 
  | 'galeria' 
  | 'mentorias' 
  | 'desafios' 
  | 'ar' 
  | 'jam' 
  | 'historias' 
  | 'mercado' 
  | 'perfil';

export type BrushTool = 
  | 'pen' 
  | 'pencil' 
  | 'watercolor' 
  | 'spray' 
  | 'calligraphy' 
  | 'eraser' 
  | 'line' 
  | 'rectangle' 
  | 'circle' 
  | 'fill';

export interface CanvasLayer {
  id: string;
  name: string;
  visible: boolean;
  opacity: number; // 0 to 1
  blendMode: GlobalCompositeOperation;
  canvasData?: string; // base64 data URL
}

export interface DrawingPoint {
  x: number;
  y: number;
  pressure: number;
}

export interface ArtworkPost {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  artistAvatar: string;
  artistBadge?: string;
  imageUrl: string;
  originalArtworkId?: string; // If remixed
  originalArtistName?: string;
  description: string;
  tags: string[];
  category: 'Pintura Digital' | 'Pixel Art' | 'Ilustração' | 'Concept Art' | 'Quadrinhos' | '3D & VFX';
  likesCount: number;
  isLiked?: boolean;
  remixCount: number;
  commentsCount: number;
  createdAt: string;
  critiquePins: CritiquePin[];
}

export interface CritiquePin {
  id: string;
  author: string;
  authorAvatar: string;
  xPercent: number; // 0 to 100
  yPercent: number; // 0 to 100
  comment: string;
  createdAt: string;
}

export interface Challenge {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  themePrompt: string;
  category: string;
  endDate: string;
  participantsCount: number;
  prizeXp: number;
  prizeArtCoins: number;
  badgeReward: string;
  bannerImage: string;
  submissions: ChallengeSubmission[];
}

export interface ChallengeSubmission {
  id: string;
  artworkId: string;
  title: string;
  artistName: string;
  artistAvatar: string;
  imageUrl: string;
  votes: number;
  isVoted?: boolean;
}

export interface MentorshipLesson {
  id: string;
  title: string;
  mentorName: string;
  mentorAvatar: string;
  mentorRole: string;
  duration: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  category: string;
  thumbnail: string;
  description: string;
  steps: {
    stepNumber: number;
    title: string;
    instructions: string;
    imageExample?: string;
    practicePrompt: string;
  }[];
}

export interface ComicStory {
  id: string;
  title: string;
  authorName: string;
  authorAvatar: string;
  synopsis: string;
  genre: string;
  panels: ComicPanel[];
  isOpenForCollab: boolean;
  likes: number;
  createdAt: string;
}

export interface ComicPanel {
  id: string;
  panelNumber: number;
  imageUrl: string;
  artistName: string;
  dialogBubbles: {
    id: string;
    text: string;
    xPercent: number;
    yPercent: number;
    type: 'speech' | 'thought' | 'action';
  }[];
  caption?: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  artistName: string;
  artistAvatar: string;
  priceArtCoins: number;
  priceBrl?: number;
  category: 'Print Digital' | 'Pincéis & Texturas' | 'Modelo 3D' | 'Arquivo de Projeto (PSD/ATV)';
  imageUrl: string;
  rating: number;
  salesCount: number;
  description: string;
}

export interface CommissionRequest {
  id: string;
  clientName: string;
  clientAvatar: string;
  artistName: string;
  artistAvatar: string;
  title: string;
  budgetArtCoins: number;
  deadline: string;
  status: 'Pendente' | 'Em Progresso' | 'Concluído' | 'Recusado';
  description: string;
  referenceImage?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  bio: string;
  level: number;
  xp: number;
  artCoins: number;
  hardwareTablet: string;
  pressureCurve: 'linear' | 'soft' | 'firm';
  badges: {
    id: string;
    name: string;
    icon: string;
    description: string;
  }[];
  followingCount: number;
  followersCount: number;
  artworksCount: number;
}

export interface JamArtist {
  id: string;
  name: string;
  avatar: string;
  color: string;
  x: number;
  y: number;
  isDrawing: boolean;
  currentBrush: string;
}

export interface JamChatMessage {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  time: string;
}
