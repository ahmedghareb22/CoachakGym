import type { MediaItem } from '@/types';

export const mediaItems: MediaItem[] = [
  {
    id: 'med-1',
    category: 'architecture',
    title: { en: 'Main Lifting Nave · Downtown', ar: 'قاعة الرفع الرئيسية · وسط المدينة' },
    caption: {
      en: 'Twelve calibrated Olympic racks framed by monolithic black concrete.',
      ar: 'اثنتا عشرة منصة أولمبية محاطة بتصميم خرساني أسود معماري.',
    },
    aspect: 'landscape',
    sourceType: 'photo',
    photoKey: 'hero',
    durationLabel: '01:42',
  },
  {
    id: 'med-2',
    category: 'strength',
    title: { en: 'Sprint Turf & Deadlift Platforms', ar: 'مضمار السرعة ومنصات السحب' },
    caption: {
      en: '40-meter sled track directly adjacent to competition deadlift bays.',
      ar: 'مضمار ٤٠ متراً لدفع الزلاجات بمحاذاة منصات الرفعة الميتة.',
    },
    aspect: 'landscape',
    sourceType: 'photo',
    photoKey: 'strength',
    durationLabel: '02:15',
  },
  {
    id: 'med-3',
    category: 'recovery',
    title: { en: 'Basalt Cold Plunge & Cedar Sauna', ar: 'أحواض البازلت الباردة وساونا الأرز' },
    caption: {
      en: 'Contrast hydrotherapy calibrated at 4°C plunge and 88°C dry Finnish heat.',
      ar: 'استشفاء متباين بدرجة ٤° مئوية للأحواض الباردة و٨٨° للساونا.',
    },
    aspect: 'landscape',
    sourceType: 'photo',
    photoKey: 'recovery',
  },
  {
    id: 'med-4',
    category: 'community',
    title: { en: 'Morning Coaching Briefing', ar: 'جلسة التوجيه الصباحية' },
    caption: {
      en: 'Coach Tariq breaking down bar path mechanics before the 7:00 AM block.',
      ar: 'الكابتن طارق يراجع مسار البار قبل انطلاق حصة الساعة السابعة صباحاً.',
    },
    aspect: 'portrait',
    sourceType: 'photo',
    photoKey: 'trainer',
  },
  {
    id: 'med-5',
    category: 'strength',
    title: { en: 'Custom Knurled Ironware', ar: 'معدات الحديد المحززة المعايرة' },
    caption: {
      en: 'Every dumbbell calibrated within ±10g tolerance and finished in lime anodize.',
      ar: 'كل دمبل معاير بدقة ±١٠ غرام بتشطيب مؤكسد مميز.',
    },
    aspect: 'square',
    sourceType: 'photo',
    photoKey: 'dumbbell',
  },
  {
    id: 'med-6',
    category: 'community',
    title: { en: 'Heavyweight Training Uniform', ar: 'زي التدريب الثقيل' },
    caption: {
      en: '480GSM organic cotton apparel built for warmups and recovery hours.',
      ar: 'ملابس قطن عضوي ٤٨٠ جم مصممة للإحماء وما بعد التمرين.',
    },
    aspect: 'square',
    sourceType: 'photo',
    photoKey: 'apparel',
  },
  {
    id: 'med-7',
    category: 'strength',
    title: { en: 'Competition Cast Iron Kettlebells', ar: 'كيتل بل الحديد المصبوب الاحترافي' },
    caption: {
      en: 'Single-piece gravity-cast ironware balanced for high-output ballistic work.',
      ar: 'قطع حديدية مصبوبة بتوازن دقيق لتمارين القوة الانفجارية والتأرجح.',
    },
    aspect: 'square',
    sourceType: 'photo',
    photoKey: 'kettlebell',
  },
  {
    id: 'med-8',
    category: 'architecture',
    title: { en: '10mm Full-Grain Leather Craft', ar: 'حرفية الجلود الطبيعية ١٠ مم' },
    caption: {
      en: 'Powder-coated steel buckles paired with vegetable-tanned harness leather.',
      ar: 'أحزمة رفع أثقال جلدية طبيعية مع أبازيم فولاذية مطلية حرارياً.',
    },
    aspect: 'landscape',
    sourceType: 'photo',
    photoKey: 'belt',
  },
  {
    id: 'med-9',
    category: 'recovery',
    title: { en: 'Mobility & Flow Studio Deck', ar: 'منصة المرونة والتعافي الحركي' },
    caption: {
      en: 'Natural tree-rubber alignment mats and woven resistance stations.',
      ar: 'سجادات مطاط طبيعي بدقة محاذاة ليزرية وأربطة مقاومة قماشية.',
    },
    aspect: 'landscape',
    sourceType: 'photo',
    photoKey: 'mat',
  },
];
