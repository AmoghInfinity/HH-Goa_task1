import React, { useEffect, useRef } from 'react';

/**
 * CanvasRenderer draws the HH Goa 2026 Builder ID Card or PFP Frame.
 * Scaled at 2x resolution for ultra-crisp HD export.
 * Includes dynamic font auto-fitting and direct touch/mouse drag controls.
 */
export default function CanvasRenderer({
  formatMode = 'B', // 'B' = Builder ID Card, 'A' = PFP Overlay Frame
  theme = 'emerald', // 'emerald', 'cyber', 'sunset', 'gold'
  photoUrl = null,
  photoOffset = { x: 0, y: 0, scale: 1, rotate: 0 },
  setPhotoOffset = null,
  name = 'Alex Chen',
  role = 'Fullstack & RAG Engineer',
  title = 'Kernel Sorcerer',
  twitterHandle = '@alexchen_dev',
  caffeineFuel = 'South Indian Filter Kaapi ☕',
  goaLocation = 'Arambol Sunset Point 🌅',
  onCanvasReady = () => {},
  className = ''
}) {
  const canvasRef = useRef(null);
  const isDraggingRef = useRef(false);
  const startCoordRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dimensions based on format mode
    const width = formatMode === 'B' ? 600 : 700;
    const height = formatMode === 'B' ? 840 : 700;

    canvas.width = width * 2; // 2x resolution
    canvas.height = height * 2;
    ctx.scale(2, 2);

    // Color definitions per theme
    const themeColors = {
      emerald: {
        bgStart: '#06231B',
        bgEnd: '#0C3B2E',
        accentGold: '#FFE600',
        accentPink: '#FF0066',
        textMain: '#FFFFFF',
        textSub: '#A3D9C9',
        cardBg: '#093026',
        borderColor: '#FFE600',
        badgeBg: '#FFE600',
        badgeText: '#06231B'
      },
      cyber: {
        bgStart: '#070A0F',
        bgEnd: '#0D131D',
        accentGold: '#00F0FF',
        accentPink: '#FF0077',
        textMain: '#FFFFFF',
        textSub: '#7093B3',
        cardBg: '#121A28',
        borderColor: '#00F0FF',
        badgeBg: '#00F0FF',
        badgeText: '#070A0F'
      },
      sunset: {
        bgStart: '#1A0B16',
        bgEnd: '#2D1225',
        accentGold: '#FF0066',
        accentPink: '#FFE600',
        textMain: '#FFFFFF',
        textSub: '#F3B4CE',
        cardBg: '#3B1831',
        borderColor: '#FF0066',
        badgeBg: '#FF0066',
        badgeText: '#FFFFFF'
      },
      gold: {
        bgStart: '#0F0F12',
        bgEnd: '#181820',
        accentGold: '#F5D000',
        accentPink: '#E0AA3E',
        textMain: '#FFFFFF',
        textSub: '#C5B990',
        cardBg: '#21212B',
        borderColor: '#F5D000',
        badgeBg: '#F5D000',
        badgeText: '#0F0F12'
      }
    };

    const colors = themeColors[theme] || themeColors.emerald;

    // Draw Background
    drawBackground(ctx, width, height, colors, theme, formatMode);

    // Draw Content based on format
    if (formatMode === 'B') {
      drawBuilderIDCard(ctx, width, height, colors, theme, photoUrl, photoOffset, {
        name,
        role,
        title,
        twitterHandle,
        caffeineFuel,
        goaLocation
      });
    } else {
      drawPFPFrame(ctx, width, height, colors, theme, photoUrl, photoOffset, {
        name,
        title
      });
    }

    if (onCanvasReady) {
      onCanvasReady(canvas);
    }
  }, [formatMode, theme, photoUrl, photoOffset, name, role, title, twitterHandle, caffeineFuel, goaLocation]);

  // Touch / Mouse Drag handlers for direct photo movement on Canvas
  const handleStart = (clientX, clientY) => {
    if (!setPhotoOffset) return;
    isDraggingRef.current = true;
    startCoordRef.current = { x: clientX, y: clientY };
  };

  const handleMove = (clientX, clientY) => {
    if (!isDraggingRef.current || !setPhotoOffset) return;
    const dx = (clientX - startCoordRef.current.x) * 0.9;
    const dy = (clientY - startCoordRef.current.y) * 0.9;
    startCoordRef.current = { x: clientX, y: clientY };

    setPhotoOffset(prev => ({
      ...prev,
      x: Math.max(-160, Math.min(160, prev.x + dx)),
      y: Math.max(-160, Math.min(160, prev.y + dy))
    }));
  };

  const handleEnd = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
        onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)}
        onTouchEnd={handleEnd}
        className="w-full h-auto max-w-[340px] sm:max-w-[420px] rounded-2xl shadow-2xl border border-yellow-400/30 glass-panel cursor-grab active:cursor-grabbing touch-none transition-transform"
        style={{ aspectRatio: formatMode === 'B' ? '600/840' : '700/700' }}
      />
      <span className="text-[10px] font-mono-code text-gray-400 mt-2 flex items-center gap-1">
        👆 Drag image on canvas to adjust framing
      </span>
    </div>
  );
}

// Dynamic Font Fitting Helper
function drawFittedText(ctx, text, x, y, maxWidth, maxFontSize, fontStyle, color, align = 'center') {
  if (!text) return;
  ctx.save();
  let fontSize = maxFontSize;
  ctx.font = `${fontStyle} ${fontSize}px Space Grotesk, sans-serif`;
  while (ctx.measureText(text).width > maxWidth && fontSize > 9) {
    fontSize -= 0.5;
    ctx.font = `${fontStyle} ${fontSize}px Space Grotesk, sans-serif`;
  }
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawFittedMonoText(ctx, text, x, y, maxWidth, maxFontSize, fontStyle, color, align = 'left') {
  if (!text) return;
  ctx.save();
  let fontSize = maxFontSize;
  ctx.font = `${fontStyle} ${fontSize}px JetBrains Mono, monospace`;
  while (ctx.measureText(text).width > maxWidth && fontSize > 8) {
    fontSize -= 0.5;
    ctx.font = `${fontStyle} ${fontSize}px JetBrains Mono, monospace`;
  }
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// Background Renderer
function drawBackground(ctx, w, h, colors, theme, formatMode) {
  // Base Gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, colors.bgStart);
  grad.addColorStop(1, colors.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Background Pattern / Wave Artwork for HH Goa Vibe
  ctx.save();
  if (theme === 'emerald' || theme === 'gold') {
    const centerX = w / 2;
    const centerY = formatMode === 'B' ? 180 : 350;

    // Sun Circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
    ctx.fillStyle = colors.accentGold + '1F';
    ctx.fill();

    // Sun Ray Lines
    ctx.strokeStyle = colors.accentGold + '15';
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) {
      const angle = (i * Math.PI) / 8;
      ctx.beginPath();
      ctx.moveTo(centerX + Math.cos(angle) * 85, centerY + Math.sin(angle) * 85);
      ctx.lineTo(centerX + Math.cos(angle) * 220, centerY + Math.sin(angle) * 220);
      ctx.stroke();
    }
  } else if (theme === 'cyber') {
    // Cyber Grid lines
    ctx.strokeStyle = '#00F0FF12';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else if (theme === 'sunset') {
    // Diagonal bold stripes
    ctx.strokeStyle = '#FF006615';
    ctx.lineWidth = 8;
    for (let i = -w; i < w * 2; i += 30) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Outer Border Ring
  ctx.strokeStyle = colors.borderColor + '40';
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, w - 24, h - 24);
}

// FORMAT B: Builder ID Card Renderer
function drawBuilderIDCard(ctx, w, h, colors, theme, photoUrl, photoOffset, data) {
  // HEADER SECTION
  ctx.save();
  ctx.strokeStyle = colors.borderColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Top Header Banner
  ctx.fillStyle = colors.accentGold;
  ctx.fillRect(20, 20, w - 40, 6);

  // "HACKER HOUSE" Main Header
  ctx.font = '900 26px Cinzel, serif';
  ctx.fillStyle = colors.accentGold;
  ctx.textAlign = 'left';
  ctx.fillText('HACKER HOUSE', 36, 62);

  // Devanagari Sticker Tag ("गौवा")
  ctx.save();
  ctx.font = '700 20px Tiro Devanagari Sanskrit, serif';
  const hackerHouseWidth = ctx.measureText('HACKER HOUSE').width;
  const devTextWidth = ctx.measureText('गौवा').width;
  const stickerX = 36 + hackerHouseWidth + 10;
  
  ctx.fillStyle = colors.accentPink;
  ctx.fillRect(stickerX - 2, 40, devTextWidth + 10, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('गौवा', stickerX + 3, 58);
  ctx.restore();

  // Monospace Meta Info Line
  ctx.font = '700 11px JetBrains Mono, monospace';
  ctx.fillStyle = colors.textSub;
  ctx.fillText('GOA, INDIA  ·  28 – 31 OCT 2026', 36, 82);

  // Right Side Studio Tag
  ctx.textAlign = 'right';
  ctx.fillText('2:47 PM STUDIO', w - 36, 82);
  ctx.restore();

  // Separator Line
  ctx.strokeStyle = colors.borderColor + '30';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(36, 95);
  ctx.lineTo(w - 36, 95);
  ctx.stroke();

  // PHOTO CONTAINER & CLIPPED USER PHOTO
  const photoW = 240;
  const photoH = 260;
  const photoX = (w - photoW) / 2;
  const photoY = 115;

  ctx.save();
  ctx.fillStyle = colors.cardBg;
  ctx.fillRect(photoX, photoY, photoW, photoH);

  ctx.strokeStyle = colors.borderColor;
  ctx.lineWidth = 3;
  ctx.strokeRect(photoX, photoY, photoW, photoH);

  // Clip area for photo
  ctx.beginPath();
  ctx.rect(photoX, photoY, photoW, photoH);
  ctx.clip();

  if (photoUrl && photoUrl.imgObj) {
    const img = photoUrl.imgObj;
    ctx.save();
    const centerX = photoX + photoW / 2 + photoOffset.x;
    const centerY = photoY + photoH / 2 + photoOffset.y;
    ctx.translate(centerX, centerY);
    ctx.rotate((photoOffset.rotate * Math.PI) / 180);
    ctx.scale(photoOffset.scale, photoOffset.scale);

    const imgAspect = img.width / img.height;
    const boxAspect = photoW / photoH;
    let drawW, drawH;
    if (imgAspect > boxAspect) {
      drawH = photoH;
      drawW = photoH * imgAspect;
    } else {
      drawW = photoW;
      drawH = photoW / imgAspect;
    }

    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    // Default Stylized Avatar Silhouette
    ctx.fillStyle = colors.bgStart;
    ctx.fillRect(photoX, photoY, photoW, photoH);

    ctx.fillStyle = colors.accentGold + '40';
    ctx.beginPath();
    ctx.arc(photoX + photoW / 2, photoY + photoH / 2 - 25, 45, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(photoX + photoW / 2, photoY + photoH / 2 + 80, 75, Math.PI, 0);
    ctx.fill();

    ctx.font = '600 13px JetBrains Mono, monospace';
    ctx.fillStyle = colors.accentGold;
    ctx.textAlign = 'center';
    ctx.fillText('📷 UPLOAD YOUR PHOTO', photoX + photoW / 2, photoY + photoH / 2 + 10);
  }
  ctx.restore();

  // "VERIFIED BUILDER" Holographic Badge on Photo Corner
  ctx.save();
  ctx.fillStyle = colors.badgeBg;
  ctx.fillRect(photoX + 8, photoY + 8, 128, 22);
  ctx.fillStyle = colors.badgeText;
  ctx.font = '800 10px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('✓ VERIFIED BUILDER', photoX + 72, photoY + 23);
  ctx.restore();

  // BUILDER INFO SECTION (DYNAMICALLY FITTED TEXT)
  const infoY = photoY + photoH + 28;

  // Builder Name (Auto-fitted font)
  drawFittedText(
    ctx,
    (data.name || 'ANONYMOUS BUILDER').toUpperCase(),
    w / 2,
    infoY,
    w - 80,
    28,
    '700',
    colors.textMain,
    'center'
  );

  // Generated Builder Title Pill
  const rawTitle = (data.title || 'KERNEL SORCERER').toUpperCase();
  const titleText = `✦ ${rawTitle} ✦`;
  
  ctx.save();
  ctx.font = '700 12px JetBrains Mono, monospace';
  let titleMeasuredW = ctx.measureText(titleText).width + 24;
  let maxPillW = w - 80;
  let titlePillW = Math.min(titleMeasuredW, maxPillW);
  const titlePillX = (w - titlePillW) / 2;
  const titlePillY = infoY + 12;

  ctx.fillStyle = colors.accentPink + '25';
  ctx.fillRect(titlePillX, titlePillY, titlePillW, 24);
  ctx.strokeStyle = colors.accentPink;
  ctx.lineWidth = 1;
  ctx.strokeRect(titlePillX, titlePillY, titlePillW, 24);

  drawFittedMonoText(
    ctx,
    titleText,
    w / 2,
    titlePillY + 16,
    titlePillW - 16,
    12,
    '700',
    colors.accentPink,
    'center'
  );
  ctx.restore();

  // Details Box Container
  const boxY = infoY + 52;
  const boxW = w - 72;
  const boxH = 140;
  const boxX = 36;

  ctx.save();
  ctx.fillStyle = colors.cardBg + 'AA';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = colors.borderColor + '40';
  ctx.lineWidth = 1;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  // Detail Row 1: STACK / ROLE
  ctx.font = '700 10px JetBrains Mono, monospace';
  ctx.fillStyle = colors.accentGold;
  ctx.textAlign = 'left';
  ctx.fillText('STACK / ROLE:', boxX + 16, boxY + 26);
  drawFittedMonoText(ctx, data.role || 'Fullstack & RAG Engineer', boxX + 115, boxY + 26, boxW - 130, 12, '600', colors.textMain, 'left');

  // Detail Row 2: TWITTER / HANDLE
  ctx.font = '700 10px JetBrains Mono, monospace';
  ctx.fillStyle = colors.accentGold;
  ctx.fillText('X / HANDLE:', boxX + 16, boxY + 56);
  drawFittedMonoText(ctx, data.twitterHandle || '@builder_goa', boxX + 115, boxY + 56, boxW - 130, 12, '600', colors.accentPink, 'left');

  // Detail Row 3: CAFFEINE FUEL
  ctx.font = '700 10px JetBrains Mono, monospace';
  ctx.fillStyle = colors.accentGold;
  ctx.fillText('FUEL SOURCE:', boxX + 16, boxY + 86);
  drawFittedMonoText(ctx, data.caffeineFuel || 'Filter Kaapi ☕', boxX + 115, boxY + 86, boxW - 130, 12, '600', colors.textMain, 'left');

  // Detail Row 4: GOA BASE
  ctx.font = '700 10px JetBrains Mono, monospace';
  ctx.fillStyle = colors.accentGold;
  ctx.fillText('GOA SPOT:', boxX + 16, boxY + 116);
  drawFittedMonoText(ctx, data.goaLocation || 'Arambol Beach 🌅', boxX + 115, boxY + 116, boxW - 130, 12, '600', colors.textSub, 'left');
  ctx.restore();

  // FOOTER & BARCODE / STAMP SECTION
  const footerY = h - 75;

  ctx.save();
  ctx.fillStyle = colors.textMain;
  const barcodeX = 36;
  const barcodeY = footerY;
  const barWidths = [2, 4, 1, 3, 5, 2, 1, 4, 2, 6, 1, 3, 2, 4, 1, 3, 5, 2, 1, 4, 2];
  let currentX = barcodeX;
  for (let wBar of barWidths) {
    ctx.fillRect(currentX, barcodeY, wBar, 32);
    currentX += wBar + 2;
  }

  ctx.font = '700 9px JetBrains Mono, monospace';
  ctx.fillStyle = colors.textSub;
  ctx.fillText('ID: HH2026-B8492', barcodeX, barcodeY + 44);

  ctx.textAlign = 'right';
  ctx.font = '800 13px Space Grotesk, sans-serif';
  ctx.fillStyle = colors.accentGold;
  ctx.fillText('#FrameInGoa', w - 36, footerY + 16);

  ctx.font = '700 10px JetBrains Mono, monospace';
  ctx.fillStyle = colors.accentPink;
  ctx.fillText('STATUS: SHIPPED & READY', w - 36, footerY + 34);

  ctx.restore();
}

// FORMAT A: PFP Profile Frame Overlay Renderer
function drawPFPFrame(ctx, w, h, colors, theme, photoUrl, photoOffset, data) {
  ctx.save();

  const centerX = w / 2;
  const centerY = h / 2;
  const radius = 280;

  ctx.fillStyle = colors.cardBg;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.clip();

  if (photoUrl && photoUrl.imgObj) {
    const img = photoUrl.imgObj;
    ctx.save();
    ctx.translate(centerX + photoOffset.x, centerY + photoOffset.y);
    ctx.rotate((photoOffset.rotate * Math.PI) / 180);
    ctx.scale(photoOffset.scale, photoOffset.scale);

    const imgAspect = img.width / img.height;
    let drawW = radius * 2;
    let drawH = radius * 2;
    if (imgAspect > 1) {
      drawW = drawH * imgAspect;
    } else {
      drawH = drawW / imgAspect;
    }

    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    ctx.fillStyle = colors.accentGold + '30';
    ctx.beginPath();
    ctx.arc(centerX, centerY - 30, 75, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerX, centerY + 160, 140, Math.PI, 0);
    ctx.fill();

    ctx.font = '700 16px JetBrains Mono, monospace';
    ctx.fillStyle = colors.accentGold;
    ctx.textAlign = 'center';
    ctx.fillText('📷 UPLOAD YOUR PHOTO', centerX, centerY + 20);
  }
  ctx.restore();

  // OVERLAY FRAME RINGS
  ctx.strokeStyle = colors.accentGold;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = colors.accentPink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius - 8, 0, Math.PI * 2);
  ctx.stroke();

  // Top Curved Header Badge
  ctx.save();
  ctx.fillStyle = colors.accentGold;
  ctx.fillRect(centerX - 130, 20, 260, 36);
  ctx.fillStyle = colors.badgeText;
  ctx.font = '900 16px Cinzel, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HH GOA 2026', centerX, 44);
  ctx.restore();

  // Bottom Badge Pill
  ctx.save();
  ctx.fillStyle = colors.badgeBg;
  ctx.fillRect(centerX - 170, h - 80, 340, 48);
  ctx.strokeStyle = colors.accentPink;
  ctx.lineWidth = 2;
  ctx.strokeRect(centerX - 170, h - 80, 340, 48);

  drawFittedText(
    ctx,
    (data.name || 'HH GOA BUILDER').toUpperCase(),
    centerX,
    h - 56,
    300,
    16,
    '700',
    colors.badgeText,
    'center'
  );

  ctx.font = '700 11px JetBrains Mono, monospace';
  ctx.fillStyle = colors.badgeText;
  ctx.textAlign = 'center';
  ctx.fillText('#FrameInGoa  ·  28-31 OCT 2026', centerX, h - 40);
  ctx.restore();

  ctx.restore();
}
