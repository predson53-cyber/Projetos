import React, { useRef, useState, useEffect, useCallback } from 'react';
import { 
  Pencil, 
  Paintbrush, 
  Eraser, 
  SprayCan, 
  Feather, 
  Square, 
  Circle, 
  Minus, 
  PaintBucket, 
  Layers, 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  ChevronUp, 
  ChevronDown, 
  Undo2, 
  Redo2, 
  Download, 
  Upload, 
  Sparkles, 
  Send, 
  Camera, 
  Maximize2, 
  Palette, 
  Grid, 
  Sliders, 
  Check, 
  RotateCcw,
  Zap
} from 'lucide-react';
import { BrushTool, CanvasLayer, ArtworkPost } from '../types';

interface AtelieCanvasProps {
  onPublishToGallery: (artworkData: { title: string; description: string; category: any; tags: string[]; imageUrl: string }) => void;
  onRequestAiMentorship: (canvasDataUrl: string) => void;
  onOpenAR: (imageUrl: string) => void;
  remixSourceArtwork?: ArtworkPost | null;
  onClearRemixSource?: () => void;
  onUpdateTabletPressure: (pressure: number, detected: boolean) => void;
}

const COLOR_PALETTES = [
  { name: 'Cyberpunk Neon', colors: ['#ff007f', '#00f0ff', '#7000ff', '#ffe600', '#050515'] },
  { name: 'Aquarela Botânica', colors: ['#2d6a4f', '#52b788', '#b7e4c7', '#d8f3dc', '#74c69d'] },
  { name: 'Clássicos Renascentistas', colors: ['#2b1e17', '#8c533e', '#d9a05b', '#e8d5b7', '#4a3b32'] },
  { name: 'Manga Nanquim', colors: ['#000000', '#333333', '#666666', '#999999', '#ffffff'] },
  { name: 'Tons Pastel Suaves', colors: ['#ffb5a7', '#fcd5ce', '#f8edeb', '#f8d7da', '#d8e2dc'] },
];

export const AtelieCanvas: React.FC<AtelieCanvasProps> = ({
  onPublishToGallery,
  onRequestAiMentorship,
  onOpenAR,
  remixSourceArtwork,
  onClearRemixSource,
  onUpdateTabletPressure,
}) => {
  // Canvas State & Setup
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasWidth, setCanvasWidth] = useState(1000);
  const [canvasHeight, setCanvasHeight] = useState(700);

  // Layers state
  const [layers, setLayers] = useState<CanvasLayer[]>([
    { id: 'layer-bg', name: 'Fundo', visible: true, opacity: 1, blendMode: 'source-over' },
    { id: 'layer-1', name: 'Camada 1 (Esboço)', visible: true, opacity: 1, blendMode: 'source-over' },
  ]);
  const [activeLayerId, setActiveLayerId] = useState<string>('layer-1');

  // Tool settings
  const [currentTool, setCurrentTool] = useState<BrushTool>('pen');
  const [brushColor, setBrushColor] = useState<string>('#00f0ff');
  const [brushSize, setBrushSize] = useState<number>(12);
  const [brushOpacity, setBrushOpacity] = useState<number>(1.0);
  const [usePressureSensitivity, setUsePressureSensitivity] = useState<boolean>(true);
  const [canvasTexture, setCanvasTexture] = useState<'smooth' | 'paper' | 'canvas' | 'grid'>('paper');

  // Drawing state refs
  const isDrawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number; pressure: number } | null>(null);
  const shapeStartPointRef = useRef<{ x: number; y: number } | null>(null);

  // Layer canvas refs dictionary
  const layerCanvasRefs = useRef<{ [key: string]: HTMLCanvasElement | null }>({});

  // History Undo/Redo stack for active layer
  const historyStackRef = useRef<{ [layerId: string]: ImageData[] }>({});
  const historyStepRef = useRef<{ [layerId: string]: number }>({});
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  // Modals & Export state
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [publishTitle, setPublishTitle] = useState('');
  const [publishDesc, setPublishDesc] = useState('');
  const [publishCategory, setPublishCategory] = useState<'Pintura Digital' | 'Pixel Art' | 'Ilustração' | 'Concept Art' | 'Quadrinhos' | '3D & VFX'>('Pintura Digital');
  const [publishTags, setPublishTags] = useState('AteliêVivo, ArteDigital');

  // Initialize Canvas Container Size
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const w = containerRef.current.clientWidth - 32;
        const h = Math.min(Math.max(w * 0.65, 450), 750);
        setCanvasWidth(Math.floor(w));
        setCanvasHeight(Math.floor(h));
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Initialize Background Canvas layer fill
  useEffect(() => {
    const bgCanvas = layerCanvasRefs.current['layer-bg'];
    if (bgCanvas) {
      const ctx = bgCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#12121c';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      }
    }
  }, [canvasWidth, canvasHeight]);

  // Load Remix Source Artwork if present
  useEffect(() => {
    if (remixSourceArtwork) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = remixSourceArtwork.imageUrl;
      img.onload = () => {
        const bgCanvas = layerCanvasRefs.current['layer-bg'];
        if (bgCanvas) {
          const ctx = bgCanvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);
          }
        }
      };
    }
  }, [remixSourceArtwork, canvasWidth, canvasHeight]);

  // Save current layer state to history stack
  const saveHistoryStep = useCallback(() => {
    const activeCanvas = layerCanvasRefs.current[activeLayerId];
    if (!activeCanvas) return;
    const ctx = activeCanvas.getContext('2d');
    if (!ctx) return;

    const imgData = ctx.getImageData(0, 0, canvasWidth, canvasHeight);

    if (!historyStackRef.current[activeLayerId]) {
      historyStackRef.current[activeLayerId] = [];
      historyStepRef.current[activeLayerId] = -1;
    }

    const stack = historyStackRef.current[activeLayerId];
    let step = historyStepRef.current[activeLayerId];

    // Truncate redo states
    stack.splice(step + 1);
    stack.push(imgData);
    if (stack.length > 25) stack.shift(); // keep last 25 steps
    else step++;

    historyStepRef.current[activeLayerId] = step;
    setCanUndo(step > 0);
    setCanRedo(step < stack.length - 1);
  }, [activeLayerId, canvasWidth, canvasHeight]);

  // Undo / Redo handlers
  const handleUndo = () => {
    const stack = historyStackRef.current[activeLayerId];
    let step = historyStepRef.current[activeLayerId];
    if (stack && step > 0) {
      step--;
      historyStepRef.current[activeLayerId] = step;
      const activeCanvas = layerCanvasRefs.current[activeLayerId];
      if (activeCanvas) {
        const ctx = activeCanvas.getContext('2d');
        if (ctx) {
          ctx.putImageData(stack[step], 0, 0);
        }
      }
      setCanUndo(step > 0);
      setCanRedo(true);
    }
  };

  const handleRedo = () => {
    const stack = historyStackRef.current[activeLayerId];
    let step = historyStepRef.current[activeLayerId];
    if (stack && step < stack.length - 1) {
      step++;
      historyStepRef.current[activeLayerId] = step;
      const activeCanvas = layerCanvasRefs.current[activeLayerId];
      if (activeCanvas) {
        const ctx = activeCanvas.getContext('2d');
        if (ctx) {
          ctx.putImageData(stack[step], 0, 0);
        }
      }
      setCanUndo(true);
      setCanRedo(step < stack.length - 1);
    }
  };

  // Get canvas cursor position with pressure sensitivity
  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = layerCanvasRefs.current[activeLayerId];
    if (!canvas) return { x: 0, y: 0, pressure: 0.5 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvasWidth / rect.width;
    const scaleY = canvasHeight / rect.height;

    // Pointer event pressure (default to 0.5 if touch/mouse without pressure sensor)
    let pressure = e.pressure;
    const isPen = e.pointerType === 'pen';
    if (pressure === 0 || pressure === undefined) {
      pressure = 0.5;
    }
    onUpdateTabletPressure(pressure, isPen || e.pressure > 0);

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      pressure,
    };
  };

  // Drawing Handlers using PointerEvents
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const activeLayer = layers.find(l => l.id === activeLayerId);
    if (!activeLayer || !activeLayer.visible) return;

    const canvas = layerCanvasRefs.current[activeLayerId];
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawingRef.current = true;
    const coords = getCanvasCoords(e);
    lastPointRef.current = coords;
    shapeStartPointRef.current = { x: coords.x, y: coords.y };

    if (currentTool === 'fill') {
      // Flood Fill Bucket
      ctx.fillStyle = brushColor;
      ctx.globalAlpha = brushOpacity;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      saveHistoryStep();
      isDrawingRef.current = false;
      return;
    }

    // Save initial state for shapes or freehand
    saveHistoryStep();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;

    const canvas = layerCanvasRefs.current[activeLayerId];
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentCoords = getCanvasCoords(e);
    const lastCoords = lastPointRef.current;

    // Calculate effective size & opacity with stylus pressure
    const pressureFactor = usePressureSensitivity ? (currentCoords.pressure * 1.5) : 1;
    const effectiveSize = Math.max(1, brushSize * pressureFactor);
    const effectiveOpacity = Math.min(1, brushOpacity * (usePressureSensitivity ? (0.3 + currentCoords.pressure * 0.7) : 1));

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (currentTool) {
      case 'pen':
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = brushColor;
        ctx.globalAlpha = effectiveOpacity;
        ctx.lineWidth = effectiveSize;
        ctx.beginPath();
        ctx.moveTo(lastCoords.x, lastCoords.y);
        ctx.lineTo(currentCoords.x, currentCoords.y);
        ctx.stroke();
        break;

      case 'pencil':
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = brushColor;
        ctx.globalAlpha = effectiveOpacity * 0.7;
        ctx.lineWidth = Math.max(1, effectiveSize * 0.6);
        ctx.beginPath();
        ctx.moveTo(lastCoords.x, lastCoords.y);
        ctx.lineTo(currentCoords.x, currentCoords.y);
        ctx.stroke();
        break;

      case 'watercolor':
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = brushColor;
        ctx.globalAlpha = effectiveOpacity * 0.15; // translucent layer build-up
        for (let i = 0; i < 3; i++) {
          const offsetX = (Math.random() - 0.5) * effectiveSize * 0.5;
          const offsetY = (Math.random() - 0.5) * effectiveSize * 0.5;
          ctx.beginPath();
          ctx.arc(currentCoords.x + offsetX, currentCoords.y + offsetY, effectiveSize * (0.8 + Math.random() * 0.4), 0, Math.PI * 2);
          ctx.fill();
        }
        break;

      case 'spray':
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = brushColor;
        ctx.globalAlpha = effectiveOpacity * 0.5;
        const density = Math.floor(effectiveSize * 2);
        for (let i = 0; i < density; i++) {
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.random() * effectiveSize;
          const px = currentCoords.x + Math.cos(angle) * radius;
          const py = currentCoords.y + Math.sin(angle) * radius;
          ctx.fillRect(px, py, 1.5, 1.5);
        }
        break;

      case 'calligraphy':
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = brushColor;
        ctx.globalAlpha = effectiveOpacity;
        ctx.beginPath();
        const angle = Math.PI / 4; // 45 degree calligraphy ribbon
        const dx = Math.cos(angle) * effectiveSize;
        const dy = Math.sin(angle) * effectiveSize;
        ctx.moveTo(lastCoords.x - dx, lastCoords.y - dy);
        ctx.lineTo(lastCoords.x + dx, lastCoords.y + dy);
        ctx.lineTo(currentCoords.x + dx, currentCoords.y + dy);
        ctx.lineTo(currentCoords.x - dx, currentCoords.y - dy);
        ctx.closePath();
        ctx.fill();
        break;

      case 'eraser':
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = effectiveSize * 1.5;
        ctx.beginPath();
        ctx.moveTo(lastCoords.x, lastCoords.y);
        ctx.lineTo(currentCoords.x, currentCoords.y);
        ctx.stroke();
        break;

      case 'line':
      case 'rectangle':
      case 'circle':
        // Restore last saved step before previewing shape
        const stack = historyStackRef.current[activeLayerId];
        const step = historyStepRef.current[activeLayerId];
        if (stack && step >= 0) {
          ctx.putImageData(stack[step], 0, 0);
        }
        if (shapeStartPointRef.current) {
          ctx.strokeStyle = brushColor;
          ctx.globalAlpha = effectiveOpacity;
          ctx.lineWidth = effectiveSize;
          ctx.beginPath();
          if (currentTool === 'line') {
            ctx.moveTo(shapeStartPointRef.current.x, shapeStartPointRef.current.y);
            ctx.lineTo(currentCoords.x, currentCoords.y);
          } else if (currentTool === 'rectangle') {
            ctx.rect(
              shapeStartPointRef.current.x,
              shapeStartPointRef.current.y,
              currentCoords.x - shapeStartPointRef.current.x,
              currentCoords.y - shapeStartPointRef.current.y
            );
          } else if (currentTool === 'circle') {
            const rx = Math.abs(currentCoords.x - shapeStartPointRef.current.x);
            const ry = Math.abs(currentCoords.y - shapeStartPointRef.current.y);
            const radius = Math.sqrt(rx * rx + ry * ry);
            ctx.arc(shapeStartPointRef.current.x, shapeStartPointRef.current.y, radius, 0, Math.PI * 2);
          }
          ctx.stroke();
        }
        break;
    }

    ctx.restore();
    lastPointRef.current = currentCoords;
  };

  const handlePointerUp = () => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false;
      lastPointRef.current = null;
      shapeStartPointRef.current = null;
    }
  };

  // Layer Management functions
  const addLayer = () => {
    const newId = `layer-${Date.now()}`;
    const newName = `Camada ${layers.length}`;
    setLayers(prev => [...prev, { id: newId, name: newName, visible: true, opacity: 1, blendMode: 'source-over' }]);
    setActiveLayerId(newId);
  };

  const toggleLayerVisibility = (id: string) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, visible: !l.visible } : l));
  };

  const deleteLayer = (id: string) => {
    if (layers.length <= 1) return; // Keep at least 1 layer
    setLayers(prev => prev.filter(l => l.id !== id));
    if (activeLayerId === id) {
      const remaining = layers.filter(l => l.id !== id);
      setActiveLayerId(remaining[remaining.length - 1].id);
    }
  };

  const moveLayer = (id: string, direction: 'up' | 'down') => {
    const index = layers.findIndex(l => l.id === id);
    if (index === -1) return;
    const newLayers = [...layers];
    if (direction === 'up' && index < layers.length - 1) {
      const temp = newLayers[index];
      newLayers[index] = newLayers[index + 1];
      newLayers[index + 1] = temp;
    } else if (direction === 'down' && index > 0) {
      const temp = newLayers[index];
      newLayers[index] = newLayers[index - 1];
      newLayers[index - 1] = temp;
    }
    setLayers(newLayers);
  };

  const clearCurrentLayer = () => {
    const canvas = layerCanvasRefs.current[activeLayerId];
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        if (activeLayerId === 'layer-bg') {
          ctx.fillStyle = '#12121c';
          ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        }
        saveHistoryStep();
      }
    }
  };

  // Get combined final Canvas Data URL
  const getCompositeCanvasUrl = (): string => {
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvasWidth;
    tempCanvas.height = canvasHeight;
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) return '';

    layers.forEach(layer => {
      if (layer.visible) {
        const layerCanvas = layerCanvasRefs.current[layer.id];
        if (layerCanvas) {
          tempCtx.globalAlpha = layer.opacity;
          tempCtx.globalCompositeOperation = layer.blendMode;
          tempCtx.drawImage(layerCanvas, 0, 0);
        }
      }
    });

    return tempCanvas.toDataURL('image/png');
  };

  // Export handlers
  const handleExportImage = (format: 'png' | 'jpeg') => {
    const url = getCompositeCanvasUrl();
    const link = document.createElement('a');
    link.download = `atelie-vivo-${Date.now()}.${format}`;
    link.href = url;
    link.click();
  };

  const handleExportJSON = () => {
    const projectData = {
      appName: 'Ateliê Vivo',
      version: '1.0',
      width: canvasWidth,
      height: canvasHeight,
      createdAt: new Date().toISOString(),
      layers: layers.map(l => ({
        id: l.id,
        name: l.name,
        visible: l.visible,
        opacity: l.opacity,
        blendMode: l.blendMode,
        dataUrl: layerCanvasRefs.current[l.id]?.toDataURL() || '',
      }))
    };
    const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `projeto-atelie-${Date.now()}.atv.json`;
    link.href = url;
    link.click();
  };

  // Import image file to layer
  const handleImportImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const activeCanvas = layerCanvasRefs.current[activeLayerId];
        if (activeCanvas) {
          const ctx = activeCanvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);
            saveHistoryStep();
          }
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Final Publish Modal Submit
  const handleConfirmPublish = () => {
    const compositeUrl = getCompositeCanvasUrl();
    onPublishToGallery({
      title: publishTitle || 'Obra Sem Título',
      description: publishDesc || 'Criada no Ateliê Digital Vivo',
      category: publishCategory,
      tags: publishTags.split(',').map(t => t.trim()),
      imageUrl: compositeUrl,
    });
    setShowPublishModal(false);
  };

  const toolsList: { id: BrushTool; label: string; icon: React.ReactNode }[] = [
    { id: 'pen', label: 'Caneta Nanquim', icon: <Pencil className="w-4 h-4" /> },
    { id: 'pencil', label: 'Lápis Grafite', icon: <Pencil className="w-4 h-4 text-amber-400" /> },
    { id: 'watercolor', label: 'Aquarela', icon: <Paintbrush className="w-4 h-4 text-cyan-400" /> },
    { id: 'spray', label: 'Aerógrafo / Spray', icon: <SprayCan className="w-4 h-4 text-pink-400" /> },
    { id: 'calligraphy', label: 'Pena Caligráfica', icon: <Feather className="w-4 h-4 text-indigo-400" /> },
    { id: 'eraser', label: 'Borracha', icon: <Eraser className="w-4 h-4 text-rose-400" /> },
    { id: 'line', label: 'Reta', icon: <Minus className="w-4 h-4" /> },
    { id: 'rectangle', label: 'Retângulo', icon: <Square className="w-4 h-4" /> },
    { id: 'circle', label: 'Círculo', icon: <Circle className="w-4 h-4" /> },
    { id: 'fill', label: 'Preencher Balde', icon: <PaintBucket className="w-4 h-4 text-emerald-400" /> },
  ];

  return (
    <div id="atelie-studio-root" className="flex flex-col gap-4">
      
      {/* Remix Banner if active */}
      {remixSourceArtwork && (
        <div className="bg-gradient-to-r from-purple-900/60 via-indigo-900/60 to-zinc-900 border border-purple-500/40 rounded-xl p-3 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden border border-purple-400/30">
              <img src={remixSourceArtwork.imageUrl} alt="" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-purple-200">
                Evoluindo & Remixando: <span className="text-amber-300">"{remixSourceArtwork.title}"</span>
              </p>
              <p className="text-[11px] text-zinc-400">
                Obra original por <span className="text-purple-300">{remixSourceArtwork.artistName}</span>. Seu traço será publicado como uma evolução coletiva!
              </p>
            </div>
          </div>
          {onClearRemixSource && (
            <button
              onClick={onClearRemixSource}
              className="px-2.5 py-1 text-xs rounded-lg bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            >
              Cancelar Remix
            </button>
          )}
        </div>
      )}

      {/* Main Studio Toolbar Header */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-xl">
        
        {/* Undo / Redo & Clear */}
        <div className="flex items-center gap-1.5 border-r border-zinc-800 pr-3">
          <button
            id="undo-btn"
            onClick={handleUndo}
            disabled={!canUndo}
            title="Desfazer (Ctrl+Z)"
            className="p-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 disabled:opacity-40 text-zinc-200 transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            id="redo-btn"
            onClick={handleRedo}
            disabled={!canRedo}
            title="Refazer (Ctrl+Y)"
            className="p-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 disabled:opacity-40 text-zinc-200 transition-colors"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            onClick={clearCurrentLayer}
            title="Limpar Camada Atual"
            className="p-2 rounded-lg bg-zinc-800/80 hover:bg-rose-950/60 hover:text-rose-300 text-zinc-400 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Brush Tools Selector */}
        <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none max-w-xl">
          {toolsList.map(t => (
            <button
              key={t.id}
              onClick={() => setCurrentTool(t.id)}
              title={t.label}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                currentTool === t.id
                  ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
                  : 'bg-zinc-800/60 hover:bg-zinc-800 text-zinc-300'
              }`}
            >
              {t.icon}
              <span className="hidden xl:inline">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Action Buttons: AI Mentor, Publish, AR */}
        <div className="flex items-center gap-2">
          <button
            id="ai-mentor-btn"
            onClick={() => onRequestAiMentorship(getCompositeCanvasUrl())}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-semibold shadow-lg shadow-purple-600/20 hover:brightness-110 transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Mentoria IA</span>
          </button>

          <button
            id="publish-gallery-btn"
            onClick={() => setShowPublishModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 text-zinc-950 text-xs font-bold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
          >
            <Send className="w-4 h-4" />
            <span>Publicar</span>
          </button>

          <button
            id="ar-mural-btn"
            onClick={() => onOpenAR(getCompositeCanvasUrl())}
            title="Projetar em Realidade Aumentada"
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-purple-300 transition-all border border-purple-500/30"
          >
            <Camera className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Studio Canvas Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Side Bar: Color Picker, Brushes, Palettes, Textures */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          
          {/* Active Color & Picker */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                <Palette className="w-4 h-4 text-purple-400" />
                Cor do Traço
              </span>
              <span className="text-[10px] font-mono text-zinc-400 uppercase">{brushColor}</span>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="color"
                value={brushColor}
                onChange={(e) => setBrushColor(e.target.value)}
                className="w-12 h-12 rounded-xl bg-transparent border-0 cursor-pointer p-0"
              />
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-[10px] text-zinc-400">Paletas do Ateliê</label>
                <div className="flex items-center gap-1">
                  {COLOR_PALETTES[0].colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setBrushColor(c)}
                      className="w-6 h-6 rounded-md transition-transform hover:scale-110 border border-white/10"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Color Palette Selectors */}
            <div className="flex flex-col gap-1.5 mt-2">
              <label className="text-[10px] uppercase font-bold tracking-wider text-zinc-400">
                Paletas Temáticas
              </label>
              <div className="flex flex-col gap-1 max-h-32 overflow-y-auto pr-1">
                {COLOR_PALETTES.map((pal, idx) => (
                  <div key={idx} className="flex items-center justify-between p-1.5 rounded-lg bg-zinc-950/60 text-[11px] text-zinc-300">
                    <span className="truncate">{pal.name}</span>
                    <div className="flex items-center gap-1">
                      {pal.colors.map((c, i) => (
                        <button
                          key={i}
                          onClick={() => setBrushColor(c)}
                          className="w-3.5 h-3.5 rounded-sm"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Brush Dynamics Sliders & Tablet Pressure */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 shadow-md">
            <span className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-amber-400" />
              Dinâmica de Pincel
            </span>

            {/* Size Slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-zinc-300">
                <span>Tamanho</span>
                <span className="font-mono text-amber-400">{brushSize}px</span>
              </div>
              <input
                type="range"
                min="1"
                max="80"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="accent-amber-400 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Opacity Slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs text-zinc-300">
                <span>Opacidade</span>
                <span className="font-mono text-amber-400">{Math.round(brushOpacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="1.0"
                step="0.05"
                value={brushOpacity}
                onChange={(e) => setBrushOpacity(Number(e.target.value))}
                className="accent-amber-400 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Stylus Pressure Sensitivity Switch */}
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-xs">
              <div className="flex flex-col">
                <span className="font-semibold text-zinc-200">Sensibilidade à Pressão</span>
                <span className="text-[10px] text-zinc-400">Requer Caneta / Mesa Digitalizadora</span>
              </div>
              <input
                type="checkbox"
                checked={usePressureSensitivity}
                onChange={(e) => setUsePressureSensitivity(e.target.checked)}
                className="accent-purple-500 w-4 h-4 rounded cursor-pointer"
              />
            </div>

            {/* Paper Texture Selector */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-zinc-800">
              <span className="text-[11px] text-zinc-300 font-medium">Textura da Tela</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(['smooth', 'paper', 'canvas', 'grid'] as const).map(tex => (
                  <button
                    key={tex}
                    onClick={() => setCanvasTexture(tex)}
                    className={`px-2 py-1 rounded text-[11px] font-medium capitalize transition-all ${
                      canvasTexture === tex
                        ? 'bg-purple-600 text-white'
                        : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {tex === 'smooth' ? 'Lisa' : tex === 'paper' ? 'Papel' : tex === 'canvas' ? 'Lona' : 'Grade'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Import / Export File Utilities */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-2.5 shadow-md">
            <span className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
              <Download className="w-4 h-4 text-emerald-400" />
              Importar & Exportar
            </span>

            <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium cursor-pointer transition-colors border border-zinc-700">
              <Upload className="w-3.5 h-3.5" />
              <span>Importar Imagem na Camada</span>
              <input type="file" accept="image/*" onChange={handleImportImage} className="hidden" />
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleExportImage('png')}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200"
              >
                Salvar PNG
              </button>
              <button
                onClick={handleExportJSON}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-purple-300"
              >
                Projeto .JSON
              </button>
            </div>
          </div>

        </div>

        {/* Canvas Display Stage Container */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center" ref={containerRef}>
          <div 
            id="canvas-stage-wrapper"
            className={`relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-zinc-950 transition-all ${
              canvasTexture === 'paper' ? 'ring-1 ring-amber-500/10' : ''
            }`}
            style={{ width: canvasWidth, height: canvasHeight }}
          >
            {/* Grid background texture overlay if selected */}
            {canvasTexture === 'grid' && (
              <div 
                className="absolute inset-0 pointer-events-none z-10 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}
              />
            )}

            {/* Multi-layer Canvas Stack */}
            {layers.map((layer) => (
              <canvas
                key={layer.id}
                ref={(el) => (layerCanvasRefs.current[layer.id] = el)}
                width={canvasWidth}
                height={canvasHeight}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className={`absolute inset-0 touch-none cursor-crosshair transition-opacity duration-150 ${
                  activeLayerId === layer.id ? 'z-20' : 'z-10'
                }`}
                style={{
                  display: layer.visible ? 'block' : 'none',
                  opacity: layer.opacity,
                  mixBlendMode: layer.blendMode as any,
                }}
              />
            ))}
          </div>

          <div className="w-full flex items-center justify-between px-2 mt-2 text-[11px] text-zinc-400">
            <span>Dimensões do Ateliê: {canvasWidth}x{canvasHeight}px</span>
            <span className="text-purple-400">Traçando em: {layers.find(l => l.id === activeLayerId)?.name}</span>
          </div>
        </div>

        {/* Right Side Bar: Layer Manager */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 shadow-md h-full">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-400" />
                Gerenciador de Camadas
              </span>
              <button
                onClick={addLayer}
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 text-[11px] font-semibold border border-indigo-500/40"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Nova</span>
              </button>
            </div>

            {/* Layer List */}
            <div className="flex flex-col gap-2 max-h-[350px] overflow-y-auto pr-1">
              {[...layers].reverse().map((layer) => {
                const isActive = activeLayerId === layer.id;
                return (
                  <div
                    key={layer.id}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`p-2.5 rounded-xl border flex flex-col gap-2 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-purple-950/40 border-purple-500/60 shadow-sm shadow-purple-500/10'
                        : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleLayerVisibility(layer.id);
                          }}
                          className="text-zinc-400 hover:text-zinc-200"
                        >
                          {layer.visible ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5 text-zinc-600" />}
                        </button>
                        <span className={`text-xs font-semibold ${isActive ? 'text-purple-200' : 'text-zinc-300'}`}>
                          {layer.name}
                        </span>
                      </div>

                      {/* Layer controls */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            moveLayer(layer.id, 'up');
                          }}
                          title="Mover para cima"
                          className="p-1 text-zinc-400 hover:text-zinc-100"
                        >
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            moveLayer(layer.id, 'down');
                          }}
                          title="Mover para baixo"
                          className="p-1 text-zinc-400 hover:text-zinc-100"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </button>
                        {layers.length > 1 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteLayer(layer.id);
                            }}
                            title="Excluir Camada"
                            className="p-1 text-zinc-500 hover:text-rose-400"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Opacity slider for layer if active */}
                    {isActive && (
                      <div className="flex flex-col gap-1 pt-1 border-t border-purple-500/20">
                        <div className="flex justify-between text-[10px] text-zinc-400">
                          <span>Opacidade da Camada</span>
                          <span>{Math.round(layer.opacity * 100)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={layer.opacity}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setLayers(prev => prev.map(l => l.id === layer.id ? { ...l, opacity: val } : l));
                          }}
                          className="accent-purple-400 h-1 bg-zinc-800 rounded-lg cursor-pointer"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>

      {/* Modal: Publish Artwork to Living Gallery */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full p-6 flex flex-col gap-4 shadow-2xl">
            <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Send className="w-5 h-5 text-amber-400" />
              Publicar Obra na Galeria Viva
            </h3>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs text-zinc-400 mb-1 block font-medium">Título da Obra</label>
                <input
                  type="text"
                  placeholder="Ex: Guardião Celestial das Estrelas"
                  value={publishTitle}
                  onChange={(e) => setPublishTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-400 mb-1 block font-medium">Categoria</label>
                <select
                  value={publishCategory}
                  onChange={(e) => setPublishCategory(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-purple-500"
                >
                  <option value="Pintura Digital">Pintura Digital</option>
                  <option value="Pixel Art">Pixel Art</option>
                  <option value="Ilustração">Ilustração</option>
                  <option value="Concept Art">Concept Art</option>
                  <option value="Quadrinhos">Quadrinhos</option>
                  <option value="3D & VFX">3D & VFX</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-zinc-400 mb-1 block font-medium">Descrição / Processo Criativo</label>
                <textarea
                  rows={3}
                  placeholder="Conte sobre os pincéis, técnicas e inspiração utilizados nesta arte..."
                  value={publishDesc}
                  onChange={(e) => setPublishDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-400 mb-1 block font-medium">Tags (separadas por vírgula)</label>
                <input
                  type="text"
                  placeholder="Cyberpunk, Aquarela, ConceptArt"
                  value={publishTags}
                  onChange={(e) => setPublishTags(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowPublishModal(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmPublish}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-xs shadow-lg hover:brightness-110"
              >
                Confirmar Publicação
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
