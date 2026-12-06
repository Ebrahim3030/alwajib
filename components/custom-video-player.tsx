'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import MuxPlayer from '@mux/mux-player-react'
import {
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react'

interface CustomVideoPlayerProps {
  url: string
  title: string
  playbackId?: string | null
  onEnded?: () => void
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '')
    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1)
      return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : null
    }
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        return `https://www.youtube.com${parsed.pathname}?rel=0&modestbranding=1`
      }
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2]
        return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : null
      }
      const v = parsed.searchParams.get('v')
      return v ? `https://www.youtube.com/embed/${v}?rel=0&modestbranding=1` : null
    }
    return null
  } catch {
    return null
  }
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2]

export function CustomVideoPlayer({ url, title, playbackId, onEnded }: CustomVideoPlayerProps) {
  const youtubeEmbed = useMemo(() => getYouTubeEmbedUrl(url), [url])

  const containerRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)

  useEffect(() => {
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)
  }, [url])

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange)
  }, [])

  if (youtubeEmbed) {
    return (
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: '#0B1220', border: '1px solid var(--bg-line)' }}
      >
        <div
          className="px-4 py-2.5 flex items-center justify-between text-xs font-bold"
          style={{ background: 'var(--bg-1)', borderBottom: '1px solid var(--bg-line)', color: 'var(--fg-2)' }}
        >
          <span className="truncate">{title}</span>
          <span className="mj-pill mj-pill-amber">فيديو تعليمي</span>
        </div>
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={youtubeEmbed}
            title={title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    )
  }

  if (playbackId) {
    return (
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: '#0B1220', border: '1px solid var(--bg-line)' }}
      >
        <div
          className="px-4 py-2.5 flex items-center justify-between text-xs font-bold"
          style={{ background: 'var(--bg-1)', borderBottom: '1px solid var(--bg-line)', color: 'var(--fg-2)' }}
        >
          <span className="truncate">{title}</span>
          <span className="mj-pill mj-pill-amber">مشغل الفيديو</span>
        </div>
        <div className="relative aspect-video w-full">
          <MuxPlayer
            title={title}
            playbackId={playbackId}
            accentColor="#FFC83D"
            onEnded={onEnded}
            className="w-full h-full"
          />
        </div>
      </div>
    )
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }

  const skip = (delta: number) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + delta))
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current
    if (!v) return
    const val = Number(e.target.value)
    v.currentTime = val
    setCurrentTime(val)
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setIsMuted(v.muted)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current
    if (!v) return
    const val = Number(e.target.value)
    v.volume = val
    v.muted = val === 0
    setVolume(val)
    setIsMuted(val === 0)
  }

  const cycleSpeed = () => {
    const v = videoRef.current
    if (!v) return
    const nextIdx = (SPEED_OPTIONS.indexOf(playbackRate) + 1) % SPEED_OPTIONS.length
    const nextRate = SPEED_OPTIONS[nextIdx]
    v.playbackRate = nextRate
    setPlaybackRate(nextRate)
  }

  const toggleFullscreen = () => {
    const el = containerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }

  const togglePiP = async () => {
    const v = videoRef.current
    if (!v) return
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture()
      } else if (v.requestPictureInPicture) {
        await v.requestPictureInPicture()
      }
    } catch {
      // Ignore unsupported PiP
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.code === 'Space') {
      e.preventDefault()
      togglePlay()
    } else if (e.code === 'ArrowRight') {
      skip(10)
    } else if (e.code === 'ArrowLeft') {
      skip(-10)
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMute()
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen()
    }
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => isPlaying && setShowControls(false)}
      className="relative rounded-2xl overflow-hidden outline-none select-none group"
      style={{ background: '#070D19', border: '1px solid var(--bg-line)' }}
    >
      {/* Top bar */}
      <div
        className="px-4 py-2.5 flex items-center justify-between text-xs font-bold"
        style={{ background: 'var(--bg-1)', borderBottom: '1px solid var(--bg-line)', color: 'var(--fg-2)' }}
      >
        <span className="truncate">{title}</span>
        <span className="mj-pill mj-pill-amber">مشغل الواجب</span>
      </div>

      {/* Video surface */}
      <div className="relative aspect-video w-full bg-black cursor-pointer" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={url}
          playsInline
          className="w-full h-full object-contain"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => {
            setIsPlaying(false)
            onEnded?.()
          }}
        />

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-opacity">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center shadow-xl transition-transform hover:scale-105"
              style={{ background: 'var(--brand-amber)', color: '#1A2440' }}
            >
              <Play size={28} fill="#1A2440" />
            </div>
          </div>
        )}
      </div>

      {/* Custom Controls Bar */}
      <div
        className={`px-4 py-3 transition-opacity duration-200 ${showControls || !isPlaying ? 'opacity-100' : 'opacity-0'}`}
        style={{ background: 'linear-gradient(180deg, rgba(14,22,38,0.92) 0%, #0E1626 100%)' }}
        dir="ltr"
      >
        {/* Seek bar */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[11px] font-mono text-slate-300 w-12 text-right">
            {formatTime(currentTime)}
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek"
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #FFC83D ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
              }}
            />
          </div>
          <span className="text-[11px] font-mono text-slate-400 w-12">
            {formatTime(duration)}
          </span>
        </div>

        {/* Control buttons */}
        <div className="flex items-center justify-between gap-2 text-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label={isPlaying ? 'إيقاف' : 'تشغيل'}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

            <button
              type="button"
              onClick={() => skip(-10)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1 text-xs"
              title="ترجيع 10 ثواني"
            >
              <RotateCcw size={16} />
              <span className="text-[10px] font-bold">10</span>
            </button>

            <button
              type="button"
              onClick={() => skip(10)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1 text-xs"
              title="تقديم 10 ثواني"
            >
              <span className="text-[10px] font-bold">10</span>
              <RotateCw size={16} />
            </button>

            <div className="flex items-center gap-1.5 ml-1">
              <button
                type="button"
                onClick={toggleMute}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                aria-label="كتم الصوت"
              >
                {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 hidden sm:block accent-amber-400 cursor-pointer"
                aria-label="مستوى الصوت"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={cycleSpeed}
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 transition-colors"
              title="سرعة التشغيل"
            >
              {playbackRate}x
            </button>
            <button
              type="button"
              onClick={togglePiP}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors hidden sm:inline-flex"
              title="صورة داخل صورة"
            >
              <PictureInPicture2 size={17} />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              title="ملء الشاشة"
            >
              {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
