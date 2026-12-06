const { PrismaClient } = require('@prisma/client')

const database = new PrismaClient()

const SAUDI_CATEGORIES = [
  'الدراسات الإسلامية',
  'اللغة العربية',
  'الرياضيات',
  'العلوم',
  'اللغة الإنجليزية',
  'الدراسات الاجتماعية',
  'المهارات والتقنية الرقمية',
  'الفنون والمهارات',
  'العلوم الثانوية',
]

const CATALOG = {
  islamic: {
    title: 'القرآن الكريم والدراسات الإسلامية',
    categoryName: 'الدراسات الإسلامية',
    description: 'دروس التوحيد والفقه والحديث والتفسير والتلاوة وفق المنهج السعودي المعتمد.',
  },
  arabic: {
    title: 'لغتي',
    categoryName: 'اللغة العربية',
    description: 'تنمية مهارات القراءة والكتابة والإملاء والتعبير والتراكيب اللغوية.',
  },
  literature: {
    title: 'الدراسات الأدبية واللغوية',
    categoryName: 'اللغة العربية',
    description: 'دراسة النصوص الأدبية والبلاغة والنحو العربي للمرحلة الثانوية.',
  },
  math: {
    title: 'الرياضيات',
    categoryName: 'الرياضيات',
    description: 'تأسيس وتطوير مهارات الحساب والجبر والهندسة والإحصاء وحل المسائل.',
  },
  science: {
    title: 'العلوم',
    categoryName: 'العلوم',
    description: 'استكشاف علوم الحياة والأرض والمادة والطاقة بأسلوب علمي مبسط.',
  },
  english: {
    title: 'اللغة الإنجليزية',
    categoryName: 'اللغة الإنجليزية',
    description: 'بناء المفردات والقواعد ومهارات الاستماع والمحادثة والقراءة باللغة الإنجليزية.',
  },
  social: {
    title: 'الدراسات الاجتماعية',
    categoryName: 'الدراسات الاجتماعية',
    description: 'التاريخ الوطني والجغرافيا والمواطنة والقيم المجتمعية في المملكة العربية السعودية.',
  },
  'digital-skills': {
    title: 'المهارات الرقمية',
    categoryName: 'المهارات والتقنية الرقمية',
    description: 'أساسيات الحاسب والبرمجة والأمن السيبراني وإنتاج المحتوى الرقمي.',
  },
  art: {
    title: 'التربية الفنية',
    categoryName: 'الفنون والمهارات',
    description: 'تنمية الحس الفني والذوق الجمالي ومهارات الرسم والتصميم والأشغال اليدوية.',
  },
  pe: {
    title: 'التربية البدنية والدفاع عن النفس',
    categoryName: 'الفنون والمهارات',
    description: 'اللياقة البدنية والمهارات الحركية والروح الرياضية والسلامة الشخصية.',
  },
  'life-skills': {
    title: 'المهارات الحياتية والأسرية',
    categoryName: 'الفنون والمهارات',
    description: 'تطوير المهارات اليومية والغذاء الصحي والتعامل الإيجابي مع الأسرة والمجتمع.',
  },
  'critical-thinking': {
    title: 'التفكير الناقد',
    categoryName: 'الدراسات الاجتماعية',
    description: 'مهارات التحليل المنطقي والاستدلال وحل المشكلات واتخاذ القرارات السليمة.',
  },
  physics: {
    title: 'الفيزياء',
    categoryName: 'العلوم الثانوية',
    description: 'قوانين الحركة والميكانيكا والكهرباء والمغناطيسية والموجات والفيزياء الحديثة.',
  },
  chemistry: {
    title: 'الكيمياء',
    categoryName: 'العلوم الثانوية',
    description: 'البنية الذرية والروابط والتفاعلات الكيميائية والحسابات الكيميائية والعضوية.',
  },
  biology: {
    title: 'الأحياء',
    categoryName: 'العلوم الثانوية',
    description: 'دراسة الكائنات الحية والخلية والوراثة وأجهزة جسم الإنسان والتنوع الحيوي.',
  },
  ecology: {
    title: 'علم البيئة',
    categoryName: 'العلوم الثانوية',
    description: 'الأنظمة البيئية والتنوع الحيوي واستدامة الموارد الطبيعية في المملكة.',
  },
  'earth-space': {
    title: 'علوم الأرض والفضاء',
    categoryName: 'العلوم الثانوية',
    description: 'الجيولوجيا والمعادن والغلاف الجوي وعلم الفلك واستكشاف الفضاء.',
  },
  history: {
    title: 'التاريخ',
    categoryName: 'الدراسات الاجتماعية',
    description: 'تاريخ المملكة العربية السعودية والعالم الإسلامي والحضارات الإنسانية.',
  },
  geography: {
    title: 'الجغرافيا',
    categoryName: 'الدراسات الاجتماعية',
    description: 'الجغرافيا الطبيعية والبشرية والخرائط والموارد في المملكة والعالم.',
  },
  'health-fitness': {
    title: 'اللياقة والثقافة الصحية',
    categoryName: 'الفنون والمهارات',
    description: 'مفاهيم التغذية السليمة والنشاط البدني والوقاية الصحية للمرحلة الثانوية.',
  },
  career: {
    title: 'التربية المهنية',
    categoryName: 'الفنون والمهارات',
    description: 'التخطيط للمستقبل المهني ومهارات سوق العمل وريادة الأعمال.',
  },
  research: {
    title: 'البحث ومصادر المعلومات',
    categoryName: 'المهارات والتقنية الرقمية',
    description: 'أساسيات البحث العلمي وتوثيق المصادر الرقمية والمكتبية.',
  },
}

function getGradeSubjects(grade: number) {
  const item = (slug: keyof typeof CATALOG, titleOverride?: string) => ({
    slug,
    title: titleOverride || CATALOG[slug].title,
    categoryName: CATALOG[slug].categoryName,
    description: CATALOG[slug].description,
    imageUrl: `/subjects/${slug}.svg`,
  })

  if (grade >= 1 && grade <= 3) {
    return [
      item('islamic'),
      item('arabic', 'لغتي'),
      item('math'),
      item('science'),
      item('english'),
      item('art'),
      item('pe'),
      item('life-skills'),
    ]
  }
  if (grade >= 4 && grade <= 6) {
    return [
      item('islamic'),
      item('arabic', 'لغتي الجميلة'),
      item('math'),
      item('science'),
      item('english'),
      item('social'),
      item('digital-skills'),
      item('art'),
      item('pe'),
      item('life-skills'),
    ]
  }
  if (grade >= 7 && grade <= 8) {
    return [
      item('islamic'),
      item('arabic', 'لغتي الخالدة'),
      item('math'),
      item('science'),
      item('english'),
      item('social'),
      item('digital-skills'),
      item('art'),
      item('pe'),
      item('life-skills'),
    ]
  }
  if (grade === 9) {
    return [
      item('islamic'),
      item('arabic', 'لغتي الخالدة'),
      item('math'),
      item('science'),
      item('english'),
      item('social'),
      item('digital-skills'),
      item('critical-thinking'),
      item('art'),
      item('pe'),
      item('life-skills'),
    ]
  }
  if (grade === 10) {
    return [
      item('islamic', 'القرآن الكريم وتفسيره'),
      item('arabic', 'الكفايات اللغوية'),
      item('math'),
      item('physics'),
      item('chemistry'),
      item('biology'),
      item('ecology'),
      item('english'),
      item('digital-skills', 'التقنية الرقمية'),
      item('critical-thinking'),
      item('health-fitness'),
      item('career'),
      item('social'),
    ]
  }
  if (grade === 11) {
    return [
      item('islamic', 'الدراسات الإسلامية'),
      item('arabic', 'الكفايات اللغوية'),
      item('math'),
      item('physics'),
      item('chemistry'),
      item('biology'),
      item('english'),
      item('digital-skills', 'التقنية الرقمية'),
      item('history'),
      item('health-fitness'),
      item('art', 'الفنون'),
    ]
  }
  return [
    item('islamic', 'الدراسات الإسلامية'),
    item('literature'),
    item('math'),
    item('physics'),
    item('chemistry'),
    item('biology'),
    item('earth-space'),
    item('english'),
    item('digital-skills', 'التقنية الرقمية'),
    item('geography'),
    item('research'),
  ]
}

async function main() {
  try {
    const SYSTEM_USER_ID = 'system_saudi_curriculum'
    await database.user.upsert({
      where: { id: SYSTEM_USER_ID },
      update: { name: 'منهج الواجب السعودي', role: 'ADMIN' },
      create: {
        id: SYSTEM_USER_ID,
        email: 'curriculum@alwajeb.sa',
        name: 'منهج الواجب السعودي',
        role: 'ADMIN',
      },
    })

    // Remove legacy placeholder courses if they have no chapters
    await database.course.deleteMany({
      where: {
        id: { in: ['01', '03'] },
        chapters: { none: {} },
      },
    })

    const categoryMap = new Map<string, string>()
    for (const name of SAUDI_CATEGORIES) {
      const cat = await database.category.upsert({
        where: { name },
        update: {},
        create: { name },
      })
      categoryMap.set(name, cat.id)
    }

    let upsertedCount = 0
    for (const term of [1, 2]) {
      for (let grade = 1; grade <= 12; grade++) {
        const subjects = getGradeSubjects(grade)
        for (const subj of subjects) {
          const id = `sa-t${term}-g${grade}-${subj.slug}`
          await database.course.upsert({
            where: { id },
            update: {
              title: subj.title,
              description: subj.description,
              imageUrl: subj.imageUrl,
              grade,
              term,
              categoryId: categoryMap.get(subj.categoryName),
              isPublished: true,
            },
            create: {
              id,
              createdById: SYSTEM_USER_ID,
              title: subj.title,
              description: subj.description,
              imageUrl: subj.imageUrl,
              grade,
              term,
              categoryId: categoryMap.get(subj.categoryName),
              isPublished: true,
            },
          })
          upsertedCount++
        }
      }
    }

    console.log(`Seeded ${SAUDI_CATEGORIES.length} categories and ${upsertedCount} Saudi curriculum courses!`)
  } catch (error) {
    console.error('Error in seed script:', error)
    process.exit(1)
  } finally {
    await database.$disconnect()
  }
}

main()
