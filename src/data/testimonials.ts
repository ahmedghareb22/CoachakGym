import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    memberName: { en: 'Nadia Al-Khater', ar: 'نادية الخاطر' },
    memberRole: { en: 'Architect · Member since 2024', ar: 'مهندسة معمارية · عضوة منذ ٢٠٢٤' },
    branchName: { en: 'Downtown Flagship', ar: 'فرع وسط المدينة' },
    metricOutcome: { en: '+42 kg Deadlift in 16 Weeks', ar: '+٤٢ كجم في الرفعة الميتة خلال ١٦ أسبوعاً' },
    quote: {
      en: 'I joined with chronic lower-back stiffness from studio desk hours. Sixteen weeks of Barbell Architecture and contrast recovery completely rebuilt my posture and pushed my deadlift from 65 kg to 107 kg.',
      ar: 'انضممت وأنا أعاني من تيبس أسفل الظهر بسبب ساعات العمل الطويلة. خلال ١٦ أسبوعاً من تمارين البار والاستشفاء تغيرت لياقتي بالكامل وارتفع وزني في الرفعة الميتة من ٦٥ إلى ١٠٧ كجم.',
    },
  },
  {
    id: 'test-2',
    memberName: { en: 'David Lindqvist', ar: 'ديفيد ليندكفيست' },
    memberRole: { en: 'Product Director · Member since 2023', ar: 'مدير منتجات · عضو منذ ٢٠٢٣' },
    branchName: { en: 'Westside Lab', ar: 'مختبر ويست سايد' },
    metricOutcome: { en: '-9.4% Body Fat in 12 Weeks', ar: 'انخفاض الدهون بنسبة ٩.٤٪ في ١٢ أسبوعاً' },
    quote: {
      en: 'No crowded racks or chaotic music. Coachak feels like a quiet performance studio where every barbell, kettlebell, and class block has a clear purpose.',
      ar: 'لا زحام عشوائي ولا ضوضاء مزعجة. كوتشاك يمنحك بيئة أداء هادئة ومدروسة تجعل كل دقيقة تمرين مثمرة.',
    },
  },
  {
    id: 'test-3',
    memberName: { en: 'Omar Farouk', ar: 'عمر فاروق' },
    memberRole: { en: 'Endurance Triathlete · Elite Member', ar: 'رياضي ثلاثي · عضو النخبة' },
    branchName: { en: 'Marina Club', ar: 'نادي المارينا' },
    metricOutcome: { en: '18 min Shaved off Half-Marathon', ar: 'تحسن ١٨ دقيقة في نصف الماراثون' },
    quote: {
      en: 'Pairing twice-weekly posterior chain strength with the 4°C plunge suite kept my knees resilient through peak marathon mileage.',
      ar: 'الجمع بين تمارين القوة الأسبوعية وحمام الثلج بدرجة ٤° مئوية حافظ على قوة مفاصلي خلال ذروة الاستعداد للسباق.',
    },
  },
];
