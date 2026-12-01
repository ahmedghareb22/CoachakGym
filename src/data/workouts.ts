import type { MuscleGroupWorkout } from '@/types';

export const muscleWorkouts: MuscleGroupWorkout[] = [
  {
    id: 'chest',
    label: { en: 'Chest & Anterior Press', ar: 'الصدر والضغط الأمامي' },
    focusSummary: {
      en: 'Sternal & clavicular pressing strength with controlled eccentric tempo.',
      ar: 'بناء قوة الضغط الصدري مع التحكم الكامل في مرحلة النزول.',
    },
    exercises: [
      { name: { en: '30° Incline Dumbbell Press', ar: 'ضغط دمبل مائل ٣٠ درجة' }, setsReps: '4 × 8', equipmentSlug: 'calibrated-hex-dumbbell-pair' },
      { name: { en: 'Weighted Ring Dips', ar: 'غطس الحلقات بأوزان إضافية' }, setsReps: '3 × 10', equipmentSlug: 'pro-10mm-leather-lifting-belt' },
    ],
  },
  {
    id: 'back',
    label: { en: 'Upper Back & Posterior Pull', ar: 'الظهر والسحب الخلفي' },
    focusSummary: {
      en: 'Scapular retraction, lat width, and heavy hip-hinge stability.',
      ar: 'تطوير عرض الظهر وثبات لوحي الكتف وقوة السحب.',
    },
    exercises: [
      { name: { en: 'Chest-Supported Dumbbell Row', ar: 'تجديف دمبل مدعوم الصدر' }, setsReps: '4 × 10', equipmentSlug: 'calibrated-hex-dumbbell-pair' },
      { name: { en: 'Weighted Pull-Ups', ar: 'عقلة بأوزان إضافية' }, setsReps: '4 × 6', equipmentSlug: 'carbon-palm-training-gloves' },
    ],
  },
  {
    id: 'shoulders',
    label: { en: 'Deltoids & Overhead Stability', ar: 'الأكتاف والثبات العلوي' },
    focusSummary: {
      en: '3D deltoid hypertrophy paired with rotator cuff resilience.',
      ar: 'تقوية رؤوس الكتف الثلاثة مع حماية الأوتار الدوارة.',
    },
    exercises: [
      { name: { en: 'Seated Arnold Dumbbell Press', ar: 'ضغط أرنولد جالس بالدمبل' }, setsReps: '4 × 8', equipmentSlug: 'competition-wrist-wraps-pair' },
      { name: { en: 'Band-Resisted Face Pulls', ar: 'سحب للوجه بأربطة المقاومة' }, setsReps: '3 × 15', equipmentSlug: 'progressive-fabric-resistance-set' },
    ],
  },
  {
    id: 'arms',
    label: { en: 'Biceps, Triceps & Forearms', ar: 'الذراعان والساعدان' },
    focusSummary: {
      en: 'Strict isolation mechanics for elbow stability and grip endurance.',
      ar: 'تمارين عزل دقيقة لقوة القبضة وحجم الذراعين.',
    },
    exercises: [
      { name: { en: 'Incline Hammer Dumbbell Curl', ar: 'ثني المطرقة المائل بالدمبل' }, setsReps: '3 × 12', equipmentSlug: 'calibrated-hex-dumbbell-pair' },
      { name: { en: 'Overhead EZ-Extension', ar: 'مد الترايسبس خلف الرأس' }, setsReps: '3 × 12', equipmentSlug: 'competition-wrist-wraps-pair' },
    ],
  },
  {
    id: 'core',
    label: { en: 'Core Bracing & Rotational Power', ar: 'الجذع والثبات الدوراني' },
    focusSummary: {
      en: 'Anti-rotation and spinal bracing engineered for compound lifts.',
      ar: 'مقاومة الدوران وثبات العمود الفقري لدعم الرفعات الثقيلة.',
    },
    exercises: [
      { name: { en: 'Pallof Band Press', ar: 'ضغط بالوف بأربطة المقاومة' }, setsReps: '3 × 12 / side', equipmentSlug: 'progressive-fabric-resistance-set' },
      { name: { en: 'Hanging Leg Raises', ar: 'رفع الساقين معلقاً' }, setsReps: '4 × 10', equipmentSlug: 'natural-rubber-mobility-mat' },
    ],
  },
  {
    id: 'legs',
    label: { en: 'Quads, Hamstrings & Glutes', ar: 'الأرجل والأرداف' },
    focusSummary: {
      en: 'Unilateral balance, explosive drive, and deep knee flexion strength.',
      ar: 'قوة الدفع السفلي والتوازن الأحادي للأرجل والوركين.',
    },
    exercises: [
      { name: { en: 'Bulgarian Split Squat', ar: 'سكوات بلغاري بالدمبل' }, setsReps: '4 × 8 / leg', equipmentSlug: 'calibrated-hex-dumbbell-pair' },
      { name: { en: 'Romanian Deadlift', ar: 'رفعة ميتة رومانية' }, setsReps: '4 × 8', equipmentSlug: 'pro-10mm-leather-lifting-belt' },
    ],
  },
];
