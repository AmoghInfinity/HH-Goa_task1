import React, { useEffect, useState } from 'react';
import { Download, Copy, Check, X, Sparkles, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

const XTwitterIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function ShareModal({
  isOpen,
  onClose,
  canvasRef,
  name,
  title,
  role,
  formatMode
}) {
  const [copied, setCopied] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState(null);

  const captionText = `Just generated my official HH Goa 2026 ${
    formatMode === 'B' ? 'Builder ID Card' : 'PFP Frame'
  }! 🏝️⚡

Builder: ${name || 'Builder Pro'}
Role: ${role}
Class: ${title}

Ready to ship at Hacker House Goa! @hhgoa @247pmstudio

#FrameInGoa #HHGoa2026`;

  useEffect(() => {
    if (isOpen && canvasRef?.current) {
      try {
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setPreviewDataUrl(dataUrl);

        // Trigger Confetti Celebration!
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFE600', '#FF0066', '#00F0FF', '#0C3B2E']
        });
      } catch (err) {
        console.error('Canvas preview generation error:', err);
      }
    }

    // Escape Key Listener to close modal
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, canvasRef, name, title, role, formatMode, onClose]);

  if (!isOpen) return null;

  // 1. Direct HD PNG Download Function
  const handleDownload = () => {
    let dataUrl = previewDataUrl;
    if (canvasRef?.current) {
      dataUrl = canvasRef.current.toDataURL('image/png');
    }
    if (!dataUrl) return;

    const link = document.createElement('a');
    const filename = `HH_Goa_2026_${(name || 'Builder').trim().replace(/\s+/g, '_')}_ID.png`;
    link.download = filename;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 2. Copy Tweet Caption
  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(captionText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Copy caption failed:', err);
    }
  };

  // 3. Share to X (Twitter Intent)
  const handleShareToX = () => {
    // Auto-trigger image download so user has the PNG ready to attach
    handleDownload();

    const encodedText = encodeURIComponent(captionText);
    const twitterIntentUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
    window.open(twitterIntentUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md sm:max-w-lg bg-[#0A0F0D] border border-yellow-400/40 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 text-left my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Top Header & Prominent Close Button */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 border border-yellow-400/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-display-grotesk font-bold text-white">
                Graphic Ready to Download!
              </h2>
              <p className="text-xs font-mono-code text-yellow-400">
                #FrameInGoa · HH Goa 2026
              </p>
            </div>
          </div>

          {/* Prominent High-Contrast Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-full bg-white/10 hover:bg-yellow-400 text-yellow-400 hover:text-black font-bold transition-all border border-yellow-400/30 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Preview Container */}
        {previewDataUrl && (
          <div className="flex flex-col items-center p-3 bg-black/70 rounded-2xl border border-white/10">
            <img
              src={previewDataUrl}
              alt="Generated ID Card"
              className="max-h-[240px] sm:max-h-[300px] w-auto rounded-xl shadow-xl border border-yellow-400/30 object-contain"
            />
          </div>
        )}

        {/* Tweet Pre-filled Caption Box */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono-code text-gray-300">
            <span>Pre-filled Tweet Caption</span>
            <button
              type="button"
              onClick={handleCopyCaption}
              className="text-xs text-yellow-400 hover:underline flex items-center gap-1 font-mono-code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied to Clipboard!' : 'Copy Caption'}
            </button>
          </div>
          <div className="p-3 bg-black/90 border border-white/15 rounded-xl text-xs font-mono-code text-gray-200 whitespace-pre-line leading-relaxed max-h-36 overflow-y-auto">
            {captionText}
          </div>
        </div>

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Download Button */}
          <button
            type="button"
            onClick={handleDownload}
            className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-display-grotesk font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-white" />
            Download HD Image
          </button>

          {/* Share to X Button */}
          <button
            type="button"
            onClick={handleShareToX}
            className="w-full py-3.5 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-black font-display-grotesk font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-yellow-400/30 transition-all cursor-pointer"
          >
            <XTwitterIcon className="w-4 h-4 text-black" />
            Share to X (#FrameInGoa)
          </button>
        </div>

        {/* Close & Return Button */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-mono-code text-xs flex items-center justify-center gap-2 border border-white/10 transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Done & Back to Editor
        </button>

      </div>
    </div>
  );
}
