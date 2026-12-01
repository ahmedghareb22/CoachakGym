import type { FaqItem } from '@/types';

export const faqItems: FaqItem[] = [
  {
    id: 'faq-membership-included',
    category: 'membership',
    question: {
      en: 'What is included in a standard Coachak membership?',
      ar: 'ما الذي تشمله عضوية كوتشاك القياسية؟',
    },
    answer: {
      en: 'Every Essential, Pro, and Elite membership includes full access to calibrated strength floors, locker rooms with luxury bath amenities, towel service, and our digital training logbook.',
      ar: 'تشمل كل عضوية دخولاً كاملاً لصالات القوة المعايرة، غرف التبديل المجهزة بمناشف ومستلزمات استحمام فاخرة، والوصول لتطبيق متابعة التمارين.',
    },
  },
  {
    id: 'faq-freezing',
    category: 'freezing',
    question: {
      en: 'Can I freeze my membership while traveling?',
      ar: 'هل يمكنني تجميد عضويتي أثناء السفر؟',
    },
    answer: {
      en: 'Yes. Members can freeze their plan for 14 to 90 days per year directly from the member portal or at any club desk with 48 hours notice at zero penalty.',
      ar: 'نعم، يمكنك تجميد عضويتك لمدة تتراوح بين ١٤ و٩٠ يوماً سنوياً دون أي رسوم إضافية عبر إشعار مسبق قبل ٤٨ ساعة.',
    },
  },
  {
    id: 'faq-cancellation',
    category: 'policies',
    question: {
      en: 'What is the cancellation notice period?',
      ar: 'ما هي سياسة إلغاء الاشتراك؟',
    },
    answer: {
      en: 'Monthly memberships require a simple 15-day notice before your next billing date. Annual memberships run for 12 months with an option to convert to month-to-month afterward.',
      ar: 'العضويات الشهرية تتطلب إشعاراً بسيطاً قبل ١٥ يوماً من موعد الفوترة التالي، بينما تمتد الباقات السنوية لـ ١٢ شهراً مع مرونة التجديد الشهري بعدها.',
    },
  },
  {
    id: 'faq-guests',
    category: 'membership',
    question: {
      en: 'How do guest passes work?',
      ar: 'كيف تعمل دعوات الضيوف؟',
    },
    answer: {
      en: 'Performance Pro includes 2 monthly guest passes and Elite includes 5. Guests must present valid photo ID at reception and train alongside the hosting member.',
      ar: 'تمنحك باقة الأداء الاحترافي دعوتين شهرياً وباقة النخبة ٥ دعوات. يُشترط حضور الضيف مع العضو وتقديم هوية سارية عند الاستقبال.',
    },
  },
  {
    id: 'faq-lockers',
    category: 'facilities',
    question: {
      en: 'Do I need to bring my own padlock?',
      ar: 'هل أحتاج لإحضار قفل خاص للخزانة؟',
    },
    answer: {
      en: 'No. All day lockers use integrated NFC wristbands and PIN keypads. Elite members receive a permanent ventilated locker with overnight laundry service.',
      ar: 'لا حاجة لذلك؛ جميع الخزائن مزودة بأقفال رقمية ذكية وبطاقات NFC، ويحصل أعضاء النخبة على خزانة دائمة مع خدمة غسيل الملابس.',
    },
  },
  {
    id: 'faq-parking',
    category: 'facilities',
    question: {
      en: 'Is parking available at every branch?',
      ar: 'هل تتوفر مواقف للسيارات في جميع الفروع؟',
    },
    answer: {
      en: 'Yes. Downtown and Westside offer 2 hours of validated underground parking, and our Marina club includes complimentary valet and Level-2 EV chargers.',
      ar: 'نعم، تتوفر مواقف أرضية مجانية لمدة ساعتين في فرعي وسط المدينة وويست سايد، وخدمة صف السيارات مع شواحن كهربائية في فرع المارينا.',
    },
  },
  {
    id: 'faq-age',
    category: 'policies',
    question: {
      en: 'What is the minimum age to join Coachak?',
      ar: 'ما هو الحد الأدنى للعمر للانضمام؟',
    },
    answer: {
      en: 'Standard open-floor membership begins at age 18. Youth athletes aged 15–17 may train in supervised coaching sessions with signed guardian consent.',
      ar: 'العضوية المستقلة متاحة من عمر ١٨ عاماً فأكثر، كما يمكن للرياضيين بين ١٥ و١٧ عاماً التدرب ضمن حصص إشرافية بموافقة ولي الأمر.',
    },
  },
];
