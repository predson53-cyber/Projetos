import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '50mb' }));

// Server-side Gemini AI initialization
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY environment variable is not defined.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// API Endpoint: Creative Mentorship Critique from AI
app.post('/api/mentorship/critique', async (req, res) => {
  try {
    const { imageBase64, title, promptText, level } = req.body;

    const ai = getAiClient();
    const systemInstruction = `Você é um Mentor Sênior de Artes Visuais e Diretor de Arte do 'Ateliê Vivo'.
Sua missão é dar um feedback artístico detalhado, encorajador e altamente instrutivo para desenhistas e pintores digitais.
Forneça a resposta em formato JSON com a seguinte estrutura estrita:
{
  "summary": "Resumo geral da impressão visual e pontos fortes",
  "compositionRating": 8, // 1 a 10
  "compositionFeedback": "Análise da regra dos terços, silhueta e pontos de foco",
  "colorLightRating": 9, // 1 a 10
  "colorLightFeedback": "Análise de harmonia de cores, temperatura e iluminação",
  "techniqueRating": 8, // 1 a 10
  "techniqueFeedback": "Análise do uso de pincéis, dinâmicas de pressão e texturas",
  "actionSteps": [
    "Dica prática 1 para testar no Ateliê",
    "Dica prática 2",
    "Dica prática 3"
  ],
  "recommendedBrush": "Sugerir um tipo de pincel (Aquarela, Aerógrafo, Nanquim, etc)"
}`;

    let contents: any;

    if (imageBase64) {
      // Remove data URL prefix if present
      const base64Data = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
      const mimeType = imageBase64.match(/^data:(image\/\w+);base64,/)?.[1] || 'image/png';

      contents = {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: `Analise esta obra de arte criada no Ateliê Vivo. Título: "${title || 'Sem título'}". Nível do artista: ${level || 'Intermediário'}. Detalhes adicionais: ${promptText || 'Aprecie os detalhes da iluminação e linhas'}.`,
          },
        ],
      };
    } else {
      contents = `O artista está criando uma arte com o tema: "${promptText || title}". Nível: ${level || 'Intermediário'}. Dê orientações preventivas de composição, cores e iluminação.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: contents,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const critiqueText = response.text || '{}';
    let critiqueJson;
    try {
      critiqueJson = JSON.parse(critiqueText);
    } catch {
      critiqueJson = {
        summary: critiqueText,
        compositionRating: 8,
        compositionFeedback: 'Boa estrutura visual e equilíbrio de pesos.',
        colorLightRating: 8,
        colorLightFeedback: 'Bom contraste entre áreas de luz e sombra.',
        techniqueRating: 8,
        techniqueFeedback: 'Traços seguros e limpos.',
        actionSteps: ['Experimente adicionar mais contraste no ponto focal.'],
        recommendedBrush: 'Pincel Aerógrafo Suave',
      };
    }

    res.json({ success: true, critique: critiqueJson });
  } catch (error: any) {
    console.error('Error generating AI art critique:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Falha ao gerar mentoria de arte pela IA',
    });
  }
});

// API Endpoint: AI Prompt & Idea Generator for Artists
app.post('/api/prompts/generate', async (req, res) => {
  try {
    const { category, style } = req.body;
    const ai = getAiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Gere 3 ideias criativas e inspiradoras de desenho para o aplicativo Ateliê Vivo na categoria "${category || 'Livre'}" com estilo "${style || 'Livre'}".
Retorne em JSON como um array de strings. Exemplo: ["Ideia 1", "Ideia 2", "Ideia 3"]`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    let ideas = [];
    try {
      ideas = JSON.parse(response.text || '[]');
    } catch {
      ideas = [
        'Um guardião mítico de floresta urbana feito em aquarela neon com folhas luminosas.',
        'Retrato com efeito de tinta nanquim com gradiente de pressão e contraste de luz alto.',
        'Mural urbano flutuante com robôs e plantas interconectadas em realidade aumentada.',
      ];
    }

    res.json({ success: true, ideas });
  } catch (err: any) {
    res.json({
      success: true,
      ideas: [
        'Um templo antigo flutuando em um céu de aquarela lilás.',
        'Retrato cibernético com iluminação neon magenta e turquesa.',
        'Criatura fantástica da mitologia brasileira recriada em estampa de arte urbana.',
      ],
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', appName: 'Ateliê Vivo API' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ateliê Vivo Server running on http://localhost:${PORT}`);
  });
}

startServer();
