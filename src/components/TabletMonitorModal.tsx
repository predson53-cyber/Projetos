import React, { useRef, useState, useEffect } from 'react';
import { Tablet, X, Check, Sliders, RefreshCw, Zap } from 'lucide-react';

interface TabletMonitorModalProps {
  isOpen: boolean;
  onClose: () => void;
  pressureCurve: 'linear' | 'soft' | 'firm';
  onChangePressureCurve: (curve: 'linear' | 'soft' | 'firm') => void;
  hardwareTabletName: string;
}

export const TabletMonitorModal: React.FC<TabletMonitorModalProps> = ({
  isOpen,
  onClose,
  pressureCurve,
  onChangePressureCurve,
  hardwareTabletName,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [livePressure, setLivePressure] = useState(0);
  const [pointerType, setPointerType] = useState('Nenhum Toque');
  const [strokeCount, setStrokeCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0a0a12';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, [isOpen]);

  if (!isOpen) return null;

  const clearTestCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0a0a12';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        setStrokeCount(0);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.buttons === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);

    let rawPressure = e.pressure > 0 ? e.pressure : 0.5;

    // Apply pressure curve transformation
    let adjustedPressure = rawPressure;
    if (pressureCurve === 'soft') {
      adjustedPressure = Math.sqrt(rawPressure); // easier to reach max opacity/width
    } else if (pressureCurve === 'firm') {
      adjustedPressure = Math.pow(rawPressure, 2); // requires stronger hand pressure
    }

    setLivePressure(adjustedPressure);
    setPointerType(e.pointerType === 'pen' ? 'Caneta Digitalizadora (Stylus)' : 'Mouse / Touch');

    // Draw test stroke
    ctx.save();
    ctx.fillStyle = '#00f0ff';
    ctx.globalAlpha = 0.3 + adjustedPressure * 0.7;
    ctx.beginPath();
    ctx.arc(x, y, Math.max(1, 20 * adjustedPressure), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    setStrokeCount(prev => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-emerald-500/40 rounded-3xl max-w-xl w-full p-6 flex flex-col gap-5 shadow-2xl relative">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-300 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-950 border border-emerald-500/40 text-emerald-400">
            <Tablet className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-zinc-100">
              Calibração de Mesa Digitalizadora & Caneta
            </h3>
            <p className="text-xs text-zinc-400">{hardwareTabletName}</p>
          </div>
        </div>

        {/* Real-Time Pressure Bar */}
        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl flex flex-col gap-2">
          <div className="flex justify-between text-xs font-bold text-zinc-200">
            <span>Pressão do Traço Detectada:</span>
            <span className="text-emerald-400 font-mono">{Math.round(livePressure * 100)}%</span>
          </div>
          <div className="w-full bg-zinc-900 h-3 rounded-full overflow-hidden border border-zinc-800">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-75"
              style={{ width: `${livePressure * 100}%` }}
            />
          </div>
          <span className="text-[10px] text-zinc-500">Dispositivo detectado: {pointerType}</span>
        </div>

        {/* Pressure Curve Selection */}
        <div className="flex flex-col gap-2">
          <label className="text-xs text-zinc-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-amber-400" />
            Curva de Resposta da Caneta
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'soft', label: 'Mão Leve (Soft)', desc: 'Mais sensível com pouca força' },
              { id: 'linear', label: 'Linear', desc: 'Resposta proporcional padrão' },
              { id: 'firm', label: 'Mão Pesada (Firm)', desc: 'Requer traço firme para opacidade total' },
            ].map(c => (
              <button
                key={c.id}
                onClick={() => onChangePressureCurve(c.id as any)}
                className={`p-3 rounded-xl border text-left flex flex-col gap-1 transition-all ${
                  pressureCurve === c.id
                    ? 'bg-purple-950/60 border-purple-500 text-purple-200 shadow-md'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="text-xs font-bold">{c.label}</span>
                <span className="text-[9px] text-zinc-500 leading-tight">{c.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Test Pad Canvas */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-xs text-zinc-400">
            <span>Área de Teste de Hachura e Dinâmica</span>
            <button onClick={clearTestCanvas} className="flex items-center gap-1 text-[11px] text-purple-300 hover:text-purple-200">
              <RefreshCw className="w-3 h-3" />
              Limpar Tela de Teste
            </button>
          </div>
          <canvas
            ref={canvasRef}
            width={500}
            height={180}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerMove}
            className="w-full h-44 rounded-2xl border border-zinc-800 bg-zinc-950 cursor-crosshair touch-none"
          />
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-xs hover:bg-emerald-400"
          >
            Salvar Calibração
          </button>
        </div>

      </div>
    </div>
  );
};
