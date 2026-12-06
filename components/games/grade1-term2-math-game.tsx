'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Gamepad2,
  Lightbulb,
  RotateCcw,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  GameQuestion,
  WORLDS,
  WorldId,
  getQuestionsForWorld,
  toArabicDigits,
} from '@/lib/games/grade1-term2-math'
import { MathVisual, RiyalNote } from './math-visuals'
import { useConfettiStore } from '@/hooks/use-confetti'

const STORAGE_KEY = 'alwajeb-g1t2-math-stars'

function playTone(type: 'correct' | 'wrong' | 'win', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const now = ctx.currentTime

    const notes =
      type === 'correct'
        ? [523.25, 659.25]
        : type === 'win'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [260, 210]

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type === 'wrong' ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(freq, now + i * 0.09)
      gain.gain.setValueAtTime(0.08, now + i * 0.09)
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.22)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.09)
      osc.stop(now + i * 0.09 + 0.24)
    })
  } catch {
    // Ignore audio context restrictions
  }
}

export function Grade1Term2MathGame() {
  const confetti = useConfettiStore()

  const [starsByWorld, setStarsByWorld] = useState<Record<string, number>>({})
  const [soundOn, setSoundOn] = useState(true)
  const [activeWorldId, setActiveWorldId] = useState<WorldId | null>(null)
  const [questions, setQuestions] = useState<GameQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [walletBills, setWalletBills] = useState<(10 | 5 | 2 | 1)[]>([])
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setStarsByWorld(JSON.parse(raw))
    } catch {
      // Ignore storage errors
    }
  }, [])

  const totalStars = useMemo(
    () => Object.values(starsByWorld).reduce((sum, s) => sum + s, 0),
    [starsByWorld],
  )
  const maxStars = WORLDS.length * 3

  const activeWorld = useMemo(
    () => WORLDS.find((w) => w.id === activeWorldId) ?? null,
    [activeWorldId],
  )

  const currentQuestion = questions[currentIndex] ?? null

  const startWorld = (worldId: WorldId) => {
    const generated = getQuestionsForWorld(worldId)
    setActiveWorldId(worldId)
    setQuestions(generated)
    setCurrentIndex(0)
    setScore(0)
    setStreak(0)
    setShowHint(false)
    setSelectedChoice(null)
    setIsCorrect(null)
    setWalletBills([])
    setFinished(false)
  }

  const recordOutcome = (correct: boolean, answerLabel: string) => {
    setSelectedChoice(answerLabel)
    setIsCorrect(correct)
    if (correct) {
      setScore((s) => s + 1)
      setStreak((st) => st + 1)
      playTone('correct', soundOn)
    } else {
      setStreak(0)
      playTone('wrong', soundOn)
    }
  }

  const handleChoiceClick = (choice: string) => {
    if (!currentQuestion || selectedChoice !== null) return
    recordOutcome(choice === currentQuestion.correctAnswer, choice)
  }

  const walletTotal = useMemo(
    () => walletBills.reduce<number>((sum, b) => sum + b, 0),
    [walletBills],
  )

  const handleCheckMoney = () => {
    if (!currentQuestion || selectedChoice !== null || !currentQuestion.targetAmount) return
    const ok = walletTotal === currentQuestion.targetAmount
    recordOutcome(ok, `${toArabicDigits(walletTotal)} ريالاً`)
  }

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1)
      setShowHint(false)
      setSelectedChoice(null)
      setIsCorrect(null)
      setWalletBills([])
      return
    }

    // Completed world!
    const pct = questions.length > 0 ? score / questions.length : 0
    const earned = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0

    if (activeWorldId) {
      setStarsByWorld((prev) => {
        const updated = { ...prev, [activeWorldId]: Math.max(prev[activeWorldId] || 0, earned) }
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        } catch {
          // Ignore storage error
        }
        return updated
      })
    }

    if (pct >= 0.6) {
      confetti.onOpen()
      playTone('win', soundOn)
    }
    setFinished(true)
  }

  // ── HUB SCREEN ──────────────────────────────────────────
  if (!activeWorldId || !activeWorld) {
    return (
      <div className="space-y-6" dir="rtl">
        <div
          className="rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
          style={{
            background: 'linear-gradient(135deg, #14213D 0%, #1B2A4A 100%)',
            border: '1px solid var(--bg-line)',
            color: '#FFFFFF',
          }}
        >
          <div className="space-y-2">
            <div className="mj-pill mj-pill-amber">
              <Gamepad2 size={14} /> الصف الأول الابتدائي · الفصل الثاني
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              مغامرة أبطال الرياضيات
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              تدرّب على جميع مهارات الاختبارات الشهرية والاختبار النهائي بطريقة تفاعلية ممتعة مع رسوم توضيحية وتلميحات ذكية!
            </p>
          </div>

          <div
            className="rounded-2xl px-5 py-4 flex items-center gap-4 shrink-0"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)' }}
          >
            <Trophy size={30} color="#FFC83D" />
            <div>
              <div className="text-xs text-slate-300">نجومك المجمعة</div>
              <div className="text-2xl font-extrabold text-amber-300">
                {toArabicDigits(totalStars)} / {toArabicDigits(maxStars)}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WORLDS.map((world) => {
            const earned = starsByWorld[world.id] || 0
            return (
              <div
                key={world.id}
                className="mj-card p-6 flex flex-col justify-between gap-4"
                style={{
                  borderColor: world.id === 'final-exam' ? 'rgba(244,114,182,0.5)' : undefined,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="mj-pill"
                      style={{
                        background: `${world.color}22`,
                        borderColor: `${world.color}66`,
                        color: world.color,
                      }}
                    >
                      {world.chapterBadge}
                    </span>

                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3].map((s) => (
                        <Star
                          key={s}
                          size={16}
                          fill={s <= earned ? '#FFC83D' : 'transparent'}
                          color={s <= earned ? '#FFC83D' : '#64748B'}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">{world.emoji}</span>
                    <h2 className="text-lg font-extrabold" style={{ color: 'var(--fg-1)' }}>
                      {world.title}
                    </h2>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-3)' }}>
                    {world.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startWorld(world.id)}
                  className="mj-btn mj-btn-primary w-full justify-center"
                >
                  ابدأ التحدي ({toArabicDigits(world.questionCount)} أسئلة) <ArrowLeft size={16} />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  // ── SUMMARY SCREEN ──────────────────────────────────────
  if (finished) {
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0
    const earned = pct >= 85 ? 3 : pct >= 60 ? 2 : pct > 0 ? 1 : 0

    return (
      <div
        className="max-w-xl mx-auto rounded-3xl p-8 text-center space-y-6 mj-fade-in"
        style={{ background: 'var(--bg-2)', border: '1.5px solid var(--bg-line)' }}
        dir="rtl"
      >
        <div className="text-5xl">{pct >= 60 ? '🏆' : '🌟'}</div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: 'var(--fg-1)' }}>
            {pct >= 85 ? 'ممتاز يا بطل!' : pct >= 60 ? 'أحسنت عملاً!' : 'محاولة رائعة، واصل التدريب!'}
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--fg-3)' }}>
            أنهيت {activeWorld.title} بنتيجة {toArabicDigits(score)} من {toArabicDigits(questions.length)} ({toArabicDigits(pct)}%)
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 py-2">
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              size={40}
              fill={s <= earned ? '#FFC83D' : 'transparent'}
              color={s <= earned ? '#FFC83D' : '#64748B'}
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => startWorld(activeWorldId)}
            className="mj-btn mj-btn-primary justify-center"
          >
            <RotateCcw size={16} /> العب مرة أخرى (أسئلة متجددة)
          </button>
          <button
            type="button"
            onClick={() => setActiveWorldId(null)}
            className="mj-btn mj-btn-outline justify-center"
          >
            <ArrowRight size={16} /> خريطة المراحل
          </button>
        </div>
      </div>
    )
  }

  // ── GAMEPLAY SCREEN ─────────────────────────────────────
  const progressPct = questions.length > 0 ? Math.round(((currentIndex + (selectedChoice ? 1 : 0)) / questions.length) * 100) : 0

  return (
    <div className="max-w-3xl mx-auto space-y-5 mj-fade-in" dir="rtl">
      {/* Top Bar */}
      <div
        className="rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
        style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
      >
        <button
          type="button"
          onClick={() => setActiveWorldId(null)}
          className="mj-btn mj-btn-outline mj-btn-sm"
        >
          <ArrowRight size={14} /> المراحل
        </button>

        <div className="flex-1 min-w-[160px] px-2">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5" style={{ color: 'var(--fg-2)' }}>
            <span>
              {activeWorld.emoji} {activeWorld.title}
            </span>
            <span>
              السؤال {toArabicDigits(currentIndex + 1)} من {toArabicDigits(questions.length)}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-1)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, background: 'var(--brand-amber)' }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {streak >= 2 && (
            <span className="mj-pill mj-pill-coral">
              <Flame size={14} /> {toArabicDigits(streak)}
            </span>
          )}
          <span className="mj-pill mj-pill-mint">النقاط: {toArabicDigits(score)}</span>
          <button
            type="button"
            onClick={() => setSoundOn((v) => !v)}
            className="mj-theme-btn"
            aria-label="الصوت"
          >
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </div>

      {/* Question Card */}
      {currentQuestion && (
        <div
          className="rounded-3xl p-6 sm:p-8 space-y-6"
          style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)' }}
        >
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold leading-relaxed" style={{ color: 'var(--fg-1)' }}>
              {currentQuestion.prompt}
            </h2>

            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="mj-btn mj-btn-outline mj-btn-sm shrink-0"
              style={{ borderColor: 'rgba(255,200,61,0.5)', color: 'var(--brand-amber)' }}
            >
              <Lightbulb size={15} /> تلميح
            </button>
          </div>

          {showHint && (
            <div
              className="rounded-2xl p-4 text-sm font-bold"
              style={{ background: 'rgba(255,200,61,0.12)', border: '1px solid rgba(255,200,61,0.4)', color: 'var(--fg-1)' }}
            >
              💡 {currentQuestion.hint}
            </div>
          )}

          {/* Visual Widget */}
          <div
            className="rounded-2xl p-5"
            style={{ background: 'rgba(0,0,0,0.14)', border: '1px solid var(--bg-line)' }}
          >
            <MathVisual
              visual={currentQuestion.visual}
              showHint={showHint}
              answered={selectedChoice !== null}
            />
          </div>

          {/* Interaction: Choices OR Money Builder */}
          {currentQuestion.interaction === 'choices' && currentQuestion.choices && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.choices.map((choice) => {
                const isPicked = selectedChoice === choice
                const isAnswer = choice === currentQuestion.correctAnswer
                const reveal = selectedChoice !== null

                let bg = 'var(--bg-1)'
                let border = 'var(--bg-line)'
                let text = 'var(--fg-1)'

                if (reveal) {
                  if (isAnswer) {
                    bg = 'rgba(47, 203, 142, 0.2)'
                    border = 'var(--brand-mint)'
                  } else if (isPicked) {
                    bg = 'rgba(229, 82, 75, 0.2)'
                    border = '#E5524B'
                  }
                }

                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={reveal}
                    onClick={() => handleChoiceClick(choice)}
                    className="p-4 rounded-2xl text-lg font-extrabold transition-all hover:border-amber-400 active:scale-[0.99] disabled:cursor-default"
                    style={{ background: bg, border: `2px solid ${border}`, color: text }}
                  >
                    {choice}
                  </button>
                )
              })}
            </div>
          )}

          {currentQuestion.interaction === 'money-builder' && (
            <div className="space-y-4">
              <div
                className="rounded-2xl p-4 space-y-3"
                style={{ background: 'var(--bg-1)', border: '1px solid var(--bg-line)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: 'var(--fg-2)' }}>
                    اضغط على العملات لإضافتها إلى محفظتك:
                  </span>
                  <span className="mj-pill mj-pill-mint">
                    المجموع: {toArabicDigits(walletTotal)} ريالاً
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 py-2">
                  {([10, 5, 2, 1] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      disabled={selectedChoice !== null}
                      onClick={() => setWalletBills((prev) => [...prev, val])}
                      className="transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
                    >
                      <RiyalNote value={val} />
                    </button>
                  ))}
                </div>

                {walletBills.length > 0 && (
                  <div className="pt-2 border-t border-slate-700/40 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {walletBills.map((b, i) => (
                        <button
                          key={i}
                          type="button"
                          disabled={selectedChoice !== null}
                          onClick={() =>
                            setWalletBills((prev) => prev.filter((_, idx) => idx !== i))
                          }
                          className="px-2.5 py-1 rounded-full text-xs font-bold"
                          style={{ background: 'var(--bg-2)', border: '1px solid var(--bg-line)', color: 'var(--fg-1)' }}
                          title="اضغط للإزالة"
                        >
                          {toArabicDigits(b)} ﷼ ✕
                        </button>
                      ))}
                    </div>

                    {selectedChoice === null && (
                      <button
                        type="button"
                        onClick={() => setWalletBills([])}
                        className="text-xs font-bold"
                        style={{ color: 'var(--fg-3)' }}
                      >
                        مسح الكل
                      </button>
                    )}
                  </div>
                )}
              </div>

              {selectedChoice === null && (
                <button
                  type="button"
                  disabled={walletBills.length === 0}
                  onClick={handleCheckMoney}
                  className="mj-btn mj-btn-primary w-full justify-center"
                >
                  تحقق من المبلغ ({toArabicDigits(walletTotal)} ريالاً)
                </button>
              )}
            </div>
          )}

          {/* Feedback & Next */}
          {selectedChoice !== null && (
            <div
              className="rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mj-fade-in"
              style={{
                background: isCorrect ? 'rgba(47,203,142,0.16)' : 'rgba(229,82,75,0.14)',
                border: `1.5px solid ${isCorrect ? 'var(--brand-mint)' : '#E5524B'}`,
              }}
            >
              <div>
                <div
                  className="text-base font-extrabold"
                  style={{ color: isCorrect ? 'var(--brand-mint)' : '#F87171' }}
                >
                  {isCorrect ? '🎉 إجابة صحيحة! أحسنت يا بطل' : '💡 قريب جداً! لنتعلم السبب:'}
                </div>
                <div className="text-sm mt-1" style={{ color: 'var(--fg-1)' }}>
                  {currentQuestion.explanation}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="mj-btn mj-btn-primary shrink-0"
              >
                {currentIndex + 1 < questions.length ? 'السؤال التالي' : 'عرض النتيجة'}
                <ArrowLeft size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
