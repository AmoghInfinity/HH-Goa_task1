import React, { useState } from 'react';
import { 
  Upload, 
  RotateCcw, 
  Sparkles, 
  Dices, 
  ZoomIn, 
  Move, 
  Layers, 
  User, 
  Coffee, 
  MapPin, 
  Code2, 
  Palette
} from 'lucide-react';
import heic2any from 'heic2any';
import { getRandomTitle, STACK_OPTIONS, CAFFEINE_FUELS, GOA_LOCATIONS } from '../utils/titleGenerator';

const XTwitterIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function ControlsForm({
  formatMode,
  setFormatMode,
  theme,
  setTheme,
  name,
  setName,
  role,
  setRole,
  title,
  setTitle,
  twitterHandle,
  setTwitterHandle,
  caffeineFuel,
  setCaffeineFuel,
  goaLocation,
  setGoaLocation,
  photoUrl,
  setPhotoUrl,
  photoOffset,
  setPhotoOffset
}) {
  const [isConverting, setIsConverting] = useState(false);

  // Handle Image Upload & HEIC conversion
  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    let processedFile = file;

    // HEIC format conversion for iPhone uploads
    if (file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic') {
      try {
        setIsConverting(true);
        const convertedBlob = await heic2any({
          blob: file,
          toType: 'image/jpeg',
          quality: 0.9
        });
        processedFile = new File([convertedBlob], 'converted.jpg', { type: 'image/jpeg' });
      } catch (err) {
        console.error('HEIC conversion error:', err);
      } finally {
        setIsConverting(false);
      }
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const imgObj = new Image();
      imgObj.crossOrigin = 'Anonymous';
      imgObj.onload = () => {
        setPhotoUrl({ dataUrl, imgObj });
        setPhotoOffset({ x: 0, y: 0, scale: 1, rotate: 0 });
      };
      imgObj.src = dataUrl;
    };
    reader.readAsDataURL(processedFile);
  };

  // Roll random title
  const handleRandomizeTitle = () => {
    const newTitle = getRandomTitle();
    setTitle(newTitle);
  };

  // Reset Photo positioning
  const handleResetPhoto = () => {
    setPhotoOffset({ x: 0, y: 0, scale: 1, rotate: 0 });
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      
      {/* 1. Format Selection Tabs */}
      <div className="glass-panel p-4 rounded-2xl border border-yellow-400/20">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-yellow-400" />
          <h3 className="text-xs font-mono-code font-bold tracking-wider text-yellow-400 uppercase">
            1. Select Output Format
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setFormatMode('B')}
            className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
              formatMode === 'B'
                ? 'bg-yellow-400 text-black border-yellow-400 font-bold shadow-lg shadow-yellow-400/20'
                : 'bg-black/40 text-gray-300 border-white/10 hover:border-yellow-400/40'
            }`}
          >
            <span className="text-sm font-display-grotesk font-bold">Format B: Builder ID Card</span>
            <span className="text-[10px] opacity-80">Event badge with custom stats</span>
          </button>

          <button
            type="button"
            onClick={() => setFormatMode('A')}
            className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition-all ${
              formatMode === 'A'
                ? 'bg-yellow-400 text-black border-yellow-400 font-bold shadow-lg shadow-yellow-400/20'
                : 'bg-black/40 text-gray-300 border-white/10 hover:border-yellow-400/40'
            }`}
          >
            <span className="text-sm font-display-grotesk font-bold">Format A: PFP Overlay</span>
            <span className="text-[10px] opacity-80">Square Twitter profile frame</span>
          </button>
        </div>
      </div>

      {/* 2. Photo Upload & Position Adjuster */}
      <div className="glass-panel p-4 rounded-2xl border border-yellow-400/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Upload className="w-4 h-4 text-yellow-400" />
            <h3 className="text-xs font-mono-code font-bold tracking-wider text-yellow-400 uppercase">
              2. Upload Photo & Fit
            </h3>
          </div>
          {photoUrl && (
            <button
              onClick={handleResetPhoto}
              className="text-[11px] font-mono-code text-gray-400 hover:text-yellow-400 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset Position
            </button>
          )}
        </div>

        {/* Upload Button */}
        <label className="relative flex flex-col items-center justify-center p-4 border-2 border-dashed border-yellow-400/30 rounded-xl cursor-pointer hover:border-yellow-400 hover:bg-yellow-400/5 transition-all mb-4">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,.heic"
            onChange={handleImageUpload}
            className="hidden"
          />
          <div className="flex items-center gap-3 text-sm font-medium text-gray-200">
            <div className="w-10 h-10 rounded-full bg-yellow-400/10 flex items-center justify-center text-yellow-400">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-white">
                {isConverting ? 'Converting HEIC iPhone photo...' : photoUrl ? 'Change Photo' : 'Click or Drag Photo Here'}
              </p>
              <p className="text-xs text-gray-400">Supports JPG, PNG, WEBP, iPhone HEIC</p>
            </div>
          </div>
        </label>

        {/* Photo Pan & Zoom Controls */}
        {photoUrl && (
          <div className="bg-black/40 p-3 rounded-xl space-y-3 border border-white/5">
            {/* Zoom Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-400 font-mono-code">
                <span className="flex items-center gap-1"><ZoomIn className="w-3 h-3 text-yellow-400" /> Zoom</span>
                <span>{photoOffset.scale.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.05"
                value={photoOffset.scale}
                onChange={(e) => setPhotoOffset({ ...photoOffset, scale: parseFloat(e.target.value) })}
                className="w-full accent-yellow-400 cursor-pointer"
              />
            </div>

            {/* Position X Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-400 font-mono-code">
                <span className="flex items-center gap-1"><Move className="w-3 h-3 text-yellow-400" /> Pan Horizontal (X)</span>
                <span>{photoOffset.x}px</span>
              </div>
              <input
                type="range"
                min="-150"
                max="150"
                step="2"
                value={photoOffset.x}
                onChange={(e) => setPhotoOffset({ ...photoOffset, x: parseInt(e.target.value) })}
                className="w-full accent-yellow-400 cursor-pointer"
              />
            </div>

            {/* Position Y Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-400 font-mono-code">
                <span className="flex items-center gap-1"><Move className="w-3 h-3 text-yellow-400" /> Pan Vertical (Y)</span>
                <span>{photoOffset.y}px</span>
              </div>
              <input
                type="range"
                min="-150"
                max="150"
                step="2"
                value={photoOffset.y}
                onChange={(e) => setPhotoOffset({ ...photoOffset, y: parseInt(e.target.value) })}
                className="w-full accent-yellow-400 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Theme Picker */}
      <div className="glass-panel p-4 rounded-2xl border border-yellow-400/20">
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-4 h-4 text-yellow-400" />
          <h3 className="text-xs font-mono-code font-bold tracking-wider text-yellow-400 uppercase">
            3. Card Aesthetic Theme
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'emerald', name: '🌴 Emerald Sunset', color: '#0C3B2E' },
            { id: 'cyber', name: '⚡ Cyber Midnight', color: '#00F0FF' },
            { id: 'sunset', name: '💖 Sunset Pink', color: '#FF0066' },
            { id: 'gold', name: '👑 Minimal Gold', color: '#F5D000' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                theme === t.id
                  ? 'bg-yellow-400/15 border-yellow-400 text-yellow-400 shadow-md'
                  : 'bg-black/40 text-gray-300 border-white/10 hover:border-yellow-400/40'
              }`}
            >
              <div
                className="w-3 h-3 rounded-full border border-white/40"
                style={{ backgroundColor: t.color }}
              />
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Builder Profile Information Fields (Format B) */}
      {formatMode === 'B' && (
        <div className="glass-panel p-4 rounded-2xl border border-yellow-400/20 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-yellow-400" />
            <h3 className="text-xs font-mono-code font-bold tracking-wider text-yellow-400 uppercase">
              4. Customize Builder Badge Stats
            </h3>
          </div>

          {/* Builder Name */}
          <div className="space-y-1">
            <label className="text-xs font-mono-code text-gray-300 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-yellow-400" /> Your Name / Builder Handle
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Chen"
              className="w-full bg-black/60 border border-white/15 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none transition-all"
            />
          </div>

          {/* Generated Builder Title with Randomizer */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono-code text-gray-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" /> Builder Class / Title
              </label>
              <button
                type="button"
                onClick={handleRandomizeTitle}
                className="text-xs font-mono-code text-pink-400 hover:text-yellow-400 flex items-center gap-1 transition-all bg-pink-500/10 px-2 py-0.5 rounded-lg border border-pink-500/20 hover:border-pink-500"
              >
                <Dices className="w-3 h-3" /> Roll Title
              </button>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Kernel Sorcerer"
              className="w-full bg-black/60 border border-pink-500/30 focus:border-pink-400 rounded-xl px-3.5 py-2 text-sm text-pink-300 font-mono-code focus:outline-none transition-all"
            />
          </div>

          {/* Tech Stack / Primary Role */}
          <div className="space-y-1">
            <label className="text-xs font-mono-code text-gray-300 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-yellow-400" /> Stack / Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-black/60 border border-white/15 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none transition-all cursor-pointer"
            >
              {STACK_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-gray-900 text-white">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Twitter / X Handle */}
          <div className="space-y-1">
            <label className="text-xs font-mono-code text-gray-300 flex items-center gap-1.5">
              <XTwitterIcon className="w-3.5 h-3.5 text-cyan-400" /> X / Twitter Handle
            </label>
            <input
              type="text"
              value={twitterHandle}
              onChange={(e) => setTwitterHandle(e.target.value)}
              placeholder="@yourhandle"
              className="w-full bg-black/60 border border-white/15 focus:border-cyan-400 rounded-xl px-3.5 py-2 text-sm text-cyan-300 focus:outline-none transition-all"
            />
          </div>

          {/* Caffeine / Fuel Source */}
          <div className="space-y-1">
            <label className="text-xs font-mono-code text-gray-300 flex items-center gap-1.5">
              <Coffee className="w-3.5 h-3.5 text-amber-400" /> Favorite Fuel Source
            </label>
            <select
              value={caffeineFuel}
              onChange={(e) => setCaffeineFuel(e.target.value)}
              className="w-full bg-black/60 border border-white/15 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none transition-all cursor-pointer"
            >
              {CAFFEINE_FUELS.map((fuel) => (
                <option key={fuel} value={fuel} className="bg-gray-900 text-white">
                  {fuel}
                </option>
              ))}
            </select>
          </div>

          {/* Favorite Goa Spot */}
          <div className="space-y-1">
            <label className="text-xs font-mono-code text-gray-300 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Dream Goa Workstation
            </label>
            <select
              value={goaLocation}
              onChange={(e) => setGoaLocation(e.target.value)}
              className="w-full bg-black/60 border border-white/15 focus:border-yellow-400 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none transition-all cursor-pointer"
            >
              {GOA_LOCATIONS.map((loc) => (
                <option key={loc} value={loc} className="bg-gray-900 text-white">
                  {loc}
                </option>
              ))}
            </select>
          </div>

        </div>
      )}

    </div>
  );
}
