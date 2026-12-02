/**
 * Studio-Grade Canvas Video Recording & MP4/WebM Export Engine
 * Renders multi-scene vertical (9:16) and landscape (16:9) videos
 * with aspect-locked cover media, Ken Burns pan/zoom, crossfades,
 * word-by-word kinetic subtitles, ambient chord synthesis, and studio TTS voiceover.
 */

import { ShortsStoryboard, ShortsScene } from '../types';
import { isVideoMediaUrl, toSafeCanvasMediaUrl } from './motionStudio';

export interface RenderVideoOptions {
  storyboard: ShortsStoryboard;
  backdropUrl?: string;
  aspectRatio?: '9:16' | '16:9';
  colorGrading?: 'natural' | 'gold_monolith' | 'cyber_matrix' | 'high_contrast' | 'noir';
  particlesEnabled?: boolean;
  cinematicBars?: boolean;
  voiceoverAudioUrl?: string | null;
  onProgress?: (progress: number, statusText: string) => void;
}

interface LoadedSceneMedia {
  video?: HTMLVideoElement;
  image?: HTMLImageElement;
}

function drawCoverMedia(
  ctx: CanvasRenderingContext2D,
  media: HTMLVideoElement | HTMLImageElement,
  canvasW: number,
  canvasH: number,
  zoomScale = 1.0,
  panX = 0,
  panY = 0
) {
  const srcW = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
  const srcH = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
  if (!srcW || !srcH) return;

  const baseScale = Math.max(canvasW / srcW, canvasH / srcH);
  const finalScale = baseScale * zoomScale;
  const drawW = srcW * finalScale;
  const drawH = srcH * finalScale;
  const x = (canvasW - drawW) / 2 + panX;
  const y = (canvasH - drawH) / 2 + panY;

  ctx.drawImage(media, x, y, drawW, drawH);
}

async function loadMediaAsset(rawUrl: string): Promise<LoadedSceneMedia> {
  const safeUrl = toSafeCanvasMediaUrl(rawUrl);
  if (!safeUrl || safeUrl === 'canvas_loop') return {};

  if (isVideoMediaUrl(safeUrl)) {
    const videoEl = document.createElement('video');
    videoEl.crossOrigin = 'anonymous';
    videoEl.src = safeUrl;
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;

    await Promise.race([
      new Promise<void>((resolve) => {
        videoEl.oncanplay = () => resolve();
        videoEl.onerror = () => resolve();
      }),
      new Promise<void>((resolve) => setTimeout(resolve, 6000))
    ]);

    try {
      await videoEl.play();
    } catch {}

    if (videoEl.readyState >= 2) {
      return { video: videoEl };
    }
    return {};
  }

  const imgEl = new Image();
  imgEl.crossOrigin = 'anonymous';
  await Promise.race([
    new Promise<void>((resolve) => {
      imgEl.onload = () => resolve();
      imgEl.onerror = () => resolve();
      imgEl.src = safeUrl;
    }),
    new Promise<void>((resolve) => setTimeout(resolve, 6000))
  ]);

  if (imgEl.complete && imgEl.naturalWidth > 0) {
    return { image: imgEl };
  }
  return {};
}

export async function renderAndExportVideo(options: RenderVideoOptions): Promise<Blob> {
  const {
    storyboard,
    backdropUrl,
    aspectRatio = '9:16',
    colorGrading = 'gold_monolith',
    particlesEnabled = true,
    cinematicBars = true,
    voiceoverAudioUrl,
    onProgress = () => {}
  } = options;

  const width = aspectRatio === '9:16' ? 720 : 1280;
  const height = aspectRatio === '9:16' ? 1280 : 720;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context not available');

  const scenes: ShortsScene[] =
    storyboard.scenes && storyboard.scenes.length > 0
      ? storyboard.scenes
      : [
          {
            id: 's1',
            title: 'THE STRATEGIC INSIGHT',
            timing: '0:00 - 0:04',
            durationSec: 4,
            voiceover: 'Launch your business in Bahrain with structured MOIC & Sijilat alignment.',
            visualCue: 'Financial Harbour reveal',
            captionHighlight: 'BAHRAIN SETUP'
          }
        ];

  onProgress(3, 'Loading high-definition scene media & studio audio...');

  // Preload distinct media per scene (with cycling studio HD defaults so multi-scene cuts stay rich)
  const fallbackPool = [
    '/images/bahrain_harbour_shorts_1793617591962.jpg',
    '/images/luxury_boardroom_office_1793617592714.jpg',
    '/images/cyber_ai_network_mesh_1793617593219.jpg',
    '/images/manama_skyline_square_1793617593135.jpg'
  ];

  const sceneUrls = scenes.map((s, idx) => {
    if (s.backgroundImage && s.backgroundImage !== 'canvas_loop') return s.backgroundImage;
    if (idx === 0 && backdropUrl && backdropUrl !== 'canvas_loop') return backdropUrl;
    if (backdropUrl && backdropUrl !== 'canvas_loop' && isVideoMediaUrl(backdropUrl)) return backdropUrl;
    return fallbackPool[idx % fallbackPool.length];
  });

  const mediaCache = new Map<string, LoadedSceneMedia>();
  for (const u of new Set(sceneUrls)) {
    const loaded = await loadMediaAsset(u);
    if (loaded.video || loaded.image) {
      mediaCache.set(u, loaded);
    }
  }

  // Ensure at least one fallback still is loaded if external clip failed
  let emergencyFallback: LoadedSceneMedia | undefined;
  if (mediaCache.size === 0) {
    emergencyFallback = await loadMediaAsset(fallbackPool[0]);
  }

  // AudioContext Setup: Ambient Pad + Optional Gemini TTS Voiceover WAV
  let audioContext: AudioContext | null = null;
  let audioDest: MediaStreamAudioDestinationNode | null = null;
  const activeOscillators: OscillatorNode[] = [];
  let voiceSource: AudioBufferSourceNode | null = null;

  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioCtx) {
      audioContext = new AudioCtx();
      if (audioContext.state === 'suspended') {
        await audioContext.resume().catch(() => {});
      }
      audioDest = audioContext.createMediaStreamDestination();

      // Warm low-pass filtered ambient chord bed (A2 + E3)
      const filter = audioContext.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, audioContext.currentTime);

      const bedGain = audioContext.createGain();
      bedGain.gain.setValueAtTime(voiceoverAudioUrl ? 0.025 : 0.055, audioContext.currentTime);

      filter.connect(bedGain);
      bedGain.connect(audioDest);

      [110, 164.81, 220].forEach((freq, idx) => {
        if (!audioContext) return;
        const osc = audioContext.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, audioContext.currentTime);
        osc.connect(filter);
        osc.start();
        activeOscillators.push(osc);
      });

      // Embed real Studio TTS Voiceover WAV directly into recorded audio stream
      if (voiceoverAudioUrl) {
        try {
          const resp = await fetch(voiceoverAudioUrl);
          const arr = await resp.arrayBuffer();
          const audioBuf = await audioContext.decodeAudioData(arr);
          voiceSource = audioContext.createBufferSource();
          voiceSource.buffer = audioBuf;
          const voiceGain = audioContext.createGain();
          voiceGain.gain.setValueAtTime(0.95, audioContext.currentTime);
          voiceSource.connect(voiceGain);
          voiceGain.connect(audioDest);
          voiceSource.start(audioContext.currentTime + 0.05);
        } catch (voiceErr) {
          console.warn('Voiceover decode skipped cleanly:', voiceErr);
        }
      }
    }
  } catch (e) {
    console.warn('AudioContext not available for video recording:', e);
  }

  const canvasStream = canvas.captureStream(30);
  if (audioDest) {
    audioDest.stream.getAudioTracks().forEach(track => canvasStream.addTrack(track));
  }

  const mimeTypes = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4'
  ];
  let selectedMime = 'video/webm';
  for (const m of mimeTypes) {
    if (MediaRecorder.isTypeSupported(m)) {
      selectedMime = m;
      break;
    }
  }

  const recordedChunks: Blob[] = [];
  const recorder = new MediaRecorder(canvasStream, {
    mimeType: selectedMime,
    videoBitsPerSecond: 5200000
  });

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) {
      recordedChunks.push(e.data);
    }
  };

  const recordingPromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      activeOscillators.forEach(osc => {
        try { osc.stop(); } catch {}
      });
      if (voiceSource) {
        try { voiceSource.stop(); } catch {}
      }
      if (audioContext && audioContext.state !== 'closed') {
        try { audioContext.close(); } catch {}
      }
      resolve(new Blob(recordedChunks, { type: selectedMime }));
    };
    recorder.onerror = (err) => reject(err);
  });

  recorder.start(100);

  const totalDurationSec = Math.max(4, scenes.reduce((sum, s) => sum + (s.durationSec || 3), 0));
  const fps = 30;
  const totalFrames = Math.round(totalDurationSec * fps);

  const particleColors =
    colorGrading === 'gold_monolith'
      ? ['#e2c06d', '#d4af37', '#fef08a', '#ffffff']
      : ['#38bdf8', '#00f2fe', '#93c5fd', '#ffffff'];

  const particles = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 1.1,
    vy: -(Math.random() * 1.8 + 0.4),
    size: Math.random() * 2.8 + 0.8,
    alpha: Math.random() * 0.65 + 0.25,
    color: particleColors[Math.floor(Math.random() * particleColors.length)]
  }));

  let lastSceneIdx = -1;
  const startWallClock = performance.now();

  for (let frame = 0; frame < totalFrames; frame++) {
    const currentTimeSec = frame / fps;

    let accumulated = 0;
    let activeScene = scenes[0];
    let sceneStart = 0;
    let sIdx = 0;

    for (let i = 0; i < scenes.length; i++) {
      const dur = scenes[i].durationSec || 3;
      if (currentTimeSec >= accumulated && currentTimeSec < accumulated + dur) {
        activeScene = scenes[i];
        sceneStart = accumulated;
        sIdx = i;
        break;
      }
      accumulated += dur;
    }

    if (sIdx !== lastSceneIdx) {
      lastSceneIdx = sIdx;
    }

    const sceneDuration = Math.max(1, activeScene.durationSec || 3);
    const sceneProgress = Math.min(1, Math.max(0, (currentTimeSec - sceneStart) / sceneDuration));
    const overallProgress = Math.min(1, currentTimeSec / totalDurationSec);

    if (frame % 15 === 0) {
      onProgress(
        Math.min(99, Math.round(5 + overallProgress * 92)),
        `Rendering Scene ${sIdx + 1}/${scenes.length}: "${activeScene.captionHighlight}" (${Math.round(currentTimeSec)}s/${Math.round(totalDurationSec)}s)`
      );
    }

    // 1. Background Clear + Aspect-Locked Ken Burns Backdrop + Crossfade Transition
    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, width, height);

    const activeMediaUrl = sceneUrls[sIdx];
    const activeAsset = mediaCache.get(activeMediaUrl) || emergencyFallback;
    const prevAsset = sIdx > 0 ? mediaCache.get(sceneUrls[sIdx - 1]) : undefined;

    const kenBurnsZoom = 1.02 + sceneProgress * 0.1;
    const kenBurnsPanX = (sIdx % 2 === 0 ? -1 : 1) * (sceneProgress - 0.5) * 28;
    const kenBurnsPanY = (sceneProgress - 0.5) * -14;

    // Crossfade previous scene during initial 0.35s of scene
    const transitionSec = currentTimeSec - sceneStart;
    if (sIdx > 0 && prevAsset && transitionSec < 0.35) {
      const fadeAlpha = transitionSec / 0.35;
      ctx.save();
      ctx.globalAlpha = 1 - fadeAlpha;
      if (prevAsset.video && prevAsset.video.readyState >= 2) {
        drawCoverMedia(ctx, prevAsset.video, width, height, 1.05, 0, 0);
      } else if (prevAsset.image) {
        drawCoverMedia(ctx, prevAsset.image, width, height, 1.1, 0, 0);
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = fadeAlpha;
      if (activeAsset?.video && activeAsset.video.readyState >= 2) {
        drawCoverMedia(ctx, activeAsset.video, width, height, 1.02, 0, 0);
      } else if (activeAsset?.image) {
        drawCoverMedia(ctx, activeAsset.image, width, height, kenBurnsZoom, kenBurnsPanX, kenBurnsPanY);
      }
      ctx.restore();
    } else if (activeAsset?.video && activeAsset.video.readyState >= 2) {
      drawCoverMedia(ctx, activeAsset.video, width, height, 1.02, 0, 0);
    } else if (activeAsset?.image) {
      drawCoverMedia(ctx, activeAsset.image, width, height, kenBurnsZoom, kenBurnsPanX, kenBurnsPanY);
    }

    // 2. Color Grading & Editorial Scrim
    ctx.save();
    if (colorGrading === 'gold_monolith') {
      ctx.fillStyle = 'rgba(212, 175, 55, 0.12)';
      ctx.fillRect(0, 0, width, height);
    } else if (colorGrading === 'cyber_matrix') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.fillRect(0, 0, width, height);
    } else if (colorGrading === 'noir') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.42)';
      ctx.fillRect(0, 0, width, height);
    }

    const scrimGrad = ctx.createLinearGradient(0, 0, 0, height);
    scrimGrad.addColorStop(0, 'rgba(5, 8, 17, 0.78)');
    scrimGrad.addColorStop(0.28, 'rgba(5, 8, 17, 0.36)');
    scrimGrad.addColorStop(0.68, 'rgba(5, 8, 17, 0.48)');
    scrimGrad.addColorStop(1, 'rgba(5, 8, 17, 0.90)');
    ctx.fillStyle = scrimGrad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    // 3. Cinema Letterbox Bars (Optional)
    if (cinematicBars) {
      const barSize = aspectRatio === '9:16' ? 54 : 38;
      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, width, barSize);
      ctx.fillRect(0, height - barSize, width, barSize);
    }

    // 4. Particles
    if (particlesEnabled) {
      ctx.save();
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Top Progress Bar
    ctx.save();
    const barMargin = 34;
    const barWidth = width - barMargin * 2;
    const barHeight = 6;
    const barY = cinematicBars ? 64 : 36;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.roundRect(barMargin, barY, barWidth, barHeight, 3);
    ctx.fill();

    ctx.fillStyle = colorGrading === 'cyber_matrix' ? '#38bdf8' : '#e2c06d';
    ctx.beginPath();
    ctx.roundRect(barMargin, barY, Math.max(8, barWidth * overallProgress), barHeight, 3);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(`${Math.floor(currentTimeSec)}s`, barMargin, barY + 24);
    const totalLabel = `${Math.round(totalDurationSec)}s`;
    ctx.fillText(totalLabel, width - barMargin - ctx.measureText(totalLabel).width, barY + 24);
    ctx.restore();

    // 6. Brand Badge
    ctx.save();
    const brandBadgeText = 'GHAZI WAZIR • BAB AL-KHALEEJ & BACK FOR BRAND';
    ctx.font = 'bold 12px sans-serif';
    const brandBadgeW = Math.min(width - 60, ctx.measureText(brandBadgeText).width + 36);
    const brandBadgeX = width / 2 - brandBadgeW / 2;
    const brandBadgeY = barY + 38;

    ctx.fillStyle = 'rgba(5, 8, 17, 0.72)';
    ctx.strokeStyle = colorGrading === 'cyber_matrix' ? 'rgba(56, 189, 248, 0.55)' : 'rgba(226, 192, 109, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(brandBadgeX, brandBadgeY, brandBadgeW, 30, 15);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = colorGrading === 'cyber_matrix' ? '#38bdf8' : '#e2c06d';
    ctx.textAlign = 'center';
    ctx.fillText(brandBadgeText, width / 2, brandBadgeY + 19);
    ctx.restore();

    // 7. Scene Pill
    ctx.save();
    const scenePill = activeScene.title.toUpperCase();
    ctx.font = '900 13px sans-serif';
    const pillW = Math.min(width - 80, ctx.measureText(scenePill).width + 38);
    const pillX = width / 2 - pillW / 2;
    const pillY = height * 0.26;

    ctx.fillStyle = 'rgba(5, 8, 17, 0.78)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, 34, 17);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.textAlign = 'center';
    ctx.fillText(scenePill, width / 2, pillY + 21);
    ctx.restore();

    // 8. Word-Synced Kinetic Subtitles
    ctx.save();
    const words = (activeScene.voiceover || '').trim().split(/\s+/).filter(Boolean);
    const activeWordIdx = Math.min(words.length - 1, Math.floor(sceneProgress * words.length));
    const fontSize = aspectRatio === '9:16' ? 34 : 38;
    ctx.font = `900 ${fontSize}px sans-serif`;
    const maxLineW = width - 110;

    interface WordToken {
      word: string;
      idx: number;
      w: number;
    }

    const lines: WordToken[][] = [];
    let currentTokens: WordToken[] = [];
    let currentLineW = 0;
    const spaceW = ctx.measureText(' ').width;

    words.forEach((w, idx) => {
      const upper = w.toUpperCase();
      const tokenW = ctx.measureText(upper).width;
      const projectedW = currentTokens.length > 0 ? currentLineW + spaceW + tokenW : tokenW;
      if (projectedW > maxLineW && currentTokens.length > 0) {
        lines.push(currentTokens);
        currentTokens = [{ word: upper, idx, w: tokenW }];
        currentLineW = tokenW;
      } else {
        currentTokens.push({ word: upper, idx, w: tokenW });
        currentLineW = projectedW;
      }
    });
    if (currentTokens.length > 0) lines.push(currentTokens);

    const lineHeight = fontSize + 14;
    const totalTextH = lines.length * lineHeight;
    let textY = height * 0.44 - totalTextH / 2;

    for (const lineTokens of lines) {
      const lineTotalW =
        lineTokens.reduce((acc, t) => acc + t.w, 0) + Math.max(0, lineTokens.length - 1) * spaceW;
      let cursorX = width / 2 - lineTotalW / 2;

      for (const token of lineTokens) {
        const isCurrentWord = token.idx === activeWordIdx;
        if (isCurrentWord) {
          ctx.save();
          ctx.fillStyle = colorGrading === 'cyber_matrix' ? 'rgba(56, 189, 248, 0.92)' : 'rgba(234, 179, 8, 0.94)';
          ctx.beginPath();
          ctx.roundRect(cursorX - 6, textY - fontSize + 4, token.w + 12, fontSize + 6, 8);
          ctx.fill();
          ctx.restore();
        }

        ctx.textAlign = 'left';
        if (!isCurrentWord) {
          ctx.lineWidth = 6;
          ctx.strokeStyle = 'rgba(0,0,0,0.88)';
          ctx.strokeText(token.word, cursorX, textY);
          ctx.fillStyle = token.idx < activeWordIdx ? '#f8fafc' : 'rgba(248, 250, 252, 0.72)';
        } else {
          ctx.fillStyle = '#050811';
        }
        ctx.fillText(token.word, cursorX, textY);
        cursorX += token.w + spaceW;
      }
      textY += lineHeight;
    }

    // 9. Pop-In Highlight Banner
    const highlightWord = (activeScene.captionHighlight || 'GHAZI WAZIR').toUpperCase();
    const bounceScale = 1 + Math.sin(sceneProgress * Math.PI) * 0.05;

    ctx.save();
    ctx.translate(width / 2, height * 0.65);
    ctx.scale(bounceScale, bounceScale);

    ctx.font = '900 25px sans-serif';
    const hlW = Math.min(width - 80, ctx.measureText(highlightWord).width + 46);
    const hlH = 50;

    ctx.fillStyle = '#e2c06d';
    ctx.shadowColor = 'rgba(226, 192, 109, 0.65)';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.roundRect(-hlW / 2, -hlH / 2, hlW, hlH, 12);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#050811';
    ctx.textAlign = 'center';
    ctx.fillText(highlightWord, 0, 8);
    ctx.restore();

    // 10. Visual Cue + Bottom URL
    ctx.textAlign = 'center';
    const cueText = `${activeScene.visualCue}`;
    ctx.font = '600 13px sans-serif';
    const cueW = Math.min(width - 80, ctx.measureText(cueText).width + 32);
    ctx.fillStyle = 'rgba(5, 8, 17, 0.72)';
    ctx.beginPath();
    ctx.roundRect(width / 2 - cueW / 2, height * 0.77, cueW, 28, 8);
    ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(cueText, width / 2, height * 0.77 + 19);

    ctx.font = 'bold 15px sans-serif';
    ctx.fillStyle = '#e2c06d';
    ctx.fillText('ghazi-wazir.vercel.app • Manama, Bahrain & Florida, USA', width / 2, height - (cinematicBars ? 64 : 36));
    ctx.restore();

    const nextTick = startWallClock + ((frame + 1) * 1000) / fps;
    const sleepMs = nextTick - performance.now();
    if (sleepMs > 0) {
      await new Promise(r => setTimeout(r, sleepMs));
    } else {
      await new Promise(r => setTimeout(r, 1));
    }
  }

  onProgress(100, 'Encoding final HD video file...');
  recorder.stop();
  return recordingPromise;
}
