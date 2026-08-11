import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Send, 
  Sparkles, 
  Volume2, 
  Paintbrush, 
  Smile, 
  Circle, 
  MessageSquare, 
  Flame, 
  Radio 
} from 'lucide-react';
import { JamArtist, JamChatMessage } from '../types';

export const JamSessionRoom: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Active Artists in the Jam Room
  const [artists, setArtists] = useState<JamArtist[]>([
    { id: '1', name: 'Stefany Cruz', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', color: '#00f0ff', x: 250, y: 180, isDrawing: true, currentBrush: 'Aquarela' },
    { id: '2', name: 'Lucas "Kuro"', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', color: '#ff007f', x: 520, y: 310, isDrawing: true, currentBrush: 'Nanquim' },
    { id: '3', name: 'Beatriz Lima', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', color: '#52b788', x: 410, y: 220, isDrawing: false, currentBrush: 'Grafite' },
  ]);

  // Live Chat Messages
  const [chatMessages, setChatMessages] = useState<JamChatMessage[]>([
    { id: 'c1', sender: 'Lucas "Kuro"', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', text: 'Adicionando luz de fundo nas nuvens em magenta!', time: '16:21' },
    { id: 'c2', sender: 'Beatriz Lima', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', text: 'Vou detalhar as raízes da ilha flutuante com verde botânico.', time: '16:22' },
  ]);
  const [newMsgText, setNewMsgText] = useState('');

  // Simulated Live Co-Drawing Stroke Stream on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw initial base background
    ctx.fillStyle = '#10101a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Initial artistic strokes
    ctx.strokeStyle = '#2a2a40';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(400, 250, 140, 0, Math.PI * 2);
    ctx.stroke();

    // Loop simulating active artists drawing together
    const interval = setInterval(() => {
      setArtists(prev => prev.map(art => {
        const dx = (Math.random() - 0.5) * 30;
        const dy = (Math.random() - 0.5) * 30;
        const newX = Math.max(50, Math.min(750, art.x + dx));
        const newY = Math.max(50, Math.min(450, art.y + dy));

        // Draw live stroke segment
        ctx.save();
        ctx.strokeStyle = art.color;
        ctx.globalAlpha = 0.6;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(art.x, art.y);
        ctx.lineTo(newX, newY);
        ctx.stroke();
        ctx.restore();

        return { ...art, x: newX, y: newY };
      }));
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (!newMsgText.trim()) return;
    const msg: JamChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'Stefany Cruz',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      text: newMsgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages(prev => [...prev, msg]);
    setNewMsgText('');
  };

  const sendReaction = (reaction: string) => {
    const msg: JamChatMessage = {
      id: `reaction_${Date.now()}`,
      sender: 'Stefany Cruz',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      text: `Reagiu à Jam: ${reaction}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setChatMessages(prev => [...prev, msg]);
  };

  return (
    <div id="jam-session-root" className="flex flex-col gap-6">
      
      {/* Jam Room Live Banner */}
      <div className="bg-gradient-to-r from-rose-950 via-purple-950 to-zinc-900 border border-rose-500/40 rounded-3xl p-6 shadow-2xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
              <Radio className="w-3.5 h-3.5 text-rose-400" />
              Sessão Coletiva Ao Vivo
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-100">
            Jam Session #12: Ilha Mística Flutuante
          </h2>
          <p className="text-xs text-zinc-300 mt-0.5">
            Desenho em tempo real simultâneo. Veja os cursores dos outros artistas trabalhando na mesma tela!
          </p>
        </div>

        {/* Active Artists Avatars Row */}
        <div className="flex items-center gap-2 bg-zinc-950/80 p-2.5 rounded-2xl border border-zinc-800">
          <span className="text-xs text-zinc-400 font-semibold pr-2">Artistas na Tela:</span>
          <div className="flex -space-x-2">
            {artists.map((a) => (
              <img
                key={a.id}
                src={a.avatar}
                alt={a.name}
                title={`${a.name} (Pincel: ${a.currentBrush})`}
                className="w-8 h-8 rounded-full object-cover ring-2 border-2 border-zinc-950"
                style={{ borderColor: a.color }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Collaborative Canvas Stage */}
        <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800 rounded-3xl p-4 flex flex-col items-center justify-center relative shadow-2xl overflow-hidden min-h-[460px]">
          
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            className="w-full h-auto rounded-2xl border border-zinc-800/80 shadow-2xl cursor-crosshair"
          />

          {/* Render Active Artists Real-Time Cursor Markers */}
          {artists.map((a) => (
            <div
              key={a.id}
              className="absolute pointer-events-none transition-all duration-300 z-20 flex items-center gap-1.5"
              style={{ left: `${(a.x / 800) * 85}%`, top: `${(a.y / 500) * 80}%` }}
            >
              <div 
                className="w-4 h-4 rounded-full border-2 border-white shadow-lg animate-ping"
                style={{ backgroundColor: a.color }}
              />
              <span 
                className="text-[10px] font-bold px-2 py-0.5 rounded-md text-white shadow-md shadow-black/80"
                style={{ backgroundColor: a.color }}
              >
                {a.name}
              </span>
            </div>
          ))}

        </div>

        {/* Right Sidebar: Live Chat & Reactions */}
        <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-xl h-[520px]">
          
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <span className="text-xs font-bold text-zinc-100 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-rose-400" />
              Bate-Papo da Jam Session
            </span>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/30">
              3 Online
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1 scrollbar-none">
            {chatMessages.map((msg) => (
              <div key={msg.id} className="flex items-start gap-2.5 text-xs bg-zinc-950 p-2.5 rounded-xl border border-zinc-800/80">
                <img src={msg.avatar} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                <div className="flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-purple-300 text-[11px]">{msg.sender}</span>
                    <span className="text-[9px] text-zinc-500">{msg.time}</span>
                  </div>
                  <p className="text-zinc-300 mt-0.5">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Reactions Bar */}
          <div className="flex items-center justify-around bg-zinc-950 p-2 rounded-xl border border-zinc-800">
            {['👏 Bravo!', '🔥 Incrível!', '🎨 Lindo traço!', '💡 Ótima luz!'].map((react, i) => (
              <button
                key={i}
                onClick={() => sendReaction(react)}
                className="text-xs hover:scale-110 transition-transform p-1 font-semibold text-amber-300"
              >
                {react.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Digite uma ideia para o desenho coletivo..."
              value={newMsgText}
              onChange={(e) => setNewMsgText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-rose-500"
            />
            <button
              onClick={handleSendMessage}
              className="p-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
