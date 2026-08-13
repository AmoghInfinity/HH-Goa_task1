import React, { useState, useRef } from 'react';
import CanvasRenderer from './components/CanvasRenderer';
import ControlsForm from './components/ControlsForm';
import ShareModal from './components/ShareModal';
import { 
  Sparkles, 
  Download, 
  Flame, 
  Terminal, 
  ShieldCheck, 
  Share2, 
  ArrowRight,
  Sun
} from 'lucide-react';
import { getRandomTitle } from './utils/titleGenerator';

const XTwitterIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function App() {
  // App State
  const [formatMode, setFormatMode] = useState('B'); // 'B' = Builder ID Card, 'A' = PFP Frame
  const [theme, setTheme] = useState('emerald'); // 'emerald', 'cyber', 'sunset', 'gold'
  const [name, setName] = useState('Alex Chen');
  const [role, setRole] = useState('Fullstack & RAG Engineer');
  const [title, setTitle] = useState(() => getRandomTitle());
  const [twitterHandle, setTwitterHandle] = useState('@alexchen_dev');
  const [caffeineFuel, setCaffeineFuel] = useState('South Indian Filter Kaapi ☕');
  const [goaLocation, setGoaLocation] = useState('Arambol Sunset Point 🌅');
  
  // Photo State
  const [photoUrl, setPhotoUrl] = useState(null);
  const [photoOffset, setPhotoOffset] = useState({ x: 0, y: 0, scale: 1, rotate: 0 });

  // Share Modal State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const canvasComponentRef = useRef(null);
  const rawCanvasRef = useRef(null);

  // Callback from CanvasRenderer when canvas is updated
  const handleCanvasReady = (canvasEl) => {
    rawCanvasRef.current = canvasEl;
  };

  return (
    <div className="min-h-screen bg-[#080C0A] text-white flex flex-col selection:bg-yellow-400 selection:text-black">
      
      {/* ---------------------------------------------------- */}
      {/* TOP BRAND HEADER BANNER */}
      {/* ---------------------------------------------------- */}
      <header className="relative border-b border-yellow-400/20 bg-emerald-950/40 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 text-black font-serif-luxury font-black text-xl flex items-center justify-center shadow-lg shadow-yellow-400/20">
              HH
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif-luxury font-black tracking-wider text-yellow-400">
                  HACKER HOUSE
                </h1>
                <span className="bg-pink-600 text-white font-devanagari text-sm font-bold px-2 py-0.5 rounded shadow">
                  गौवा
                </span>
              </div>
              <p className="text-xs font-mono-code text-emerald-300">
                GOA, INDIA · 28 – 31 OCT 2026 · 2:47 PM STUDIO
              </p>
            </div>
          </div>

          {/* Top Info Badges */}
          <div className="flex items-center gap-3">
            <span className="hidden lg:flex items-center gap-1.5 text-xs font-mono-code bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 px-3 py-1.5 rounded-full">
              <Flame className="w-3.5 h-3.5 text-yellow-400" /> 500 ELITE BUILDERS
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono-code bg-pink-500/10 text-pink-400 border border-pink-500/20 px-3 py-1.5 rounded-full">
              <Terminal className="w-3.5 h-3.5 text-pink-400" /> #FrameInGoa
            </span>
          </div>

        </div>
      </header>

      {/* ---------------------------------------------------- */}
      {/* HERO / INTRO STRIP */}
      {/* ---------------------------------------------------- */}
      <section className="bg-gradient-to-r from-emerald-900/40 via-yellow-400/10 to-pink-900/40 border-b border-white/5 py-4 px-4 text-center">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-xs sm:text-sm font-display-grotesk text-gray-200">
          <span className="flex items-center gap-1 font-bold text-yellow-400">
            <Sparkles className="w-4 h-4" /> LESS NOISE. MORE SIGNAL.
          </span>
          <span className="hidden sm:inline text-gray-600">•</span>
          <span>Generate your official HH Goa 2026 Builder ID Card & Share to X in seconds.</span>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* MAIN TWO-COLUMN CONTAINER */}
      {/* ---------------------------------------------------- */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Controls Form (5 cols on lg) */}
        <div className="lg:col-span-5 w-full space-y-6">
          <ControlsForm
            formatMode={formatMode}
            setFormatMode={setFormatMode}
            theme={theme}
            setTheme={setTheme}
            name={name}
            setName={setName}
            role={role}
            setRole={setRole}
            title={title}
            setTitle={setTitle}
            twitterHandle={twitterHandle}
            setTwitterHandle={setTwitterHandle}
            caffeineFuel={caffeineFuel}
            setCaffeineFuel={setCaffeineFuel}
            goaLocation={goaLocation}
            setGoaLocation={setGoaLocation}
            photoUrl={photoUrl}
            setPhotoUrl={setPhotoUrl}
            photoOffset={photoOffset}
            setPhotoOffset={setPhotoOffset}
          />
        </div>

        {/* RIGHT COLUMN: Live Canvas Preview & Actions (7 cols on lg) */}
        <div className="lg:col-span-7 w-full flex flex-col items-center gap-6 sticky top-24">
          
          <div className="w-full glass-panel p-6 rounded-3xl border border-yellow-400/30 flex flex-col items-center text-center shadow-2xl">
            
            {/* Canvas Header */}
            <div className="w-full flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-xs font-mono-code font-bold tracking-wider text-yellow-400 uppercase">
                  LIVE CANVAS PREVIEW ({formatMode === 'B' ? 'BUILDER ID CARD' : 'PFP OVERLAY'})
                </h3>
              </div>
              <span className="text-[10px] font-mono-code bg-white/5 px-2.5 py-1 rounded-md text-gray-400 border border-white/10">
                2X HD CANVAS
              </span>
            </div>

            {/* Canvas Component */}
            <CanvasRenderer
              formatMode={formatMode}
              theme={theme}
              photoUrl={photoUrl}
              photoOffset={photoOffset}
              name={name}
              role={role}
              title={title}
              twitterHandle={twitterHandle}
              caffeineFuel={caffeineFuel}
              goaLocation={goaLocation}
              onCanvasReady={handleCanvasReady}
              className="w-full my-2"
            />

            {/* Quick Action Buttons Below Canvas */}
            <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              
              <button
                type="button"
                onClick={() => setIsShareModalOpen(true)}
                className="py-3.5 px-5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-black font-display-grotesk font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-yellow-400/20 hover:scale-[1.02] transition-all"
              >
                <Share2 className="w-4 h-4 text-black" />
                Share & Download HD
              </button>

              <button
                type="button"
                onClick={() => setIsShareModalOpen(true)}
                className="py-3.5 px-5 rounded-2xl bg-pink-600 hover:bg-pink-500 text-white font-display-grotesk font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-pink-600/20 hover:scale-[1.02] transition-all"
              >
                <XTwitterIcon className="w-4 h-4" />
                Share to X (#FrameInGoa)
              </button>

            </div>

            <p className="text-xs font-mono-code text-gray-400 mt-4 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              100% Client-side canvas generation · Zero signup gate · Instant export
            </p>

          </div>

        </div>

      </main>

      {/* ---------------------------------------------------- */}
      {/* FOOTER */}
      {/* ---------------------------------------------------- */}
      <footer className="border-t border-white/10 bg-black/60 py-6 px-4 text-center mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-gray-400">
          <div className="flex items-center gap-2">
            <span>© 2026 HH-GOA. All rights reserved.</span>
            <span>·</span>
            <span className="text-yellow-400">2:47 PM STUDIO</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://hhgoa.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-yellow-400 transition-all flex items-center gap-1"
            >
              HH Goa Official ↗
            </a>
            <a
              href="https://x.com/247pmstudio"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-400 transition-all flex items-center gap-1"
            >
              @247pmstudio ↗
            </a>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------- */}
      {/* SHARE MODAL DIALOG */}
      {/* ---------------------------------------------------- */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        canvasRef={rawCanvasRef}
        name={name}
        title={title}
        role={role}
        formatMode={formatMode}
      />

    </div>
  );
}
