import type { PlanAddon, PlanTier } from '@/types';

export const planTiers: PlanTier[] = [
  {
    id: 'plan-day-pass',
    code: 'day-pass',
    name: { en: 'Day Pass', ar: 'تذكرة يومية' },
    tagline: {
      en: 'Single-session open floor & locker access',
      ar: 'دخول يومي شامل لصالة الحديد والخزائن',
    },
    monthlyPrice: 35,
    yearlyPrice: 35,
    recommended: false,
    features: [
      { en: 'Full strength & conditioning floor access', ar: 'دخول كامل لصالة القوة واللياقة' },
      { en: 'Towel service & rainfall showers', ar: 'خدمة المناشف وغرف الاستحمام الفاخرة' },
      { en: '1 drop-in studio class if available', ar: 'حصة جماعية واحدة حسب التوفر' },
    ],
    limits: {
      clubAccess: { en: 'Single Club (1 Day)', ar: 'فرع واحد (يوم واحد)' },
      classesPerMonth: { en: '1 Drop-In', ar: 'حصة واحدة' },
      recoverySuite: false,
      personalCoaching: { en: 'Not included', ar: 'غير مشمول' },
      guestPasses: 0,
    },
  },
  {
    id: 'plan-basic',
    code: 'basic',
    name: { en: 'Essential', ar: 'الأساسية' },
    tagline: {
      en: 'Home branch access for consistent strength training',
      ar: 'دخول دائم لفرعك الأساسي لبناء روتين قوة منتظم',
    },
    monthlyPrice: 129,
    yearlyPrice: 109,
    recommended: false,
    features: [
      { en: 'Unlimited access to 1 selected branch', ar: 'دخول غير محدود لفرع واحد مختار' },
      { en: '4 studio classes per month', ar: '٤ حصص جماعية شهرياً' },
      { en: 'Quarterly InBody & strength baseline', ar: 'فحص تكوين الجسم وتقييم القوة ربع سنوي' },
      { en: 'Digital programming via member app', ar: 'برامج تدريبية رقمية عبر تطبيق النادي' },
    ],
    limits: {
      clubAccess: { en: '1 Home Club', ar: 'فرع واحد' },
      classesPerMonth: { en: '4 Classes / mo', ar: '٤ حصص / شهر' },
      recoverySuite: false,
      personalCoaching: { en: '1 Onboarding Session', ar: 'جلسة تقييم أولى' },
      guestPasses: 1,
    },
  },
  {
    id: 'plan-pro',
    code: 'pro',
    name: { en: 'Performance Pro', ar: 'الأداء الاحترافي' },
    tagline: {
      en: 'All-club access, unlimited classes & contrast recovery',
      ar: 'دخول جميع الفروع، حصص غير محدودة وأجنحة الاستشفاء',
    },
    monthlyPrice: 219,
    yearlyPrice: 179,
    recommended: true,
    features: [
      { en: 'Unlimited access across all Coachak clubs', ar: 'دخول غير محدود لجميع فروع كوتشاك' },
      { en: 'Unlimited Strength, Boxing, HIIT & Yoga classes', ar: 'حصص غير محدودة في القوة، الملاكمة، الهيت واليوغا' },
      { en: 'Cold plunge & infrared sauna suite access', ar: 'دخول جناح حمامات الثلج والساونا بالأشعة تحت الحمراء' },
      { en: 'Monthly 1-on-1 programming review', ar: 'مراجعة شهرية فردية للبرنامج التدريبي' },
      { en: '2 complimentary guest passes monthly', ar: 'دعوتان مجانيتان للضيوف شهرياً' },
    ],
    limits: {
      clubAccess: { en: 'All Clubs', ar: 'جميع الفروع' },
      classesPerMonth: { en: 'Unlimited', ar: 'غير محدود' },
      recoverySuite: true,
      personalCoaching: { en: 'Monthly Review', ar: 'مراجعة شهرية' },
      guestPasses: 2,
    },
  },
  {
    id: 'plan-elite',
    code: 'elite',
    name: { en: 'Elite Private', ar: 'النخبة الخاصة' },
    tagline: {
      en: 'Dedicated coach, private locker & biometric lab',
      ar: 'مدرب خاص، خزانة شخصية ومختبر قياسات حيوية',
    },
    monthlyPrice: 389,
    yearlyPrice: 329,
    recommended: false,
    features: [
      { en: 'Everything in Performance Pro', ar: 'كافة مزايا باقة الأداء الاحترافي' },
      { en: '4 private 1-on-1 coaching sessions monthly', ar: '٤ جلسات تدريب فردية خاصة شهرياً' },
      { en: 'Dedicated ventilated gear locker & laundry', ar: 'خزانة شخصية خاصة مع خدمة غسيل الملابس الرياضية' },
      { en: 'Priority class booking (14 days ahead)', ar: 'أولوية حجز الحصص قبل ١٤ يوماً' },
      { en: '15% member privilege in Coachak Shop', ar: 'خصم ١٥٪ دائم في متجر المعدات والملابس' },
    ],
    limits: {
      clubAccess: { en: 'All Clubs + VIP Lounge', ar: 'جميع الفروع + صالة النخبة' },
      classesPerMonth: { en: 'Unlimited + Priority', ar: 'غير محدود + أولوية الحجز' },
      recoverySuite: true,
      personalCoaching: { en: '4 Private Sessions / mo', ar: '٤ جلسات خاصة / شهر' },
      guestPasses: 5,
    },
  },
];

export const planAddons: PlanAddon[] = [
  {
    id: 'addon-recovery',
    name: { en: 'Contrast Recovery Unlimited', ar: 'باقة الاستشفاء الحراري المفتوحة' },
    description: {
      en: 'Add daily infrared sauna, 4°C cold plunge, and pneumatic compression boots to Essential.',
      ar: 'أضف دخول الساونا وحمامات الثلج وأحذية الضغط الهوائي اليومية لباقة الأساسية.',
    },
    monthlyPrice: 49,
  },
  {
    id: 'addon-locker',
    name: { en: 'Dedicated Overnight Locker', ar: 'خزانة شخصية مخصصة' },
    description: {
      en: 'Keep lifting shoes, belts, and wraps permanently stored at your home club.',
      ar: 'احتفظ بأحذية الرفع والأحزمة والأربطة بشكل دائم في ناديك المفضل.',
    },
    monthlyPrice: 35,
  },
  {
    id: 'addon-coaching-pack',
    name: { en: 'Bi-Weekly Form & Periodization Audit', ar: 'متابعة أسبوعية لتكنيك الأداء والأوزان' },
    description: {
      en: 'Two 45-minute private technical coaching check-ins every month.',
      ar: 'جلستان فرديتان شهرياً لمدة ٤٥ دقيقة لمراجعة التكنيك وتطوير الأوزان.',
    },
    monthlyPrice: 120,
  },
];
