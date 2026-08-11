import { ArtworkPost, Challenge, MentorshipLesson, ComicStory, MarketplaceItem, CommissionRequest, UserProfile } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'user_stefany',
  name: 'Stefany Cruz',
  handle: '@stefany.art',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  bio: 'Criadora do Ateliê Vivo | Ilustradora digital, apaixonada por aquarela digital, concept art e grafite urbano em AR.',
  level: 14,
  xp: 3850,
  artCoins: 1250,
  hardwareTablet: 'Wacom Intuos Pro M / Caneta Pro Pen 2 (8192 níveis de pressão)',
  pressureCurve: 'soft',
  badges: [
    { id: 'b1', name: 'Mestre do Ateliê', icon: '🎨', description: 'Criou mais de 20 obras na plataforma' },
    { id: 'b2', name: 'Mentor Ativo', icon: '🎓', description: 'Prestou 15 feedbacks guiados na comunidade' },
    { id: 'b3', name: 'Remixador de Elite', icon: '🔄', description: 'Remixou e evoluiu 10 artes de outros membros' },
    { id: 'b4', name: 'Muralista AR', icon: '🏛️', description: 'Projetou um mural virtual no mundo real com AR' },
  ],
  followingCount: 142,
  followersCount: 890,
  artworksCount: 28,
};

export const INITIAL_ARTWORKS: ArtworkPost[] = [
  {
    id: 'art_1',
    title: 'Guardião Neon da Metrópole',
    artistId: 'user_2',
    artistName: 'Lucas "Kuro" Vance',
    artistAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    artistBadge: 'Artista Destaque',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80',
    description: 'Estudo de Iluminação Cyberpunk utilizando pincéis de aerógrafo com dinâmica de pressão de mesa digitalizadora. Textura de lona cibernética.',
    tags: ['Cyberpunk', 'ConceptArt', 'DigitalPainting', 'Neon'],
    category: 'Concept Art',
    likesCount: 142,
    isLiked: false,
    remixCount: 18,
    commentsCount: 24,
    createdAt: 'Há 2 horas',
    critiquePins: [
      {
        id: 'pin_1',
        author: 'Stefany Cruz',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        xPercent: 62,
        yPercent: 35,
        comment: 'A luz de borda (rim light) no ombro esquerdo está espetacular! Talvez suavizar levemente o degradê com o pincel de aquarela.',
        createdAt: 'Há 1 hora',
      },
      {
        id: 'pin_2',
        author: 'Elena Rostova',
        authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
        xPercent: 30,
        yPercent: 70,
        comment: 'Adorei a mistura de reflexos de chuva no asfalto!',
        createdAt: 'Há 30 min',
      }
    ],
  },
  {
    id: 'art_2',
    title: 'Symphony of the Botanical Realm',
    artistId: 'user_3',
    artistName: 'Beatriz "Flora" Lima',
    artistAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    artistBadge: 'Mestre da Aquarela',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&auto=format&fit=crop&q=80',
    description: 'Aquarela digital em camadas sobrepostas com efeito de sangramento de pigmentos acionados pela sensibilidade de caneta.',
    tags: ['Aquarela', 'Botanico', 'Natureza', 'Texturas'],
    category: 'Pintura Digital',
    likesCount: 289,
    isLiked: true,
    remixCount: 34,
    commentsCount: 31,
    createdAt: 'Há 5 horas',
    critiquePins: [],
  },
  {
    id: 'art_3',
    title: 'Fragmentos Urbanos - Mural AR #04',
    artistId: 'user_4',
    artistName: 'Thiago "Graff" Silva',
    artistAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    artistBadge: 'Muralista AR',
    imageUrl: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&auto=format&fit=crop&q=80',
    description: 'Desenho feito no Ateliê Vivo e projetado na parede do centro histórico usando o modo Realidade Aumentada!',
    tags: ['MuralAR', 'Graffiti', 'ArteUrbana', 'StreetArt'],
    category: 'Ilustração',
    likesCount: 412,
    isLiked: false,
    remixCount: 52,
    commentsCount: 48,
    createdAt: 'Ontem',
    critiquePins: [],
  },
  {
    id: 'art_4',
    title: 'Cozinha Mística do Alquimista',
    artistId: 'user_5',
    artistName: 'Aria Takahashi',
    artistAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    artistBadge: 'Pixel Master',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    description: 'Pixel art em perspectiva isométrica criada para o Desafio Semanal com paleta limitada de 16 cores.',
    tags: ['PixelArt', 'Isometrico', 'RetroGame', 'PaletaLimitada'],
    category: 'Pixel Art',
    likesCount: 198,
    isLiked: false,
    remixCount: 12,
    commentsCount: 19,
    createdAt: 'Há 2 dias',
    critiquePins: [],
  }
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 'chal_1',
    title: 'Desafio Semanal #42: Botânica Cyberpunk',
    subtitle: 'Funda a natureza orgânica com elementos cibernéticos e luz neon!',
    description: 'Nesta semana, explore a dualidade entre o natural e o sintético. Crie uma obra no Ateliê Digital utilizando no máximo 5 camadas e aproveite a dinâmica de pressão para traços luminosos e folhagens detalhadas.',
    themePrompt: 'Botânica Cibernética & Iluminação Neon Fluorescente',
    category: 'Concept Art',
    endDate: 'Em 3 dias e 12h',
    participantsCount: 184,
    prizeXp: 800,
    prizeArtCoins: 300,
    badgeReward: '🌱 Cyborg Floral',
    bannerImage: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1000&auto=format&fit=crop&q=80',
    submissions: [
      {
        id: 'sub_1',
        artworkId: 'art_1',
        title: 'Orquídea Sináptica',
        artistName: 'Lucas "Kuro" Vance',
        artistAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
        votes: 89,
        isVoted: false,
      },
      {
        id: 'sub_2',
        artworkId: 'art_2',
        title: 'Musgo Eletrônico',
        artistName: 'Beatriz "Flora" Lima',
        artistAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
        votes: 124,
        isVoted: true,
      }
    ],
  },
  {
    id: 'chal_2',
    title: 'Desafio Rápido: Monstro em 3 Cores',
    subtitle: 'Restrição criativa extrema com paleta de 3 tons!',
    description: 'Desenhe uma criatura lendária utilizando apenas 3 tons de cor e focado na silhueta e nos valores tonais.',
    themePrompt: 'Criaturas do Folclore em 3 tons saturados',
    category: 'Ilustração',
    endDate: 'Em 6 dias',
    participantsCount: 96,
    prizeXp: 450,
    prizeArtCoins: 150,
    badgeReward: '🎨 Mestre do Minimalismo',
    bannerImage: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1000&auto=format&fit=crop&q=80',
    submissions: [],
  }
];

export const INITIAL_LESSONS: MentorshipLesson[] = [
  {
    id: 'les_1',
    title: 'Masterclass: Teoria das Cores e Luz em Pintura Digital',
    mentorName: 'Mestre Carlos Alcantara',
    mentorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    mentorRole: 'Art Director & Master Painter',
    duration: '45 min',
    difficulty: 'Intermediário',
    category: 'Luz e Cor',
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    description: 'Aprenda a aplicar luz refletida (bounce light), luz ambiente e temperatura de cor em personagens e ambientes virtuais.',
    steps: [
      {
        stepNumber: 1,
        title: 'Bloqueio de Valores Basais (Greyscale Blockout)',
        instructions: 'Comece em tons de cinza na primeira camada para ajustar o contraste antes de introduzir matizes saturados.',
        practicePrompt: 'Desenhe uma esfera e aplique luz direta a 45 graus e sombra de oclusão no Ateliê.',
      },
      {
        stepNumber: 2,
        title: 'Modo de Mesclagem de Cor (Color / Multiply Blend Modes)',
        instructions: 'Crie uma nova camada em modo de mesclagem "Multiply" para sombras e "Color" para matizes.',
        practicePrompt: 'Aplique a camada de iluminação sobre sua ilha de cores quentes.',
      },
      {
        stepNumber: 3,
        title: 'Luz de Rebound (Bounce Light)',
        instructions: 'Use o pincel aerógrafo com pouca pressão para adicionar o tom do chão refletido na área de sombra.',
        practicePrompt: 'Adicione um reflexo cyan/turquesa na sombra da esfera.',
      }
    ],
  },
  {
    id: 'les_2',
    title: 'Configuração e Calibração de Mesa Digitalizadora',
    mentorName: 'Stefany Cruz',
    mentorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    mentorRole: 'Fundadora do Ateliê Vivo',
    duration: '20 min',
    difficulty: 'Iniciante',
    category: 'Hardware & Ferramentas',
    thumbnail: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80',
    description: 'Aprenda a ajustar as curvas de resposta de pressão da sua mesa Wacom, Huion ou iPad Apple Pencil para traços mais orgânicos.',
    steps: [
      {
        stepNumber: 1,
        title: 'Ajuste de Pressão e Sensibilidade',
        instructions: 'Defina a curva de pressão em "Soft" se você tem mão leve, ou "Firm" se exerce traços pesados.',
        practicePrompt: 'Abra o Monitor da Mesa Digitalizadora e faça hachuras graduais do fino ao grosso.',
      }
    ],
  }
];

export const INITIAL_COMICS: ComicStory[] = [
  {
    id: 'story_1',
    title: 'As Crônicas da Cidade Neon',
    authorName: 'Stefany & Comunidade',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    synopsis: 'Um jovem ilustrador descobre que seus desenhos no Ateliê Vivo ganham vida nas paredes da cidade em modo AR.',
    genre: 'Sci-Fi / Aventura',
    isOpenForCollab: true,
    likes: 189,
    createdAt: 'Há 1 dia',
    panels: [
      {
        id: 'p1',
        panelNumber: 1,
        imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
        artistName: 'Stefany Cruz',
        caption: 'Capítulo 1: O Primeiro Traço',
        dialogBubbles: [
          { id: 'b1', text: 'Esta mesa digitalizadora tem algo de diferente...', xPercent: 20, yPercent: 25, type: 'speech' },
          { id: 'b2', text: 'O traço está brilhando no papel digital?!', xPercent: 60, yPercent: 75, type: 'thought' }
        ]
      },
      {
        id: 'p2',
        panelNumber: 2,
        imageUrl: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&auto=format&fit=crop&q=80',
        artistName: 'Thiago "Graff" Silva',
        caption: 'Quadro 2: projeção Urbana',
        dialogBubbles: [
          { id: 'b3', text: 'Olhe a parede da travessa! O desenho do dragão está se movendo!', xPercent: 35, yPercent: 30, type: 'speech' }
        ]
      }
    ]
  }
];

export const INITIAL_MARKETPLACE: MarketplaceItem[] = [
  {
    id: 'm_1',
    title: 'Pack 50+ Pincéis de Aquarela & Nanquim Tradicional',
    artistName: 'Beatriz "Flora" Lima',
    artistAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    priceArtCoins: 250,
    priceBrl: 29.90,
    category: 'Pincéis & Texturas',
    imageUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    salesCount: 142,
    description: 'Conjunto de pincéis personalizados com dinamismo de sensibilidade à pressão, textura de papel prensado a frio e dispersão natural.',
  },
  {
    id: 'm_2',
    title: 'Print Digital Limitado - Guardião Cyberpunk (4K)',
    artistName: 'Lucas "Kuro" Vance',
    artistAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    priceArtCoins: 400,
    priceBrl: 45.00,
    category: 'Print Digital',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    salesCount: 88,
    description: 'Arquivo de alta resolução para impressão em canvas de belas artes. Acompanha certificado de autenticidade no Ateliê Vivo.',
  }
];

export const INITIAL_COMMISSIONS: CommissionRequest[] = [
  {
    id: 'comm_1',
    clientName: 'Gabriel Santos',
    clientAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    artistName: 'Stefany Cruz',
    artistAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    title: 'Ilustração de Capa de PodCast "Vozes do Futuro"',
    budgetArtCoins: 800,
    deadline: '20 de Agosto',
    status: 'Em Progresso',
    description: 'Preciso de uma ilustração no estilo aquarela cyberpunk com tons violeta e turquesa para o logo do podcast.',
  }
];
