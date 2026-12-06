export type StageId = 'primary' | 'middle' | 'high'

export interface SubjectDefinition {
  slug: string
  title: string
  categoryName: string
  description: string
  imageUrl: string
  accentColor: string
}

export interface StageDefinition {
  id: StageId
  label: string
  sub: string
  iconClass: 'amber' | 'coral' | 'mint'
  iconLetter: string
  grades: { id: number; name: string; fullName: string; stage: string }[]
}

export const GRADE_NAMES: Record<number, string> = {
  1: 'الأول الابتدائي',
  2: 'الثاني الابتدائي',
  3: 'الثالث الابتدائي',
  4: 'الرابع الابتدائي',
  5: 'الخامس الابتدائي',
  6: 'السادس الابتدائي',
  7: 'الأول المتوسط',
  8: 'الثاني المتوسط',
  9: 'الثالث المتوسط',
  10: 'الأول الثانوي',
  11: 'الثاني الثانوي',
  12: 'الثالث الثانوي',
}

const ORDINALS_AR: Record<number, string> = {
  1: 'الأول',
  2: 'الثاني',
  3: 'الثالث',
  4: 'الرابع',
  5: 'الخامس',
  6: 'السادس',
}

export const SAUDI_STAGES: StageDefinition[] = [
  {
    id: 'primary',
    label: 'المرحلة الابتدائية',
    sub: '٦ صفوف · من الأول إلى السادس الابتدائي',
    iconClass: 'amber',
    iconLetter: 'ا',
    grades: [1, 2, 3, 4, 5, 6].map((n) => ({
      id: n,
      name: `الصف ${ORDINALS_AR[n]}`,
      fullName: GRADE_NAMES[n],
      stage: 'ابتدائي',
    })),
  },
  {
    id: 'middle',
    label: 'المرحلة المتوسطة',
    sub: '٣ صفوف · من الأول إلى الثالث المتوسط',
    iconClass: 'coral',
    iconLetter: 'م',
    grades: [7, 8, 9].map((n, i) => ({
      id: n,
      name: `الصف ${ORDINALS_AR[i + 1]}`,
      fullName: GRADE_NAMES[n],
      stage: 'متوسط',
    })),
  },
  {
    id: 'high',
    label: 'المرحلة الثانوية',
    sub: '٣ صفوف · من الأول إلى الثالث الثانوي',
    iconClass: 'mint',
    iconLetter: 'ث',
    grades: [10, 11, 12].map((n, i) => ({
      id: n,
      name: `الصف ${ORDINALS_AR[i + 1]}`,
      fullName: GRADE_NAMES[n],
      stage: 'ثانوي',
    })),
  },
]

export const SAUDI_CATEGORIES = [
  'الدراسات الإسلامية',
  'اللغة العربية',
  'الرياضيات',
  'العلوم',
  'اللغة الإنجليزية',
  'الدراسات الاجتماعية',
  'المهارات والتقنية الرقمية',
  'الفنون والمهارات',
  'العلوم الثانوية',
] as const

const SUBJECT_CATALOG: Record<string, Omit<SubjectDefinition, 'imageUrl'>> = {
  islamic: {
    slug: 'islamic',
    title: 'القرآن الكريم والدراسات الإسلامية',
    categoryName: 'الدراسات الإسلامية',
    description: 'دروس التوحيد والفقه والحديث والتفسير والتلاوة وفق المنهج السعودي المعتمد.',
    accentColor: '#2FCB8E',
  },
  arabic: {
    slug: 'arabic',
    title: 'لغتي',
    categoryName: 'اللغة العربية',
    description: 'تنمية مهارات القراءة والكتابة والإملاء والتعبير والتراكيب اللغوية.',
    accentColor: '#5BA8FF',
  },
  literature: {
    slug: 'literature',
    title: 'الدراسات الأدبية واللغوية',
    categoryName: 'اللغة العربية',
    description: 'دراسة النصوص الأدبية والبلاغة والنحو العربي للمرحلة الثانوية.',
    accentColor: '#5BA8FF',
  },
  math: {
    slug: 'math',
    title: 'الرياضيات',
    categoryName: 'الرياضيات',
    description: 'تأسيس وتطوير مهارات الحساب والجبر والهندسة والإحصاء وحل المسائل.',
    accentColor: '#FFC83D',
  },
  science: {
    slug: 'science',
    title: 'العلوم',
    categoryName: 'العلوم',
    description: 'استكشاف علوم الحياة والأرض والمادة والطاقة بأسلوب علمي مبسط.',
    accentColor: '#22C55E',
  },
  english: {
    slug: 'english',
    title: 'اللغة الإنجليزية',
    categoryName: 'اللغة الإنجليزية',
    description: 'بناء المفردات والقواعد ومهارات الاستماع والمحادثة والقراءة باللغة الإنجليزية.',
    accentColor: '#FF8C5A',
  },
  social: {
    slug: 'social',
    title: 'الدراسات الاجتماعية',
    categoryName: 'الدراسات الاجتماعية',
    description: 'التاريخ الوطني والجغرافيا والمواطنة والقيم المجتمعية في المملكة العربية السعودية.',
    accentColor: '#E5524B',
  },
  'digital-skills': {
    slug: 'digital-skills',
    title: 'المهارات الرقمية',
    categoryName: 'المهارات والتقنية الرقمية',
    description: 'أساسيات الحاسب والبرمجة والأمن السيبراني وإنتاج المحتوى الرقمي.',
    accentColor: '#38BDF8',
  },
  art: {
    slug: 'art',
    title: 'التربية الفنية',
    categoryName: 'الفنون والمهارات',
    description: 'تنمية الحس الفني والذوق الجمالي ومهارات الرسم والتصميم والأشغال اليدوية.',
    accentColor: '#F472B6',
  },
  pe: {
    slug: 'pe',
    title: 'التربية البدنية والدفاع عن النفس',
    categoryName: 'الفنون والمهارات',
    description: 'اللياقة البدنية والمهارات الحركية والروح الرياضية والسلامة الشخصية.',
    accentColor: '#FB923C',
  },
  'life-skills': {
    slug: 'life-skills',
    title: 'المهارات الحياتية والأسرية',
    categoryName: 'الفنون والمهارات',
    description: 'تطوير المهارات اليومية والغذاء الصحي والتعامل الإيجابي مع الأسرة والمجتمع.',
    accentColor: '#A78BFA',
  },
  'critical-thinking': {
    slug: 'critical-thinking',
    title: 'التفكير الناقد',
    categoryName: 'الدراسات الاجتماعية',
    description: 'مهارات التحليل المنطقي والاستدلال وحل المشكلات واتخاذ القرارات السليمة.',
    accentColor: '#FBBF24',
  },
  physics: {
    slug: 'physics',
    title: 'الفيزياء',
    categoryName: 'العلوم الثانوية',
    description: 'قوانين الحركة والميكانيكا والكهرباء والمغناطيسية والموجات والفيزياء الحديثة.',
    accentColor: '#8B5CF6',
  },
  chemistry: {
    slug: 'chemistry',
    title: 'الكيمياء',
    categoryName: 'العلوم الثانوية',
    description: 'البنية الذرية والروابط والتفاعلات الكيميائية والحسابات الكيميائية والعضوية.',
    accentColor: '#F97316',
  },
  biology: {
    slug: 'biology',
    title: 'الأحياء',
    categoryName: 'العلوم الثانوية',
    description: 'دراسة الكائنات الحية والخلية والوراثة وأجهزة جسم الإنسان والتنوع الحيوي.',
    accentColor: '#10B981',
  },
  ecology: {
    slug: 'ecology',
    title: 'علم البيئة',
    categoryName: 'العلوم الثانوية',
    description: 'الأنظمة البيئية والتنوع الحيوي واستدامة الموارد الطبيعية في المملكة.',
    accentColor: '#34D399',
  },
  'earth-space': {
    slug: 'earth-space',
    title: 'علوم الأرض والفضاء',
    categoryName: 'العلوم الثانوية',
    description: 'الجيولوجيا والمعادن والغلاف الجوي وعلم الفلك واستكشاف الفضاء.',
    accentColor: '#6366F1',
  },
  history: {
    slug: 'history',
    title: 'التاريخ',
    categoryName: 'الدراسات الاجتماعية',
    description: 'تاريخ المملكة العربية السعودية والعالم الإسلامي والحضارات الإنسانية.',
    accentColor: '#D97706',
  },
  geography: {
    slug: 'geography',
    title: 'الجغرافيا',
    categoryName: 'الدراسات الاجتماعية',
    description: 'الجغرافيا الطبيعية والبشرية والخرائط والموارد في المملكة والعالم.',
    accentColor: '#0EA5E9',
  },
  'health-fitness': {
    slug: 'health-fitness',
    title: 'اللياقة والثقافة الصحية',
    categoryName: 'الفنون والمهارات',
    description: 'مفاهيم التغذية السليمة والنشاط البدني والوقاية الصحية للمرحلة الثانوية.',
    accentColor: '#EC4899',
  },
  career: {
    slug: 'career',
    title: 'التربية المهنية',
    categoryName: 'الفنون والمهارات',
    description: 'التخطيط للمستقبل المهني ومهارات سوق العمل وريادة الأعمال.',
    accentColor: '#14B8A6',
  },
  research: {
    slug: 'research',
    title: 'البحث ومصادر المعلومات',
    categoryName: 'المهارات والتقنية الرقمية',
    description: 'أساسيات البحث العلمي وتوثيق المصادر الرقمية والمكتبية.',
    accentColor: '#60A5FA',
  },
}

function makeSubject(slug: string, overrides?: Partial<Omit<SubjectDefinition, 'slug' | 'imageUrl'>>): SubjectDefinition {
  const base = SUBJECT_CATALOG[slug]
  return {
    ...base,
    ...overrides,
    slug,
    imageUrl: `/subjects/${slug}.svg`,
  }
}

export function getSubjectsForGrade(grade: number): SubjectDefinition[] {
  if (grade >= 1 && grade <= 3) {
    return [
      makeSubject('islamic'),
      makeSubject('arabic', { title: 'لغتي' }),
      makeSubject('math'),
      makeSubject('science'),
      makeSubject('english'),
      makeSubject('art'),
      makeSubject('pe'),
      makeSubject('life-skills'),
    ]
  }

  if (grade >= 4 && grade <= 6) {
    return [
      makeSubject('islamic'),
      makeSubject('arabic', { title: 'لغتي الجميلة' }),
      makeSubject('math'),
      makeSubject('science'),
      makeSubject('english'),
      makeSubject('social'),
      makeSubject('digital-skills'),
      makeSubject('art'),
      makeSubject('pe'),
      makeSubject('life-skills'),
    ]
  }

  if (grade >= 7 && grade <= 8) {
    return [
      makeSubject('islamic'),
      makeSubject('arabic', { title: 'لغتي الخالدة' }),
      makeSubject('math'),
      makeSubject('science'),
      makeSubject('english'),
      makeSubject('social'),
      makeSubject('digital-skills'),
      makeSubject('art'),
      makeSubject('pe'),
      makeSubject('life-skills'),
    ]
  }

  if (grade === 9) {
    return [
      makeSubject('islamic'),
      makeSubject('arabic', { title: 'لغتي الخالدة' }),
      makeSubject('math'),
      makeSubject('science'),
      makeSubject('english'),
      makeSubject('social'),
      makeSubject('digital-skills'),
      makeSubject('critical-thinking'),
      makeSubject('art'),
      makeSubject('pe'),
      makeSubject('life-skills'),
    ]
  }

  if (grade === 10) {
    return [
      makeSubject('islamic', { title: 'القرآن الكريم وتفسيره' }),
      makeSubject('arabic', { title: 'الكفايات اللغوية' }),
      makeSubject('math'),
      makeSubject('physics'),
      makeSubject('chemistry'),
      makeSubject('biology'),
      makeSubject('ecology'),
      makeSubject('english'),
      makeSubject('digital-skills', { title: 'التقنية الرقمية' }),
      makeSubject('critical-thinking'),
      makeSubject('health-fitness'),
      makeSubject('career'),
      makeSubject('social'),
    ]
  }

  if (grade === 11) {
    return [
      makeSubject('islamic', { title: 'الدراسات الإسلامية' }),
      makeSubject('arabic', { title: 'الكفايات اللغوية' }),
      makeSubject('math'),
      makeSubject('physics'),
      makeSubject('chemistry'),
      makeSubject('biology'),
      makeSubject('english'),
      makeSubject('digital-skills', { title: 'التقنية الرقمية' }),
      makeSubject('history'),
      makeSubject('health-fitness'),
      makeSubject('art', { title: 'الفنون' }),
    ]
  }

  if (grade === 12) {
    return [
      makeSubject('islamic', { title: 'الدراسات الإسلامية' }),
      makeSubject('literature'),
      makeSubject('math'),
      makeSubject('physics'),
      makeSubject('chemistry'),
      makeSubject('biology'),
      makeSubject('earth-space'),
      makeSubject('english'),
      makeSubject('digital-skills', { title: 'التقنية الرقمية' }),
      makeSubject('geography'),
      makeSubject('research'),
    ]
  }

  return []
}

export function getGradeLabel(grade?: number | null): string {
  if (!grade) return ''
  return GRADE_NAMES[grade] || `الصف ${grade}`
}

export function getStageForGrade(grade: number): StageDefinition | undefined {
  return SAUDI_STAGES.find((stage) => stage.grades.some((g) => g.id === grade))
}

export function getTermSlug(term?: number | null): 'first-term' | 'second-term' {
  return term === 2 ? 'second-term' : 'first-term'
}

export function getTermLabel(term?: number | null): string {
  return term === 2 ? 'الفصل الدراسي الثاني' : 'الفصل الدراسي الأول'
}

export function parseTermSlug(termSlug: string): 1 | 2 | null {
  if (termSlug === 'first-term') return 1
  if (termSlug === 'second-term') return 2
  return null
}

export const ALL_SUBJECT_SLUGS = Object.keys(SUBJECT_CATALOG)
