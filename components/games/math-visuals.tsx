'use client'

import { useEffect, useState } from 'react'
import { VisualSpec, toArabicDigits } from '@/lib/games/grade1-term2-math'

interface MathVisualProps {
  visual: VisualSpec
  showHint?: boolean
  answered?: boolean
}

function RiyalNote({ value }: { value: 10 | 5 | 2 | 1 }) {
  if (value === 10 || value === 5) {
    const isTen = value === 10
    return (
      <div
        className="px-4 py-2.5 rounded-xl font-extrabold text-sm flex items-center gap-2 shadow-sm select-none"
        style={{
          background: isTen
            ? 'linear-gradient(135deg, #9A6B2F 0%, #C89248 100%)'
            : 'linear-gradient(135deg, #5B3C88 0%, #8661C1 100%)',
          color: '#FFFFFF',
          border: '1.5px solid rgba(255,255,255,0.28)',
          minWidth: 106,
          justifyContent: 'space-between',
        }}
      >
        <span className="text-base">{toArabicDigits(value)}</span>
        <span className="text-[11px] opacity-90">ريالات</span>
      </div>
    )
  }

  return (
    <div
      className="w-12 h-12 rounded-full flex flex-col items-center justify-center font-extrabold shadow-sm select-none"
      style={{
        background:
          value === 2
            ? 'radial-gradient(circle at 30% 30%, #E2E8F0 0%, #94A3B8 65%, #CBD5E1 100%)'
            : 'radial-gradient(circle at 30% 30%, #FDE68A 0%, #D97706 100%)',
        color: '#1A2440',
        border: value === 2 ? '3px solid #F59E0B' : '2.5px solid #FEF3C7',
      }}
    >
      <span className="text-sm leading-none">{toArabicDigits(value)}</span>
      <span className="text-[9px] leading-none mt-0.5">ريال</span>
    </div>
  )
}

function ShapeSvg({ type, size = 46 }: { type: 'circle' | 'triangle' | 'square'; size?: number }) {
  if (type === 'circle') {
    return (
      <svg width={size} height={size} viewBox="0 0 60 60">
        <circle cx="30" cy="30" r="24" fill="#FB923C" stroke="#FFF7ED" strokeWidth="3" />
      </svg>
    )
  }
  if (type === 'triangle') {
    return (
      <svg width={size} height={size} viewBox="0 0 60 60">
        <polygon points="30,6 54,52 6,52" fill="#2FCB8E" stroke="#ECFDF5" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 60 60">
      <rect x="8" y="8" width="44" height="44" rx="6" fill="#5BA8FF" stroke="#EFF6FF" strokeWidth="3" />
    </svg>
  )
}

export function MathVisual({ visual, showHint, answered }: MathVisualProps) {
  const [crossed, setCrossed] = useState<Set<number>>(new Set())

  useEffect(() => {
    setCrossed(new Set())
  }, [visual])

  if (visual.kind === 'cross-out') {
    const autoCrossed = answered ? visual.remove : 0
    const toggleItem = (idx: number) => {
      if (answered) return
      setCrossed((prev) => {
        const next = new Set(prev)
        if (next.has(idx)) next.delete(idx)
        else next.add(idx)
        return next
      })
    }
    const remaining = Math.max(0, visual.total - (answered ? autoCrossed : crossed.size))

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {Array.from({ length: visual.total }).map((_, idx) => {
            const isCrossed = answered ? idx >= visual.total - autoCrossed : crossed.has(idx)
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleItem(idx)}
                className="relative w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform active:scale-95"
                style={{
                  background: isCrossed ? 'rgba(229,82,75,0.14)' : 'var(--bg-1)',
                  border: `1.5px solid ${isCrossed ? '#E5524B' : 'var(--bg-line)'}`,
                  opacity: isCrossed ? 0.65 : 1,
                }}
                title="اضغط للشطب"
              >
                <span>{visual.emoji}</span>
                {isCrossed && (
                  <span
                    className="absolute inset-0 flex items-center justify-center text-2xl font-black pointer-events-none"
                    style={{ color: '#EF4444' }}
                  >
                    ✕
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <div className="text-center text-xs font-bold" style={{ color: 'var(--fg-3)' }}>
          اضغط على الأشكال لشطبها ({toArabicDigits(remaining)} {visual.label} متبقية الآن)
        </div>
      </div>
    )
  }

  if (visual.kind === 'combine') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div
          className="px-4 py-3 rounded-2xl flex flex-wrap gap-1.5 justify-center"
          style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
        >
          {Array.from({ length: visual.first }).map((_, i) => (
            <span key={i} className="text-2xl">
              {visual.emoji}
            </span>
          ))}
        </div>
        <span className="text-2xl font-black" style={{ color: 'var(--brand-amber)' }}>
          +
        </span>
        <div
          className="px-4 py-3 rounded-2xl flex flex-wrap gap-1.5 justify-center"
          style={{ background: 'var(--bg-1)', border: '1px solid rgba(47,203,142,0.45)' }}
        >
          {Array.from({ length: visual.second }).map((_, i) => (
            <span key={i} className="text-2xl">
              {visual.emoji}
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (visual.kind === 'number-line') {
    const nums = Array.from({ length: visual.max - visual.min + 1 }, (_, i) => visual.min + i)
    const target = visual.op === 'add' ? visual.start + visual.step : visual.start - visual.step
    const highlightStep = Boolean(showHint || answered)

    return (
      <div className="space-y-3 overflow-x-auto pb-1" dir="ltr">
        <div className="min-w-[460px] px-4 py-5 rounded-2xl" style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}>
          <div className="flex items-center justify-between relative">
            <div
              className="absolute left-4 right-4 top-4 h-1 rounded-full"
              style={{ background: 'var(--bg-line)' }}
            />
            {nums.map((n) => {
              const isStart = n === visual.start
              const isTarget = highlightStep && n === target
              const inPath =
                highlightStep &&
                ((visual.op === 'add' && n > visual.start && n <= target) ||
                  (visual.op === 'sub' && n < visual.start && n >= target))

              return (
                <div key={n} className="relative z-10 flex flex-col items-center gap-1.5">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-extrabold transition-all"
                    style={{
                      background: isTarget
                        ? 'var(--brand-mint)'
                        : isStart
                          ? 'var(--brand-amber)'
                          : inPath
                            ? 'rgba(255,200,61,0.28)'
                            : 'var(--bg-2)',
                      color: isTarget || isStart ? '#1A2440' : 'var(--fg-1)',
                      border: `1.5px solid ${isTarget ? 'var(--brand-mint)' : isStart ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                    }}
                  >
                    {toArabicDigits(n)}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="text-center text-xs font-bold mt-3" dir="rtl" style={{ color: 'var(--fg-3)' }}>
            البداية عند {toArabicDigits(visual.start)} · {visual.op === 'add' ? 'اقفز للأمام' : 'ارجع للخلف'} {toArabicDigits(visual.step)} خطوات
          </div>
        </div>
      </div>
    )
  }

  if (visual.kind === 'part-whole') {
    const missing = visual.whole - visual.knownPart
    return (
      <div
        className="max-w-xs mx-auto rounded-2xl overflow-hidden text-center"
        style={{ border: '1.5px solid var(--bg-line)', background: 'var(--bg-1)' }}
      >
        <div className="grid grid-cols-2" style={{ borderBottom: '1.5px solid var(--bg-line)' }}>
          <div className="p-3" style={{ borderLeft: '1.5px solid var(--bg-line)' }}>
            <div className="text-xs font-bold mb-1" style={{ color: 'var(--brand-amber)' }}>
              جزء
            </div>
            <div className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
              {answered ? toArabicDigits(missing) : '؟'}
            </div>
          </div>
          <div className="p-3">
            <div className="text-xs font-bold mb-1" style={{ color: 'var(--brand-mint)' }}>
              جزء
            </div>
            <div className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
              {toArabicDigits(visual.knownPart)}
            </div>
          </div>
        </div>
        <div className="p-3" style={{ background: 'rgba(91,168,255,0.14)' }}>
          <div className="text-xs font-bold mb-0.5" style={{ color: '#5BA8FF' }}>
            الكل
          </div>
          <div className="text-2xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
            {toArabicDigits(visual.whole)}
          </div>
        </div>
      </div>
    )
  }

  if (visual.kind === 'domino') {
    const totalDots = visual.top + visual.bottom
    return (
      <div className="flex items-center justify-center gap-4">
        <div
          className="rounded-2xl p-3 flex items-center gap-3 shadow-md"
          style={{ background: '#166534', border: '2px solid #4ADE80' }}
        >
          <div className="w-16 h-16 rounded-xl bg-emerald-950/50 flex flex-wrap items-center justify-center gap-1.5 p-2">
            {Array.from({ length: visual.top }).map((_, i) => (
              <span key={i} className="w-3 h-3 rounded-full bg-white inline-block" />
            ))}
          </div>
          <div className="w-0.5 h-14 bg-emerald-300/40" />
          <div className="w-16 h-16 rounded-xl bg-emerald-950/50 flex flex-wrap items-center justify-center gap-1.5 p-2 relative">
            {Array.from({ length: visual.bottom }).map((_, i) => (
              <span key={i} className="w-3 h-3 rounded-full bg-white inline-block relative">
                {answered && i < visual.remove && (
                  <span className="absolute -inset-1.5 text-red-400 font-black text-sm flex items-center justify-center">
                    ✕
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
        <div className="text-sm font-bold" style={{ color: 'var(--fg-2)' }}>
          {toArabicDigits(totalDots)} − {toArabicDigits(visual.remove)} = {answered ? toArabicDigits(totalDots - visual.remove) : '؟'}
        </div>
      </div>
    )
  }

  if (visual.kind === 'base-ten') {
    return (
      <div
        className="max-w-md mx-auto rounded-2xl overflow-hidden"
        style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)' }}
      >
        <div className="grid grid-cols-2 text-center">
          <div className="p-3" style={{ borderLeft: '1.5px solid var(--bg-line)' }}>
            <div className="text-xs font-extrabold mb-3 mj-pill mj-pill-mint">آحاد</div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[84px]">
              {visual.ones === 0 ? (
                <span className="text-xs" style={{ color: 'var(--fg-4)' }}>
                  ٠
                </span>
              ) : (
                Array.from({ length: visual.ones }).map((_, i) => (
                  <div
                    key={i}
                    className="w-5 h-5 rounded-md"
                    style={{ background: '#38BDF8', border: '1.5px solid #BAE6FD' }}
                  />
                ))
              )}
            </div>
          </div>

          <div className="p-3">
            <div className="text-xs font-extrabold mb-3 mj-pill mj-pill-amber">عشرات</div>
            <div className="flex items-end justify-center gap-1.5 min-h-[84px]">
              {Array.from({ length: visual.tens }).map((_, i) => (
                <div
                  key={i}
                  className="w-3.5 h-20 rounded-md flex flex-col justify-between p-0.5"
                  style={{ background: '#F97316', border: '1px solid #FED7AA' }}
                >
                  {Array.from({ length: 5 }).map((__, k) => (
                    <span key={k} className="block w-full h-px bg-orange-200/50" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (visual.kind === 'compare') {
    return (
      <div className="flex items-center justify-center gap-4">
        <div
          className="px-6 py-4 rounded-2xl text-3xl font-extrabold"
          style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)', color: 'var(--fg-1)' }}
        >
          {toArabicDigits(visual.left)}
        </div>
        <div
          className="w-12 h-12 rounded-full grid place-items-center text-xl font-extrabold"
          style={{ background: 'rgba(255,200,61,0.16)', border: '1.5px solid var(--brand-amber)', color: 'var(--brand-amber)' }}
        >
          ؟
        </div>
        <div
          className="px-6 py-4 rounded-2xl text-3xl font-extrabold"
          style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)', color: 'var(--fg-1)' }}
        >
          {toArabicDigits(visual.right)}
        </div>
      </div>
    )
  }

  if (visual.kind === 'number-seq') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {visual.numbers.map((num, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div
              className="w-14 h-14 rounded-2xl grid place-items-center text-xl font-extrabold"
              style={{
                background: num === null ? 'rgba(255,200,61,0.16)' : 'var(--bg-1)',
                border: `1.5px solid ${num === null ? 'var(--brand-amber)' : 'var(--bg-line)'}`,
                color: num === null ? 'var(--brand-amber)' : 'var(--fg-1)',
              }}
            >
              {num === null ? '؟' : toArabicDigits(num)}
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (visual.kind === 'measure-compare') {
    const isLength = visual.mode === 'length-shortest' || visual.mode === 'length-longest'
    return (
      <div className="flex flex-wrap items-center justify-center gap-4">
        {visual.items.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl flex flex-col items-center gap-2 min-w-[120px]"
            style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)' }}
          >
            {isLength ? (
              <div
                className="h-5 rounded-full"
                style={{
                  width: item.sizeLevel === 1 ? 56 : item.sizeLevel === 2 ? 105 : 155,
                  background:
                    item.sizeLevel === 1 ? '#FB923C' : item.sizeLevel === 2 ? '#60A5FA' : '#F472B6',
                }}
              />
            ) : (
              <span
                style={{
                  fontSize: item.sizeLevel === 1 ? 28 : item.sizeLevel === 2 ? 38 : 48,
                  lineHeight: 1.1,
                }}
              >
                {item.emoji}
              </span>
            )}
            <span className="text-xs font-bold" style={{ color: 'var(--fg-2)' }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    )
  }

  if (visual.kind === 'measure-cubes') {
    return (
      <div
        className="max-w-md mx-auto p-4 rounded-2xl flex flex-col items-center gap-3"
        style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)' }}
      >
        <div className="text-4xl tracking-widest flex items-center gap-2">
          <span>{visual.objectEmoji}</span>
          <span className="text-sm font-bold" style={{ color: 'var(--fg-2)' }}>
            {visual.objectLabel}
          </span>
        </div>
        <div className="flex items-center gap-1" dir="ltr">
          {Array.from({ length: visual.cubes }).map((_, i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-extrabold"
              style={{ background: 'rgba(47,203,142,0.2)', border: '1.5px solid var(--brand-mint)', color: 'var(--brand-mint)' }}
            >
              {showHint || answered ? toArabicDigits(i + 1) : ''}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (visual.kind === 'shape-pattern') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3">
        {visual.sequence.map((shape, idx) => (
          <div
            key={idx}
            className="p-2 rounded-xl"
            style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
          >
            <ShapeSvg type={shape} size={42} />
          </div>
        ))}
        <div
          className="w-14 h-14 rounded-xl grid place-items-center text-2xl font-extrabold"
          style={{ background: 'rgba(255,200,61,0.16)', border: '2px dashed var(--brand-amber)', color: 'var(--brand-amber)' }}
        >
          ؟
        </div>
      </div>
    )
  }

  if (visual.kind === 'solid-3d') {
    return (
      <div className="flex justify-center">
        <div
          className="p-5 rounded-3xl"
          style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)' }}
        >
          {visual.solid === 'cylinder' && (
            <svg width="110" height="110" viewBox="0 0 110 110">
              <ellipse cx="55" cy="84" rx="32" ry="12" fill="#059669" />
              <rect x="23" y="26" width="64" height="58" fill="#10B981" />
              <ellipse cx="55" cy="26" rx="32" ry="12" fill="#6EE7B7" stroke="#ECFDF5" strokeWidth="2" />
              <path d="M23,26 V84 M87,26 V84" stroke="#ECFDF5" strokeWidth="2" />
            </svg>
          )}
          {visual.solid === 'sphere' && (
            <svg width="110" height="110" viewBox="0 0 110 110">
              <defs>
                <radialGradient id="spGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </radialGradient>
              </defs>
              <circle cx="55" cy="55" r="40" fill="url(#spGrad)" />
            </svg>
          )}
          {visual.solid === 'cube' && (
            <svg width="110" height="110" viewBox="0 0 110 110">
              <polygon points="22,38 72,38 72,88 22,88" fill="#F472B6" stroke="#FDF2F8" strokeWidth="2" />
              <polygon points="22,38 42,20 92,20 72,38" fill="#F9A8D4" stroke="#FDF2F8" strokeWidth="2" />
              <polygon points="72,38 92,20 92,70 72,88" fill="#DB2777" stroke="#FDF2F8" strokeWidth="2" />
            </svg>
          )}
          {visual.solid === 'cone' && (
            <svg width="110" height="110" viewBox="0 0 110 110">
              <ellipse cx="55" cy="86" rx="32" ry="10" fill="#D97706" />
              <polygon points="55,16 23,86 87,86" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      </div>
    )
  }

  if (visual.kind === 'shape-2d') {
    return (
      <div className="flex justify-center">
        <div
          className="p-5 rounded-3xl"
          style={{ background: 'var(--bg-1)', border: '1.5px solid var(--bg-line)' }}
        >
          <ShapeSvg type={visual.shape} size={96} />
        </div>
      </div>
    )
  }

  if (visual.kind === 'fraction') {
    if (visual.shape === 'rect') {
      return (
        <div className="flex justify-center">
          <div
            className="flex overflow-hidden rounded-xl"
            style={{ border: '2px solid var(--fg-2)' }}
          >
            {Array.from({ length: visual.parts }).map((_, i) => (
              <div
                key={i}
                className="w-16 h-16"
                style={{
                  background: i < visual.shaded ? '#2FCB8E' : 'var(--bg-1)',
                  borderLeft: i > 0 ? '2px solid var(--fg-2)' : undefined,
                }}
              />
            ))}
          </div>
        </div>
      )
    }

    return (
      <div className="flex justify-center">
        <svg width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="var(--bg-1)" stroke="#E2E8F0" strokeWidth="3" />
          <path d="M60,60 L60,10 A50,50 0 0,1 110,60 Z" fill="#2FCB8E" />
          <line x1="60" y1="10" x2="60" y2="110" stroke="#E2E8F0" strokeWidth="2.5" />
          <line x1="10" y1="60" x2="110" y2="60" stroke="#E2E8F0" strokeWidth="2.5" />
        </svg>
      </div>
    )
  }

  if (visual.kind === 'money-count') {
    return (
      <div className="space-y-3">
        {visual.toyName && visual.targetPrice !== undefined && (
          <div
            className="max-w-xs mx-auto p-3 rounded-2xl flex items-center justify-between gap-3"
            style={{ background: 'var(--bg-1)', border: '1.5px solid rgba(255,200,61,0.4)' }}
          >
            <div className="flex items-center gap-2">
              <span className="text-3xl">{visual.toyEmoji}</span>
              <span className="text-sm font-extrabold" style={{ color: 'var(--fg-1)' }}>
                {visual.toyName}
              </span>
            </div>
            <span className="mj-pill mj-pill-amber">{toArabicDigits(visual.targetPrice)} ريالاً</span>
          </div>
        )}

        {visual.bills.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {visual.bills.map((b, idx) => (
              <RiyalNote key={idx} value={b} />
            ))}
          </div>
        )}
      </div>
    )
  }

  return null
}

export { RiyalNote }
