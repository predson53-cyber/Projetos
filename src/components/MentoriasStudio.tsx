import React, { useState } from 'react';
import { 
  GraduationCap, 
  Sparkles, 
  BookOpen, 
  Upload, 
  CheckCircle2, 
  Award, 
  Lightbulb, 
  ArrowRight, 
  Play, 
  Star,
  Paintbrush
} from 'lucide-react';
import { MentorshipLesson } from '../types';

interface MentoriasStudioProps {
  lessons: MentorshipLesson[];
  onOpenAtelieWithPrompt: (promptText: string) => void;
}

export const MentoriasStudio: React.FC<MentoriasStudioProps> = ({
  lessons,
  onOpenAtelieWithPrompt,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [critiqueResult, setCritiqueResult] = useState<any>(null);

  // Creative Ideas AI Generator State
  const [creativeIdeas, setCreativeIdeas] = useState<string[]>([]);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);

  // Handle image upload for AI critique
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger server-side Gemini AI Art Critique
  const handleRequestCritique = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    setCritiqueResult(null);

    try {
      const response = await fetch('/api/mentorship/critique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage,
          title: 'Estudo para Mentoria',
          level: 'Intermediário',
        }),
      });

      const data = await response.json();
      if (data.success && data.critique) {
        setCritiqueResult(data.critique);
      } else {
        alert('Ocorreu um erro ao conectar com o Mentor IA. Tente novamente.');
      }
    } catch (err) {
      console.error(err);
      alert('Erro na resposta do servidor.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Trigger server-side AI Prompt Idea Generator
  const handleGenerateIdeas = async () => {
    setIsGeneratingIdeas(true);
    try {
      const response = await fetch('/api/prompts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: 'Ilustração Fantástica', style: 'Aquarela Digital' }),
      });
      const data = await response.json();
      if (data.ideas) {
        setCreativeIdeas(data.ideas);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  return (
    <div id="mentorias-studio-root" className="flex flex-col gap-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-zinc-900 border border-purple-500/30 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col gap-3 max-w-xl z-10">
          <div className="flex items-center gap-2">
            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              IA & Mentoria Técnica
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-100 tracking-tight">
            Mentorias Criativas & Crítica Artística Guiada
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Submeta seus estudos de desenho para análise instantânea da IA de Visão Computacional do Ateliê Vivo ou assista masterclasses com diretores de arte experientes.
          </p>
        </div>

        <div className="z-10 bg-zinc-900/80 backdrop-blur-md p-4 rounded-2xl border border-purple-500/40 flex flex-col gap-2 min-w-[240px]">
          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" />
            Inspiração Rápida com IA
          </span>
          <p className="text-[11px] text-zinc-400">Gerar ideias e exercícios para o Ateliê:</p>
          <button
            onClick={handleGenerateIdeas}
            disabled={isGeneratingIdeas}
            className="px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{isGeneratingIdeas ? 'Criando Ideias...' : 'Gerar 3 Exercícios IA'}</span>
          </button>
        </div>
      </div>

      {/* Generated Creative Ideas List if present */}
      {creativeIdeas.length > 0 && (
        <div className="bg-zinc-900 border border-amber-500/40 rounded-2xl p-5 flex flex-col gap-3 shadow-xl">
          <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Exercícios de Desenho Gerados pela IA:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {creativeIdeas.map((idea, idx) => (
              <div key={idx} className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800 flex flex-col justify-between gap-3">
                <p className="text-xs text-zinc-200">{idea}</p>
                <button
                  onClick={() => onOpenAtelieWithPrompt(idea)}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 text-zinc-950 font-bold text-[11px] flex items-center justify-center gap-1 hover:bg-amber-400"
                >
                  <Paintbrush className="w-3 h-3" />
                  <span>Desenhar este Desafio</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Art Critique Studio Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Image Upload Box */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-4 shadow-xl">
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
            <Upload className="w-4 h-4 text-purple-400" />
            Análise e Crítica de Desenho pela IA
          </h3>

          <div className="border-2 border-dashed border-zinc-800 hover:border-purple-500/50 rounded-2xl p-4 flex flex-col items-center justify-center min-h-[220px] bg-zinc-950/60 relative overflow-hidden transition-colors">
            {selectedImage ? (
              <img src={selectedImage} alt="Preview" className="max-h-[200px] object-contain rounded-lg" />
            ) : (
              <div className="flex flex-col items-center text-center gap-2">
                <GraduationCap className="w-10 h-10 text-purple-400" />
                <p className="text-xs font-semibold text-zinc-200">Envie o arquivo do seu estudo de arte</p>
                <p className="text-[11px] text-zinc-500">Formats: PNG, JPG ou estudo do Ateliê Digital</p>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
          </div>

          <button
            onClick={handleRequestCritique}
            disabled={!selectedImage || isAnalyzing}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-amber-500 text-white font-bold text-xs shadow-xl disabled:opacity-50 hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{isAnalyzing ? 'O Mentor IA está analisando sua arte...' : 'Solicitar Mentoria Técnica'}</span>
          </button>
        </div>

        {/* Right Column: Critique Results Display */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col gap-5 shadow-xl">
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Award className="w-4 h-4 text-amber-400" />
            Relatório de Mentoria e Avaliação Técnica
          </h3>

          {!critiqueResult ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-zinc-500 gap-2">
              <Sparkles className="w-8 h-8 text-zinc-700 animate-pulse" />
              <p className="text-xs">Envie um desenho ao lado para receber nota e orientações de iluminação, anatomia e paleta.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              
              {/* Summary Statement */}
              <div className="bg-purple-950/40 border border-purple-500/30 p-4 rounded-2xl text-xs text-purple-200 leading-relaxed">
                <span className="font-bold text-amber-300 block mb-1">Resumo do Mentor IA:</span>
                {critiqueResult.summary}
              </div>

              {/* Technical Ratings Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-center">
                  <span className="text-[10px] text-zinc-400 block uppercase font-bold">Composição</span>
                  <span className="text-xl font-extrabold text-amber-400">{critiqueResult.compositionRating}/10</span>
                </div>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-center">
                  <span className="text-[10px] text-zinc-400 block uppercase font-bold">Luz & Cor</span>
                  <span className="text-xl font-extrabold text-purple-400">{critiqueResult.colorLightRating}/10</span>
                </div>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-center">
                  <span className="text-[10px] text-zinc-400 block uppercase font-bold">Técnica</span>
                  <span className="text-xl font-extrabold text-emerald-400">{critiqueResult.techniqueRating}/10</span>
                </div>
              </div>

              {/* Action Steps & Recommendations */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-zinc-200">Passos Práticos Recomendados:</span>
                {critiqueResult.actionSteps?.map((step: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300 bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              {/* Recommended Brush */}
              {critiqueResult.recommendedBrush && (
                <div className="text-xs text-amber-300 font-semibold bg-amber-950/30 border border-amber-500/30 p-3 rounded-xl">
                  💡 Pincel Sugerido no Ateliê Vivo: {critiqueResult.recommendedBrush}
                </div>
              )}

            </div>
          )}
        </div>

      </div>

      {/* Guided Masterclasses List */}
      <div className="flex flex-col gap-4">
        <h3 className="text-base font-bold text-zinc-100 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-purple-400" />
          Masterclasses & Tutoriais Guiados
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lessons.map((les) => (
            <div key={les.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col p-6 gap-4 shadow-xl">
              <div className="flex items-center gap-3">
                <img src={les.mentorAvatar} alt="" className="w-10 h-10 rounded-full object-cover ring-2 ring-purple-500/40" />
                <div>
                  <h4 className="font-bold text-sm text-zinc-100">{les.title}</h4>
                  <p className="text-xs text-zinc-400">{les.mentorName} • {les.mentorRole}</p>
                </div>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950 p-3 rounded-2xl border border-zinc-800">
                {les.description}
              </p>

              {/* Steps List */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold text-zinc-300">Etapas do Exercício:</span>
                {les.steps.map((st) => (
                  <div key={st.stepNumber} className="bg-zinc-950/80 p-3 rounded-xl border border-zinc-800 flex flex-col gap-1 text-xs">
                    <span className="font-bold text-amber-400">Passo {st.stepNumber}: {st.title}</span>
                    <p className="text-zinc-400">{st.instructions}</p>
                    <button
                      onClick={() => onOpenAtelieWithPrompt(st.practicePrompt)}
                      className="mt-1 text-[11px] font-bold text-purple-300 hover:text-purple-200 flex items-center gap-1 self-start"
                    >
                      <span>Praticar este passo no Ateliê</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
