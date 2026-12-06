export type WorldId =
  | 'subtraction-addition'
  | 'place-value'
  | 'measurement'
  | 'patterns'
  | 'shapes-fractions'
  | 'money'
  | 'final-exam'

export type VisualSpec =
  | { kind: 'cross-out'; total: number; remove: number; emoji: string; label: string }
  | { kind: 'combine'; first: number; second: number; emoji: string; label: string }
  | { kind: 'number-line'; min: number; max: number; start: number; step: number; op: 'add' | 'sub' }
  | { kind: 'part-whole'; whole: number; knownPart: number }
  | { kind: 'domino'; top: number; bottom: number; remove: number }
  | { kind: 'base-ten'; tens: number; ones: number }
  | { kind: 'compare'; left: number; right: number }
  | { kind: 'number-seq'; numbers: (number | null)[] }
  | {
      kind: 'measure-compare'
      mode: 'length-shortest' | 'length-longest' | 'mass-lightest' | 'mass-heaviest' | 'capacity-less' | 'capacity-more'
      items: { id: string; label: string; emoji: string; sizeLevel: 1 | 2 | 3 }[]
    }
  | { kind: 'measure-cubes'; objectLabel: string; objectEmoji: string; cubes: number }
  | { kind: 'shape-pattern'; sequence: ('circle' | 'triangle' | 'square')[] }
  | { kind: 'solid-3d'; solid: 'cube' | 'sphere' | 'cylinder' | 'cone' }
  | { kind: 'shape-2d'; shape: 'triangle' | 'square' | 'circle' }
  | { kind: 'fraction'; parts: 2 | 3 | 4; shaded: number; shape: 'circle' | 'rect' }
  | { kind: 'money-count'; bills: (10 | 5 | 2 | 1)[]; targetPrice?: number; toyName?: string; toyEmoji?: string }

export interface GameQuestion {
  id: string
  worldId: Exclude<WorldId, 'final-exam'>
  prompt: string
  hint: string
  explanation: string
  visual: VisualSpec
  interaction: 'choices' | 'money-builder'
  choices?: string[]
  correctAnswer: string
  targetAmount?: number
}

export interface WorldMeta {
  id: WorldId
  chapterBadge: string
  title: string
  subtitle: string
  color: string
  emoji: string
  questionCount: number
}

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']

export function toArabicDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)] ?? d)
}

export const WORLDS: WorldMeta[] = [
  {
    id: 'subtraction-addition',
    chapterBadge: 'الفصلان ٧ و ٨',
    title: 'أبطال الجمع والطرح',
    subtitle: 'قصص الأرانب والطيور، خط الأعداد، والجزء والكل',
    color: '#FFC83D',
    emoji: '🐰',
    questionCount: 6,
  },
  {
    id: 'place-value',
    chapterBadge: 'الفصل ٩',
    title: 'مملكة الآحاد والعشرات',
    subtitle: 'القيمة المنزلية حتى ١٠٠، المقارنة، والعدد السابق والتالي',
    color: '#5BA8FF',
    emoji: '🧱',
    questionCount: 6,
  },
  {
    id: 'measurement',
    chapterBadge: 'الفصل ١٠',
    title: 'مختبر القياس',
    subtitle: 'الأطول والأقصر، قياس المكعبات، الأثقل والأخف، والسعة',
    color: '#2FCB8E',
    emoji: '📏',
    questionCount: 6,
  },
  {
    id: 'patterns',
    chapterBadge: 'الفصل ١١',
    title: 'قطار الأنماط والعد القفزي',
    subtitle: 'العد بالعشرات، القفز اثنينات وخمسات، وأنماط الأشكال',
    color: '#A78BFA',
    emoji: '🚂',
    questionCount: 5,
  },
  {
    id: 'shapes-fractions',
    chapterBadge: 'الفصل ١٢',
    title: 'عالم الأشكال والكسور',
    subtitle: 'المجسمات، الأضلاع والرؤوس، والنصف والثلث والربع',
    color: '#FF8C5A',
    emoji: '🔺',
    questionCount: 6,
  },
  {
    id: 'money',
    chapterBadge: 'الفصل ١٣',
    title: 'متجر الريال السعودي',
    subtitle: 'عدّ العملات النقدية، شراء الألعاب، وتكوين المبالغ',
    color: '#34D399',
    emoji: '🪙',
    questionCount: 5,
  },
  {
    id: 'final-exam',
    chapterBadge: 'الاختبار الشامل',
    title: 'تحدي الاختبار النهائي',
    subtitle: '١٠ أسئلة متنوعة من جميع فصول الفصل الدراسي الثاني',
    color: '#F472B6',
    emoji: '🏆',
    questionCount: 10,
  },
]

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildNumberChoices(correct: number, min = 0, max = 99): string[] {
  const set = new Set<number>([correct])
  const offsets = shuffle([-3, -2, -1, 1, 2, 3, 10, -10])
  for (const off of offsets) {
    if (set.size >= 4) break
    const candidate = correct + off
    if (candidate >= min && candidate <= max) {
      set.add(candidate)
    }
  }
  while (set.size < 4) {
    const fallback = Math.floor(Math.random() * Math.max(8, max - min + 1)) + min
    set.add(fallback)
  }
  return shuffle(Array.from(set)).map((n) => toArabicDigits(n))
}

function subtractionAdditionBank(): GameQuestion[] {
  return [
    {
      id: 'sa-1',
      worldId: 'subtraction-addition',
      prompt: 'كَانَ فِي الجُحْرِ ٦ أَرَانِبَ، خَرَجَ مِنْهُ أَرْنَبٌ وَاحِدٌ. كَمْ أَرْنَباً بَقِيَ؟',
      hint: 'اضغط على أرنب واحد لتشطبه ثم عدّ الأرانب الباقية!',
      explanation: `${toArabicDigits(6)} − ${toArabicDigits(1)} = ${toArabicDigits(5)} أرانب.`,
      visual: { kind: 'cross-out', total: 6, remove: 1, emoji: '🐰', label: 'أرانب' },
      interaction: 'choices',
      choices: shuffle(['٥ أرانب', '٤ أرانب', '٦ أرانب', '٣ أرانب']),
      correctAnswer: '٥ أرانب',
    },
    {
      id: 'sa-2',
      worldId: 'subtraction-addition',
      prompt: 'لَدَى يُوسُفَ ٦ حَبَّاتٍ مِنَ الكَرَزِ، أَكَلَ ٣ مِنْهَا. كَمْ حَبَّةً بَقِيَتْ؟',
      hint: 'عندنا ٦ حبات كرز، اشطب ٣ منها وعدّ الباقي.',
      explanation: `${toArabicDigits(6)} − ${toArabicDigits(3)} = ${toArabicDigits(3)} كرزات.`,
      visual: { kind: 'cross-out', total: 6, remove: 3, emoji: '🍒', label: 'كرزات' },
      interaction: 'choices',
      choices: shuffle(['٣ كرزات', '٤ كرزات', '٥ كرزات', 'كرزة واحدة']),
      correctAnswer: '٣ كرزات',
    },
    {
      id: 'sa-3',
      worldId: 'subtraction-addition',
      prompt: 'عَلَى الغُصْنِ ٦ عَصَافِيرَ، طَارَ ٣ مِنْهَا. كَمْ عُصْفُوراً بَقِيَ عَلَى الغُصْنِ؟',
      hint: '٦ عصافير وطارت ٣، نطرح ٣ من ٦.',
      explanation: `${toArabicDigits(6)} − ${toArabicDigits(3)} = ${toArabicDigits(3)} عصافير.`,
      visual: { kind: 'cross-out', total: 6, remove: 3, emoji: '🐦', label: 'عصافير' },
      interaction: 'choices',
      choices: buildNumberChoices(3, 1, 9),
      correctAnswer: toArabicDigits(3),
    },
    {
      id: 'sa-4',
      worldId: 'subtraction-addition',
      prompt: 'عَلَى الشَّاطِئِ ١٢ مَحَارَةً، سَحَبَتِ المِيَاهُ ٦ مِنْهَا. كَمْ مَحَارَةً بَقِيَتْ؟',
      hint: 'عدّ ١٢ محارة واشطب ٦ منها لتجد الباقي.',
      explanation: `${toArabicDigits(12)} − ${toArabicDigits(6)} = ${toArabicDigits(6)} محارات.`,
      visual: { kind: 'cross-out', total: 12, remove: 6, emoji: '🐚', label: 'محارات' },
      interaction: 'choices',
      choices: buildNumberChoices(6, 2, 12),
      correctAnswer: toArabicDigits(6),
    },
    {
      id: 'sa-5',
      worldId: 'subtraction-addition',
      prompt: 'فِي الحَدِيقَةِ ٧ أَرَانِبَ، ثُمَّ جَاءَ أَرْنَبَانِ آخَرَانِ. كَمْ أَرْنَباً أَصْبَحَ فِي الحَدِيقَةِ؟',
      hint: 'ابدأ بالعدد الأكبر ٧ ثم عدّ تصاعدياً خطوتين: ٨، ٩.',
      explanation: `${toArabicDigits(7)} + ${toArabicDigits(2)} = ${toArabicDigits(9)} أرانب.`,
      visual: { kind: 'combine', first: 7, second: 2, emoji: '🐇', label: 'أرانب' },
      interaction: 'choices',
      choices: buildNumberChoices(9, 5, 12),
      correctAnswer: toArabicDigits(9),
    },
    {
      id: 'sa-6',
      worldId: 'subtraction-addition',
      prompt: 'أَسْتَعْمِلُ خَطَّ الأَعْدَادِ لأَجِدَ نَاتِجَ الجَمْعِ: ٨ + ٢ = ؟',
      hint: 'قف عند العدد ٨ على خط الأعداد واقفز خطوتين للأمام!',
      explanation: 'القفز خطوتين بعد ٨ يصل إلى ٩ ثم ١٠.',
      visual: { kind: 'number-line', min: 0, max: 12, start: 8, step: 2, op: 'add' },
      interaction: 'choices',
      choices: buildNumberChoices(10, 6, 12),
      correctAnswer: toArabicDigits(10),
    },
    {
      id: 'sa-7',
      worldId: 'subtraction-addition',
      prompt: 'أَعُدُّ تَنَازُلِياً عَلَى خَطِّ الأَعْدَادِ لأَجِدَ: ١١ − ٢ = ؟',
      hint: 'قف عند العدد ١١ وارجع خطوتين للخلف: ١٠، ٩.',
      explanation: 'العد التنازلي خطوتين من ١١ يصل إلى ٩.',
      visual: { kind: 'number-line', min: 0, max: 12, start: 11, step: 2, op: 'sub' },
      interaction: 'choices',
      choices: buildNumberChoices(9, 5, 12),
      correctAnswer: toArabicDigits(9),
    },
    {
      id: 'sa-8',
      worldId: 'subtraction-addition',
      prompt: 'أَكْتُبُ الجُزْءَ المَفْقُودَ فِي الجَدْوَلِ (الكُلُّ = ٨، جُزْءٌ = ٢):',
      hint: 'ما العدد الذي إذا أضفناه إلى ٢ يعطي الكل ٨؟ (أو ٨ − ٢).',
      explanation: `${toArabicDigits(8)} − ${toArabicDigits(2)} = ${toArabicDigits(6)}، لأن ${toArabicDigits(6)} + ${toArabicDigits(2)} = ${toArabicDigits(8)}.`,
      visual: { kind: 'part-whole', whole: 8, knownPart: 2 },
      interaction: 'choices',
      choices: buildNumberChoices(6, 1, 10),
      correctAnswer: toArabicDigits(6),
    },
    {
      id: 'sa-9',
      worldId: 'subtraction-addition',
      prompt: 'فِي الدُّومِينُو ٦ نِقَاطٍ، نَطْرَحُ مِنْهَا نُقْطَةً وَاحِدَةً: ٦ − ١ = ؟',
      hint: 'إجمالي النقاط ٦، خفّض نقطة واحدة.',
      explanation: `${toArabicDigits(6)} − ${toArabicDigits(1)} = ${toArabicDigits(5)}.`,
      visual: { kind: 'domino', top: 5, bottom: 1, remove: 1 },
      interaction: 'choices',
      choices: buildNumberChoices(5, 1, 9),
      correctAnswer: toArabicDigits(5),
    },
    {
      id: 'sa-10',
      worldId: 'subtraction-addition',
      prompt: 'عَلَى الشَّجَرَةِ ٥ طُيُورٍ، انْضَمَّ إِلَيْهَا ٦ طُيُورٍ أُخْرَى. مَا عَدَدُ الطُّيُورِ؟',
      hint: 'ابدأ بالعدد الأكبر ٦ ثم عدّ تصاعدياً ٥ خطوات.',
      explanation: `${toArabicDigits(5)} + ${toArabicDigits(6)} = ${toArabicDigits(11)} طائراً.`,
      visual: { kind: 'combine', first: 5, second: 6, emoji: '🐤', label: 'طيور' },
      interaction: 'choices',
      choices: buildNumberChoices(11, 7, 14),
      correctAnswer: toArabicDigits(11),
    },
  ]
}

function placeValueBank(): GameQuestion[] {
  return [
    {
      id: 'pv-1',
      worldId: 'place-value',
      prompt: 'أَقْرَأُ العَدَدَ المُمَثَّلَ فِي جَدْوَلِ الآحَادِ وَالعَشَرَاتِ:',
      hint: 'عدّ المكعبات الصغيرة في الآحاد أولاً، ثم أعمدة العشرات!',
      explanation: '٥ آحاد و ٤ عشرات تكتب ٤٥ (خمسة وأربعون).',
      visual: { kind: 'base-ten', tens: 4, ones: 5 },
      interaction: 'choices',
      choices: shuffle(['٤٥', '٥٤', '٤٠', '٥٠']),
      correctAnswer: '٤٥',
    },
    {
      id: 'pv-2',
      worldId: 'place-value',
      prompt: 'أَقْرَأُ العَدَدَ المُمَثَّلَ فِي الجَدْوَلِ (آحَاد وَعَشَرَات):',
      hint: 'يوجد ٣ آحاد و ٢ عشرات.',
      explanation: '٣ آحاد و ٢ عشرات = ٢٣.',
      visual: { kind: 'base-ten', tens: 2, ones: 3 },
      interaction: 'choices',
      choices: shuffle(['٢٣', '٣٢', '٢٠', '١٣']),
      correctAnswer: '٢٣',
    },
    {
      id: 'pv-3',
      worldId: 'place-value',
      prompt: 'مَا العَدَدُ الَّذِي يُمَثِّلُ ٣ آحَادٍ وَ ٥ عَشَرَاتٍ؟',
      hint: 'الآحاد في اليمين (٣) والعشرات في اليسار (٥).',
      explanation: '٣ آحاد + ٥ عشرات (٥٠) = ٥٣.',
      visual: { kind: 'base-ten', tens: 5, ones: 3 },
      interaction: 'choices',
      choices: shuffle(['٥٣', '٣٥', '٨', '٥٠']),
      correctAnswer: '٥٣',
    },
    {
      id: 'pv-4',
      worldId: 'place-value',
      prompt: 'الْعَدَدُ ٧٥ آحَاداً يَتَكَوَّنُ مِنْ:',
      hint: 'الرقم الأول من اليمين هو الآحاد، والثاني هو العشرات.',
      explanation: 'في العدد ٧٥: رقم الآحاد ٥ ورقم العشرات ٧.',
      visual: { kind: 'base-ten', tens: 7, ones: 5 },
      interaction: 'choices',
      choices: shuffle(['٥ آحاد و ٧ عشرات', '٧ آحاد و ٥ عشرات', '٥ آحاد و ٥ عشرات', '٧ آحاد و ٧ عشرات']),
      correctAnswer: '٥ آحاد و ٧ عشرات',
    },
    {
      id: 'pv-5',
      worldId: 'place-value',
      prompt: 'أُقَارِنُ بَيْنَ العَدَدَيْنِ: ٦٥ ○ ٨٥',
      hint: 'انظر إلى منزلة العشرات: أيهما أكبر ٦ عشرات أم ٨ عشرات؟',
      explanation: '٦٥ أصغر من ٨٥، لذا نضع الإشارة (<).',
      visual: { kind: 'compare', left: 65, right: 85 },
      interaction: 'choices',
      choices: ['< (أصغر من)', '> (أكبر من)', '= (يساوي)'],
      correctAnswer: '< (أصغر من)',
    },
    {
      id: 'pv-6',
      worldId: 'place-value',
      prompt: 'أُقَارِنُ بَيْنَ العَدَدَيْنِ: ٩٤ ○ ٧٤',
      hint: '٩ عشرات أكبر من ٧ عشرات، وفم السمكة يتجه نحو العدد الأكبر!',
      explanation: '٩٤ أكبر من ٧٤، لذا الإشارة الصحيحة هي (>).',
      visual: { kind: 'compare', left: 94, right: 74 },
      interaction: 'choices',
      choices: ['> (أكبر من)', '< (أصغر من)', '= (يساوي)'],
      correctAnswer: '> (أكبر من)',
    },
    {
      id: 'pv-7',
      worldId: 'place-value',
      prompt: 'مَا العَدَدُ الَّذِي يَسْبِقُ العَدَدَ ٧٠ مُبَاشَرَةً؟',
      hint: 'أنقص ١ من العدد ٧٠ لتعرف العدد الذي قبله مباشرة.',
      explanation: 'قبل ٧٠ مباشرة يأتي العدد ٦٩.',
      visual: { kind: 'number-seq', numbers: [null, 70, 71] },
      interaction: 'choices',
      choices: shuffle(['٦٩', '٦٠', '٧١', '٨٠']),
      correctAnswer: '٦٩',
    },
    {
      id: 'pv-8',
      worldId: 'place-value',
      prompt: 'أَكْتُبُ العَدَدَ الوَاقِعَ بَيْنَ العَدَدَيْنِ: ٣١ ، ...... ، ٣٣',
      hint: 'عدّ بعد ٣١ مباشرة وقبل ٣٣.',
      explanation: 'العدد الواقع بين ٣١ و ٣٣ هو ٣٢.',
      visual: { kind: 'number-seq', numbers: [31, null, 33] },
      interaction: 'choices',
      choices: buildNumberChoices(32, 28, 36),
      correctAnswer: toArabicDigits(32),
    },
  ]
}

function measurementBank(): GameQuestion[] {
  return [
    {
      id: 'ms-1',
      worldId: 'measurement',
      prompt: 'أَيُّ الشَّيْئَيْنِ أَقْصَرُ؟',
      hint: 'قارن بين طول القلم الرصاص وقلم التحديد.',
      explanation: 'قلم التحديد الأخضر أقصر من القلم الرصاص.',
      visual: {
        kind: 'measure-compare',
        mode: 'length-shortest',
        items: [
          { id: 'short-marker', label: 'قلم تحديد', emoji: '🖍️', sizeLevel: 1 },
          { id: 'long-pencil', label: 'قلم رصاص', emoji: '✏️', sizeLevel: 3 },
        ],
      },
      interaction: 'choices',
      choices: ['قلم تحديد', 'قلم رصاص'],
      correctAnswer: 'قلم تحديد',
    },
    {
      id: 'ms-2',
      worldId: 'measurement',
      prompt: 'أَيُّ الأَشْيَاءِ التَّالِيَةِ هُوَ الأَطْوَلُ؟',
      hint: 'انظر إلى الأعمدة الثلاثة واختر أطول عمود!',
      explanation: 'العمود الوردي هو الأطول بين الأعمدة الثلاثة.',
      visual: {
        kind: 'measure-compare',
        mode: 'length-longest',
        items: [
          { id: 'short', label: 'العمود البرتقالي', emoji: '🟧', sizeLevel: 1 },
          { id: 'med', label: 'العمود الأزرق', emoji: '🟦', sizeLevel: 2 },
          { id: 'long', label: 'العمود الوردي', emoji: '🟥', sizeLevel: 3 },
        ],
      },
      interaction: 'choices',
      choices: ['العمود الوردي', 'العمود الأزرق', 'العمود البرتقالي'],
      correctAnswer: 'العمود الوردي',
    },
    {
      id: 'ms-3',
      worldId: 'measurement',
      prompt: 'أَسْتَعْمِلُ المُكَعَّبَاتِ لأَقِيسَ طُولَ المِفْتَاحِ: طُولُهُ حَوَالَيْ كَمْ مُكَعَّباً؟',
      hint: 'عدّ المكعبات المصطفة تحت المفتاح من بدايته إلى نهايته!',
      explanation: 'طول المفتاح يساوي تقريباً ٦ مكعبات.',
      visual: { kind: 'measure-cubes', objectLabel: 'المفتاح', objectEmoji: '🗝️', cubes: 6 },
      interaction: 'choices',
      choices: buildNumberChoices(6, 3, 10),
      correctAnswer: toArabicDigits(6),
    },
    {
      id: 'ms-4',
      worldId: 'measurement',
      prompt: 'أَيُّهَا أَخَفُّ وَزْناً؟',
      hint: 'أي جسم يمكنك حمله بإصبع واحد بسهولة كبيرة؟',
      explanation: 'مشبك الورق أخف بكثير من الهاتف والتلفاز.',
      visual: {
        kind: 'measure-compare',
        mode: 'mass-lightest',
        items: [
          { id: 'clip', label: 'مشبك ورق', emoji: '📎', sizeLevel: 1 },
          { id: 'phone', label: 'هاتف', emoji: '📱', sizeLevel: 2 },
          { id: 'tv', label: 'تلفاز', emoji: '📺', sizeLevel: 3 },
        ],
      },
      interaction: 'choices',
      choices: ['مشبك ورق', 'هاتف', 'تلفاز'],
      correctAnswer: 'مشبك ورق',
    },
    {
      id: 'ms-5',
      worldId: 'measurement',
      prompt: 'أَيُّهَا أَثْقَلُ وَزْناً؟',
      hint: 'قارن بين وزن الكتاب ووزن الطاولة المدرسية!',
      explanation: 'الطاولة المدرسية أثقل من الحقيبة والكتاب.',
      visual: {
        kind: 'measure-compare',
        mode: 'mass-heaviest',
        items: [
          { id: 'book', label: 'كتاب', emoji: '📘', sizeLevel: 1 },
          { id: 'bag', label: 'حقيبة', emoji: '🎒', sizeLevel: 2 },
          { id: 'desk', label: 'طاولة', emoji: '🪑', sizeLevel: 3 },
        ],
      },
      interaction: 'choices',
      choices: ['طاولة', 'حقيبة', 'كتاب'],
      correctAnswer: 'طاولة',
    },
    {
      id: 'ms-6',
      worldId: 'measurement',
      prompt: 'أَيُّ الوِعَاءَيْنِ سَعَتُهُ أَقَلُّ؟',
      hint: 'السعة الأقل تعني الوعاء الذي يتسع لكمية ماء أقل.',
      explanation: 'الفنجان الصغير سعته أقل من الوعاء الزجاجي الكبير.',
      visual: {
        kind: 'measure-compare',
        mode: 'capacity-less',
        items: [
          { id: 'cup', label: 'فنجان صغير', emoji: '☕', sizeLevel: 1 },
          { id: 'pot', label: 'قدر كبير', emoji: '🍲', sizeLevel: 3 },
        ],
      },
      interaction: 'choices',
      choices: ['فنجان صغير', 'قدر كبير'],
      correctAnswer: 'فنجان صغير',
    },
    {
      id: 'ms-7',
      worldId: 'measurement',
      prompt: 'أَيُّ الشَّيْئَيْنِ سَعَتُهُ أَكْبَرُ؟',
      hint: 'أيهما يتسع لماء وأسماك أكثر؟',
      explanation: 'حوض السمك الكبير سعته أكبر من الكأس الصغير.',
      visual: {
        kind: 'measure-compare',
        mode: 'capacity-more',
        items: [
          { id: 'bowl', label: 'كأس صغير', emoji: '🥛', sizeLevel: 1 },
          { id: 'tank', label: 'حوض سمك كبير', emoji: '🐠', sizeLevel: 3 },
        ],
      },
      interaction: 'choices',
      choices: ['حوض سمك كبير', 'كأس صغير'],
      correctAnswer: 'حوض سمك كبير',
    },
  ]
}

function patternsBank(): GameQuestion[] {
  return [
    {
      id: 'pt-1',
      worldId: 'patterns',
      prompt: 'أَعُدُّ بِالعَشَرَاتِ: ٦ عَشَرَاتٍ = ؟',
      hint: 'عدّ عشرات: ١٠، ٢٠، ٣٠، ٤٠، ٥٠، ٦٠!',
      explanation: '٦ عشرات تساوي ٦٠ (ستون).',
      visual: { kind: 'base-ten', tens: 6, ones: 0 },
      interaction: 'choices',
      choices: shuffle(['٦٠', '١٦', '٦', '٧٠']),
      correctAnswer: '٦٠',
    },
    {
      id: 'pt-2',
      worldId: 'patterns',
      prompt: 'أَسْتَخْدِمُ العَدَّ القَفْزِيَّ (اثْنَيْنَات): ٢ ، ٤ ، ٦ ، ٨ ، ......',
      hint: 'في كل مرة نزيد ٢ على العدد السابق (٨ + ٢).',
      explanation: 'العد اثنينات: ٢، ٤، ٦، ٨، ١٠.',
      visual: { kind: 'number-seq', numbers: [2, 4, 6, 8, null] },
      interaction: 'choices',
      choices: buildNumberChoices(10, 8, 16),
      correctAnswer: toArabicDigits(10),
    },
    {
      id: 'pt-3',
      worldId: 'patterns',
      prompt: 'أَكْمِلِ النَّمَطَ بِالعَدِّ القَفْزِيِّ (خَمْسَات): ٥ ، ١٠ ، ١٥ ، ......',
      hint: 'في كل خطوة نقفز ٥ أعداد للأمام!',
      explanation: '١٥ + ٥ = ٢٠.',
      visual: { kind: 'number-seq', numbers: [5, 10, 15, null] },
      interaction: 'choices',
      choices: buildNumberChoices(20, 14, 30),
      correctAnswer: toArabicDigits(20),
    },
    {
      id: 'pt-4',
      worldId: 'patterns',
      prompt: 'أَسْتَعْمِلُ العَدَّ القَفْزِيَّ (عَشَرَات): ١٠ ، ٢٠ ، ٣٠ ، ......',
      hint: 'أضف عشرة واحدة إلى ٣٠.',
      explanation: 'العد عشرات: ١٠، ٢٠، ٣٠، ٤٠.',
      visual: { kind: 'number-seq', numbers: [10, 20, 30, null] },
      interaction: 'choices',
      choices: shuffle(['٤٠', '٣٥', '٥٠', '٣١']),
      correctAnswer: '٤٠',
    },
    {
      id: 'pt-5',
      worldId: 'patterns',
      prompt: 'مَا الشَّكْلُ التَّالِي فِي هَذَا النَّمَطِ؟',
      hint: 'لاحظ الترتيب المتكرر: دائرة، مثلث، مربع، دائرة، مثلث، ...',
      explanation: 'بعد المثلث يأتي المربع ليكمل المجموعة.',
      visual: { kind: 'shape-pattern', sequence: ['circle', 'triangle', 'square', 'circle', 'triangle'] },
      interaction: 'choices',
      choices: ['مربع 🟦', 'دائرة 🟠', 'مثلث 🔺'],
      correctAnswer: 'مربع 🟦',
    },
    {
      id: 'pt-6',
      worldId: 'patterns',
      prompt: 'مَا العَدَدُ التَّالِي فِي النَّمَطِ: ٢٥ ، ٣٠ ، ٣٥ ، ٤٠ ، ......',
      hint: 'نعدّ بالقفز خمسات: أضف ٥ إلى ٤٠.',
      explanation: '٤٠ + ٥ = ٤٥.',
      visual: { kind: 'number-seq', numbers: [25, 30, 35, 40, null] },
      interaction: 'choices',
      choices: shuffle(['٤٥', '٤١', '٥٠', '٤٢']),
      correctAnswer: '٤٥',
    },
  ]
}

function shapesFractionsBank(): GameQuestion[] {
  return [
    {
      id: 'sf-1',
      worldId: 'shapes-fractions',
      prompt: 'مَا اسْمُ هَذَا المُجَسَّمِ؟',
      hint: 'يشبه علبة العصير أو القلم وله وجه دائري في الأعلى والأسفل.',
      explanation: 'هذا المجسم يُسمى أسطوانة.',
      visual: { kind: 'solid-3d', solid: 'cylinder' },
      interaction: 'choices',
      choices: shuffle(['أسطوانة', 'مكعب', 'مخروط', 'كرة']),
      correctAnswer: 'أسطوانة',
    },
    {
      id: 'sf-2',
      worldId: 'shapes-fractions',
      prompt: 'أَيُّ الخَوَاصِّ التَّالِيَةِ تَنْطَبِقُ عَلَى الكُرَةِ؟',
      hint: 'ماذا يحدث للكرة عندما ندفعها على الأرض؟',
      explanation: 'الكرة ليس لها أوجه مستوية، لذلك هي تتدحرج.',
      visual: { kind: 'solid-3d', solid: 'sphere' },
      interaction: 'choices',
      choices: ['تتدحرج', 'تتراص فقط', 'لها ٤ أضلاع'],
      correctAnswer: 'تتدحرج',
    },
    {
      id: 'sf-3',
      worldId: 'shapes-fractions',
      prompt: 'مَا الشَّكْلُ المُسْتَوِي الَّذِي يَظْهَرُ عَلَى وَجْهِ المُكَعَّبِ؟',
      hint: 'انظر إلى الواجهة الأمامية للمكعب!',
      explanation: 'كل وجه من أوجه المكعب هو مربع.',
      visual: { kind: 'solid-3d', solid: 'cube' },
      interaction: 'choices',
      choices: shuffle(['مربع', 'دائرة', 'مثلث']),
      correctAnswer: 'مربع',
    },
    {
      id: 'sf-4',
      worldId: 'shapes-fractions',
      prompt: 'كَمْ عَدَدُ الأَضْلَاعِ وَالرُّؤُوسِ فِي المُثَلَّثِ؟',
      hint: 'عدّ الخطوط المستقيمة (الأضلاع) والزوايا (الرؤوس) في المثلث.',
      explanation: 'للمثلث ٣ أضلاع و ٣ رؤوس.',
      visual: { kind: 'shape-2d', shape: 'triangle' },
      interaction: 'choices',
      choices: shuffle(['٣ أضلاع و ٣ رؤوس', '٤ أضلاع و ٤ رؤوس', '٠ أضلاع و ٠ رؤوس']),
      correctAnswer: '٣ أضلاع و ٣ رؤوس',
    },
    {
      id: 'sf-5',
      worldId: 'shapes-fractions',
      prompt: 'كَمْ عَدَدُ الأَضْلَاعِ وَالرُّؤُوسِ فِي الدَّائِرَةِ؟',
      hint: 'هل للدائرة خطوط مستقيمة أو زوايا حادة؟',
      explanation: 'الدائرة منحنية وليس لها أي أضلاع أو رؤوس (٠ أضلاع و ٠ رؤوس).',
      visual: { kind: 'shape-2d', shape: 'circle' },
      interaction: 'choices',
      choices: shuffle(['٠ أضلاع و ٠ رؤوس', '٢ أضلاع و ٢ رؤوس', '٤ أضلاع و ٤ رؤوس']),
      correctAnswer: '٠ أضلاع و ٠ رؤوس',
    },
    {
      id: 'sf-6',
      worldId: 'shapes-fractions',
      prompt: 'مَا الكَسْرُ الَّذِي يُمَثِّلُ الجُزْءَ المُلَوَّنَ؟',
      hint: 'الشكل مقسم إلى ٣ أجزاء متطابقة ولُوِّن جزء واحد منها.',
      explanation: 'جزء واحد من ٣ أجزاء متطابقة يُكتب ١/٣ (ثلث).',
      visual: { kind: 'fraction', parts: 3, shaded: 1, shape: 'rect' },
      interaction: 'choices',
      choices: ['١/٢ (نصف)', '١/٣ (ثلث)', '١/٤ (ربع)'],
      correctAnswer: '١/٣ (ثلث)',
    },
    {
      id: 'sf-7',
      worldId: 'shapes-fractions',
      prompt: 'مَا الكَسْرُ الَّذِي يُمَثِّلُ الجُزْءَ المُلَوَّنَ فِي الدَّائِرَةِ؟',
      hint: 'الدائرة مقسمة إلى ٤ أجزاء متساوية ولُوِّن جزء واحد.',
      explanation: 'جزء واحد من ٤ أجزاء متطابقة يُكتب ١/٤ (ربع).',
      visual: { kind: 'fraction', parts: 4, shaded: 1, shape: 'circle' },
      interaction: 'choices',
      choices: ['١/٤ (ربع)', '١/٣ (ثلث)', '١/٢ (نصف)'],
      correctAnswer: '١/٤ (ربع)',
    },
  ]
}

function moneyBank(): GameQuestion[] {
  return [
    {
      id: 'mn-1',
      worldId: 'money',
      prompt: 'أَعُدُّ العُمْلَاتِ النَّقْدِيَّةَ وَأَجِدُ المَجْمُوعَ:',
      hint: 'ابدأ بالورقة الأكبر: ١٠ + ٥ = ١٥، ثم أضف ٢ ثم ١!',
      explanation: '١٠ + ٥ + ٢ + ١ = ١٨ ريالاً.',
      visual: { kind: 'money-count', bills: [10, 5, 2, 1] },
      interaction: 'choices',
      choices: shuffle(['١٨ ريالاً', '١٧ ريالاً', '١٥ ريالاً', '٢٠ ريالاً']),
      correctAnswer: '١٨ ريالاً',
    },
    {
      id: 'mn-2',
      worldId: 'money',
      prompt: 'ثَمَنُ القِطَارِ ٢٦ رِيَالاً، كَوِّنِ المَبْلَغَ المُنَاسِبَ مِنْ فِئَاتِ النُّقُودِ:',
      hint: 'اضغط على ورقتين من فئة ١٠ (٢٠)، ثم ورقة ٥ (٢٥)، ثم ريال واحد!',
      explanation: '١٠ + ١٠ + ٥ + ١ = ٢٦ ريالاً.',
      visual: { kind: 'money-count', bills: [], targetPrice: 26, toyName: 'قطار الألعاب', toyEmoji: '🚂' },
      interaction: 'money-builder',
      targetAmount: 26,
      correctAnswer: '٢٦',
    },
    {
      id: 'mn-3',
      worldId: 'money',
      prompt: 'ثَمَنُ السَّيَّارَةِ ١٨ رِيَالاً، وَمَعَكَ وَرَقَتَا ٥ رِيَالاتٍ وَوَرَقَةُ ١٠ رِيَالاتٍ (٢٠ رِيَالاً). هَلْ تَسْتَطِيعُ الشِّرَاءَ؟',
      hint: 'عدّ نقودك أولاً: ١٠ + ٥ + ٥ = ٢٠. هل ٢٠ تكفي لشراء لعبة بـ ١٨؟',
      explanation: 'نعم! لأن ٢٠ ريالاً أكبر من ١٨ ريالاً.',
      visual: { kind: 'money-count', bills: [10, 5, 5], targetPrice: 18, toyName: 'سيارة السباق', toyEmoji: '🏎️' },
      interaction: 'choices',
      choices: ['نعم، تكفي', 'لا، لا تكفي'],
      correctAnswer: 'نعم، تكفي',
    },
    {
      id: 'mn-4',
      worldId: 'money',
      prompt: 'كَوِّنْ مَبْلَغَ ١٩ رِيَالاً لِشِرَاءِ الطَّائِرَةِ:',
      hint: 'تحتاج إلى: ١٠ + ٥ + ٢ + ٢ = ١٩ ريالاً (أو ١٠ + ٥ + ٢ + ١ + ١).',
      explanation: 'أحسنت! ١٩ ريالاً تكفي تماماً لشراء الطائرة.',
      visual: { kind: 'money-count', bills: [], targetPrice: 19, toyName: 'طائرة حمراء', toyEmoji: '✈️' },
      interaction: 'money-builder',
      targetAmount: 19,
      correctAnswer: '١٩',
    },
    {
      id: 'mn-5',
      worldId: 'money',
      prompt: 'ثَمَنُ الدُّبِّ ٥٥ رِيَالاً، وَمَعَكَ ٥ أوراقٍ مِنْ فِئَةِ ١٠ رِيَالاتٍ وَوَرَقَةُ ٥ رِيَالاتٍ. كَمْ مَعَكَ؟',
      hint: 'عدّ عشرات: ١٠، ٢٠، ٣٠، ٤٠، ٥٠ ثم أضف ٥!',
      explanation: '٥٠ + ٥ = ٥٥ ريالاً، ويمكنك شراء اللعبة!',
      visual: { kind: 'money-count', bills: [10, 10, 10, 10, 10, 5], targetPrice: 55, toyName: 'دب قطني', toyEmoji: '🧸' },
      interaction: 'choices',
      choices: shuffle(['٥٥ ريالاً', '٥٠ ريالاً', '٤٥ ريالاً', '٦٠ ريالاً']),
      correctAnswer: '٥٥ ريالاً',
    },
  ]
}

export function getQuestionsForWorld(worldId: WorldId): GameQuestion[] {
  switch (worldId) {
    case 'subtraction-addition':
      return shuffle(subtractionAdditionBank()).slice(0, 6)
    case 'place-value':
      return shuffle(placeValueBank()).slice(0, 6)
    case 'measurement':
      return shuffle(measurementBank()).slice(0, 6)
    case 'patterns':
      return shuffle(patternsBank()).slice(0, 5)
    case 'shapes-fractions':
      return shuffle(shapesFractionsBank()).slice(0, 6)
    case 'money':
      return shuffle(moneyBank()).slice(0, 5)
    case 'final-exam': {
      const picks = [
        ...shuffle(subtractionAdditionBank()).slice(0, 2),
        ...shuffle(placeValueBank()).slice(0, 2),
        ...shuffle(measurementBank()).slice(0, 2),
        ...shuffle(patternsBank()).slice(0, 1),
        ...shuffle(shapesFractionsBank()).slice(0, 2),
        ...shuffle(moneyBank()).slice(0, 1),
      ]
      return shuffle(picks)
    }
  }
}
