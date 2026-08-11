import React, { useRef, useState, useEffect } from 'react';
import { 
  Camera, 
  RotateCw, 
  Maximize, 
  Layers, 
  Download, 
  Sparkles, 
  VideoOff, 
  Sliders, 
  Check, 
  AlertCircle 
} from 'lucide-react';
import { ArtworkPost } from '../types';

interface ArMuralStudioProps {
  initialImageUrl?: string | null;
  artworks: ArtworkPost[];
}

export const ArMuralStudio: React.FC<ArMuralStudioProps> = ({
  initialImageUrl,
  artworks,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>(
    initialImageUrl || artworks[0]?.imageUrl || 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&auto=format&fit=crop&q=80'
  );

  // AR Projection Transform State
  const [opacity, setOpacity] = useState(0.85);
  const [scale, setScale] = useState(1.0);
  const [rotation, setRotation] = useState(0);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [blendMode, setBlendMode] = useState<GlobalCompositeOperation>('source-over');

  // Start Camera Feed
  useEffect(() => {
    let stream: MediaStream | null = null;
    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setHasCameraPermission(true);
        }
      } catch (err) {
        console.warn('Camera access error:', err);
        setHasCameraPermission(false);
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Capture Snapshot of Video + Projected AR Artwork
  const handleCaptureSnapshot = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 1280;
    const height = 720;
    canvas.width = width;
    canvas.height = height;

    // Draw video background frame if camera active
    if (video && hasCameraPermission) {
      ctx.drawImage(video, 0, 0, width, height);
    } else {
      ctx.fillStyle = '#181824';
      ctx.fillRect(0, 0, width, height);
    }

    // Draw Projected AR Image onto canvas
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = selectedImage;
    img.onload = () => {
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(scale, scale);
      ctx.globalAlpha = opacity;
      ctx.globalCompositeOperation = blendMode;

      const drawW = 500;
      const drawH = 350;
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();

      // Download captured snapshot
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `mural-ar-atelie-${Date.now()}.png`;
      link.href = url;
      link.click();
    };
  };

  return (
    <div id="ar-mural-root" className="flex flex-col gap-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-indigo-950 to-zinc-900 border border-purple-500/30 rounded-3xl p-6 shadow-xl flex items-center justify-between">
        <div>
          <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 w-fit mb-2">
            <Camera className="w-3.5 h-3.5 text-amber-300" />
            Realidade Aumentada & Murais
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-100">
            Projetor de Mural em Realidade Aumentada (AR)
          </h2>
          <p className="text-xs text-zinc-300 mt-1">
            Projete seus desenhos e obras da comunidade nas paredes do seu ambiente em tempo real!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* AR Camera Viewfinder Stage */}
        <div className="lg:col-span-8 bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden relative min-h-[420px] flex flex-col items-center justify-center shadow-2xl">
          
          {/* Live Video Camera Stream */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Camera Permission Alert fallback */}
          {hasCameraPermission === false && (
            <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md z-10 flex flex-col items-center justify-center p-6 text-center gap-3">
              <VideoOff className="w-12 h-12 text-rose-400" />
              <p className="text-sm font-bold text-zinc-200">Câmera não detectada ou permissão negada</p>
              <p className="text-xs text-zinc-400 max-w-md">
                Você pode continuar testando a projeção virtual do mural em uma parede simulada do ateliê!
              </p>
            </div>
          )}

          {/* AR Overlay Container */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div
              className="transition-transform duration-75"
              style={{
                transform: `scale(${scale}) rotate(${rotation}deg) skew(${tiltX}deg, ${tiltY}deg)`,
                opacity: opacity,
                mixBlendMode: blendMode as any,
              }}
            >
              <img
                src={selectedImage}
                alt="AR Mural"
                className="max-w-[420px] max-h-[300px] object-contain shadow-2xl rounded-lg border border-white/20"
              />
            </div>
          </div>

          {/* Hidden Canvas for Capture */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Snapshot Button Overlay */}
          <div className="absolute bottom-4 z-30 flex items-center gap-3">
            <button
              onClick={handleCaptureSnapshot}
              className="px-6 py-3 rounded-2xl bg-amber-500 text-zinc-950 font-extrabold text-xs shadow-2xl hover:bg-amber-400 transition-all flex items-center gap-2"
            >
              <Camera className="w-4 h-4" />
              <span>Capturar Foto do Mural AR</span>
            </button>
          </div>

        </div>

        {/* Right Sidebar: AR Projection Controls & Artwork Selector */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* Projection Sliders */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col gap-4 shadow-xl">
            <h3 className="text-xs font-bold text-zinc-200 flex items-center gap-2 border-b border-zinc-800 pb-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              Ajustes de Projeção na Parede
            </h3>

            {/* Opacity */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-zinc-300">
                <span>Transparência da Tinta</span>
                <span className="font-mono text-purple-400">{Math.round(opacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1"
                step="0.05"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="accent-purple-500 h-1.5 bg-zinc-800 rounded-lg"
              />
            </div>

            {/* Scale */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-zinc-300">
                <span>Escala do Mural</span>
                <span className="font-mono text-amber-400">{scale.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="2.5"
                step="0.1"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="accent-amber-400 h-1.5 bg-zinc-800 rounded-lg"
              />
            </div>

            {/* Rotation */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-zinc-300">
                <span>Rotação</span>
                <span className="font-mono text-indigo-400">{rotation}°</span>
              </div>
              <input
                type="range"
                min="-180"
                max="180"
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="accent-indigo-500 h-1.5 bg-zinc-800 rounded-lg"
              />
            </div>

            {/* Blend Mode */}
            <div className="flex flex-col gap-1">
              <label className="text-xs text-zinc-300">Mesclagem de Superfície</label>
              <select
                value={blendMode}
                onChange={(e) => setBlendMode(e.target.value as any)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-200"
              >
                <option value="source-over">Normal</option>
                <option value="multiply">Multiplicar (Tinta em Parede Bruta)</option>
                <option value="screen">Tela (Luz Neon)</option>
                <option value="overlay">Sobrepor (Texturado)</option>
              </select>
            </div>
          </div>

          {/* Select Artwork to Project */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col gap-3 shadow-xl">
            <h3 className="text-xs font-bold text-zinc-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Escolher Arte para Projetar
            </h3>

            <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
              {artworks.map((art) => (
                <div
                  key={art.id}
                  onClick={() => setSelectedImage(art.imageUrl)}
                  className={`aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage === art.imageUrl ? 'border-amber-400 scale-105' : 'border-transparent hover:border-zinc-700'
                  }`}
                >
                  <img src={art.imageUrl} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
