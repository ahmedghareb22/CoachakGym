import type { Trainer } from '@/types';

export const trainers: Trainer[] = [
  {
    id: 'trainer-tariq',
    name: { en: 'Tariq Al-Mansoor', ar: 'طارق المنصور' },
    role: { en: 'Head of Strength Performance', ar: 'رئيس قسم القوة والأداء' },
    specialty: { en: 'Olympic Lifting & Barbell Mechanics', ar: 'رفع الأثقال الأولمبي وميكانيكا البار' },
    experienceYears: 12,
    certifications: ['CSCS', 'USAW Level 2', 'FRCms'],
    bio: {
      en: 'Former national weightlifter focused on building pain-free maximal force and crisp technical movement across every squat, pull, and press.',
      ar: 'رباع دولي سابق متخصص في بناء القوة القصوى الآمنة وصقل الأداء الحركي الدقيق في جميع تمارين البار.',
    },
    usePortraitPhoto: true,
    initials: 'TM',
    accentHue: '#C6FF3D',
  },
  {
    id: 'trainer-elena',
    name: { en: 'Elena Vance', ar: 'إيلينا فانس' },
    role: { en: 'Conditioning & Boxing Director', ar: 'مديرة اللياقة والملاكمة' },
    specialty: { en: 'Metabolic Conditioning & Ring Footwork', ar: 'التحمل الأيضي ومهارات الملاكمة' },
    experienceYears: 9,
    certifications: ['NASM-PES', 'USA Boxing Coach', 'EXOS-XPS'],
    bio: {
      en: 'Combines tactical boxing combinations with structured heart-rate zone intervals to build relentless work capacity.',
      ar: 'تدمج تكتيكات الملاكمة مع تدريبات النبض المتقطعة لرفع كفاءة التحمل والسرعة الحركية.',
    },
    usePortraitPhoto: false,
    initials: 'EV',
    accentHue: '#A3E635',
  },
  {
    id: 'trainer-marcus',
    name: { en: 'Marcus Chen', ar: 'ماركوس تشين' },
    role: { en: 'Mobility & Contrast Recovery Lead', ar: 'أخصائي المرونة والاستشفاء' },
    specialty: { en: 'Joint Longevity, Yoga & Breathwork', ar: 'مرونة المفاصل، اليوغا والتنفس' },
    experienceYears: 10,
    certifications: ['DPT', 'RYT-500', 'Oxygen Advantage'],
    bio: {
      en: 'Doctor of Physical Therapy bridging heavy strength days with targeted spinal decompression, loaded stretching, and cold exposure.',
      ar: 'دكتور علاج طبيعي يربط بين أيام القوة الثقيلة وتمارين فك الضغط المفصلي والتعافي الحراري.',
    },
    usePortraitPhoto: false,
    initials: 'MC',
    accentHue: '#D9F99D',
  },
  {
    id: 'trainer-layla',
    name: { en: 'Layla Haddad', ar: 'ليلى حداد' },
    role: { en: 'Hypertrophy & Athlete Nutrition Coach', ar: 'مدربة البناء العضلي والتغذية' },
    specialty: { en: 'Body Recomposition & Tempo Training', ar: 'إعادة تشكيل الجسم والتدريب الإيقاعي' },
    experienceYears: 8,
    certifications: ['ISSN-SNS', 'Precision Nutrition L2', 'Poliquin L2'],
    bio: {
      en: 'Designs periodized hypertrophy blocks and sustainable protein-forward nutrition protocols tailored to busy professionals.',
      ar: 'تصمم برامج تضخيم عضلي مدروسة مع أنظمة تغذية عملية تناسب نمط الحياة المهني السريع.',
    },
    usePortraitPhoto: false,
    initials: 'LH',
    accentHue: '#BEF264',
  },
];
