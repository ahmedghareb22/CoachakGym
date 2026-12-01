import type { Branch } from '@/types';

export const branches: Branch[] = [
  {
    id: 'branch-downtown',
    slug: 'downtown-flagship',
    name: { en: 'Coachak Downtown Flagship', ar: 'فرع وسط المدينة الرئيسي' },
    district: { en: 'Arts District', ar: 'حي الفنون' },
    address: {
      en: '740 Mateo Street, Los Angeles, CA 90021',
      ar: '٧٤٠ شارع ماتيو، حي الفنون، لوس أنجلوس',
    },
    city: 'Los Angeles',
    country: 'US',
    phone: '+1 (310) 555-0140',
    hours: {
      en: 'Mon–Fri 5:30 AM – 11:00 PM · Sat–Sun 7:00 AM – 9:00 PM',
      ar: 'الإثنين–الجمعة ٥:٣٠ ص – ١١:٠٠ م · السبت–الأحد ٧:٠٠ ص – ٩:٠٠ م',
    },
    openingHoursSpec: ['Mo-Fr 05:30-23:00', 'Sa-Su 07:00-21:00'],
    coordinates: { lat: 34.0352, lng: -118.2328 },
    facilities: [
      { en: '12 Competition Lifting Racks', ar: '١٢ منصة رفع أثقال أولمبية' },
      { en: '40m Indoor Sprint Turf', ar: 'مضمار سرعة عشبي بطول ٤٠ متراً' },
      { en: 'Contrast Cold Plunge & Cedar Sauna', ar: 'أحواض ثلج وساونا خشب الأرز' },
      { en: 'Boxing Ring & Heavy Bag Studio', ar: 'حلبة ملاكمة واستوديو أكياس ثقيلة' },
    ],
    capacityBase: 44,
    bestTimeHint: {
      en: 'Quietest between 10:00 AM and 3:30 PM',
      ar: 'أفضل وقت هادئ بين ١٠:٠٠ صباحاً و ٣:٣٠ عصراً',
    },
  },
  {
    id: 'branch-westside',
    slug: 'westside-performance-lab',
    name: { en: 'Coachak Westside Lab', ar: 'مختبر الأداء - ويست سايد' },
    district: { en: 'Santa Monica', ar: 'سانتا مونيكا' },
    address: {
      en: '1425 Olympic Blvd, Santa Monica, CA 90404',
      ar: '١٤٢٥ بوليفارد أولمبيك، سانتا مونيكا',
    },
    city: 'Santa Monica',
    country: 'US',
    phone: '+1 (310) 555-0168',
    hours: {
      en: 'Mon–Fri 5:30 AM – 10:30 PM · Sat–Sun 7:00 AM – 8:30 PM',
      ar: 'الإثنين–الجمعة ٥:٣٠ ص – ١٠:٣٠ م · السبت–الأحد ٧:٠٠ ص – ٨:٣٠ م',
    },
    openingHoursSpec: ['Mo-Fr 05:30-22:30', 'Sa-Su 07:00-20:30'],
    coordinates: { lat: 34.0219, lng: -118.4814 },
    facilities: [
      { en: 'Biomechanics & VO2 Testing Suite', ar: 'مختبر قياسات الميكانيكا الحيوية' },
      { en: 'Calibrated Kettlebell & Dumbbell Bay', ar: 'قسم الكيتل بل والدمبل المعاير' },
      { en: 'Infrared Mobility & Reformer Studio', ar: 'استوديو المرونة بالأشعة تحت الحمراء' },
      { en: 'Member Espresso & Protein Bar', ar: 'ركن القهوة المختصة والمشروبات البروتينية' },
    ],
    capacityBase: 36,
    bestTimeHint: {
      en: 'Low crowd volume after 8:00 PM',
      ar: 'هدوء مثالي بعد الساعة ٨:٠٠ مساءً',
    },
  },
  {
    id: 'branch-marina',
    slug: 'marina-recovery-club',
    name: { en: 'Coachak Marina Club', ar: 'نادي المارينا للتعافي والقوة' },
    district: { en: 'Marina del Rey', ar: 'مارينا ديل راي' },
    address: {
      en: '4610 Admiralty Way, Marina del Rey, CA 90292',
      ar: '٤٦١٠ طريق أدميرالتي، مارينا ديل راي',
    },
    city: 'Marina del Rey',
    country: 'US',
    phone: '+1 (310) 555-0192',
    hours: {
      en: 'Daily 6:00 AM – 10:00 PM',
      ar: 'يومياً ٦:٠٠ صباحاً – ١٠:٠٠ مساءً',
    },
    openingHoursSpec: ['Mo-Su 06:00-22:00'],
    coordinates: { lat: 33.9803, lng: -118.4517 },
    facilities: [
      { en: 'Open-Air Waterfront Conditioning Deck', ar: 'تراس خارجي للتمارين على الواجهة البحرية' },
      { en: 'Dual Basalt Cold Plunges (4°C & 8°C)', ar: 'حوضا استشفاء بارد ٤° و ٨° مئوية' },
      { en: 'Dedicated Powerlifting Platforms', ar: 'منصات مخصصة لرفعات القوة' },
      { en: 'Private Valet & EV Charging', ar: 'مواقف خاصة وشحن سيارات كهربائية' },
    ],
    capacityBase: 28,
    bestTimeHint: {
      en: 'Mid-morning sun & breezy deck 9:30 AM – 1:00 PM',
      ar: 'مثالي على التراس من ٩:٣٠ صباحاً حتى ١:٠٠ ظهراً',
    },
  },
];
