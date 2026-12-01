export type Locale = 'en' | 'ar';

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface SiteConfig {
  name: string;
  tagline: LocalizedString;
  description: LocalizedString;
  legalName: string;
  email: string;
  phone: string;
  whatsapp: string;
  accentHex: string;
  currency: string;
  socials: {
    instagram: string;
    youtube: string;
    x: string;
    tiktok: string;
  };
  defaultLocale: Locale;
  locales: readonly Locale[];
}

export interface NavItem {
  key: string;
  href: string;
  label: LocalizedString;
}

export type ProductCategory =
  | 'dumbbells'
  | 'bands'
  | 'gloves'
  | 'belts'
  | 'shakers'
  | 'apparel'
  | 'mats'
  | 'accessories';

export type ProductVisualKind =
  | 'dumbbell-photo'
  | 'apparel-photo'
  | 'kettlebell-photo'
  | 'belt-svg'
  | 'shaker-svg'
  | 'bands-svg'
  | 'gloves-svg'
  | 'mat-svg'
  | 'wraps-svg';

export interface Product {
  id: string;
  slug: string;
  category: ProductCategory;
  name: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  price: number;
  compareAtPrice?: number;
  currency: string;
  inStock: boolean;
  stock?: number;
  isActive?: boolean;
  featured: boolean;
  badge?: LocalizedString;
  images?: string[];
  visualKind: ProductVisualKind;
  secondaryVisualKind: ProductVisualKind;
  imageAlt: LocalizedString;
  sizes: string[];
  colors: Array<{ name: LocalizedString; hex: string }>;
  specs: Array<{ label: LocalizedString; value: LocalizedString }>;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: LocalizedString;
  price: number;
  size: string;
  color: string;
  quantity: number;
  visualKind: ProductVisualKind;
  imageUrl?: string;
}

export type OrderStatus = 'new' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItemRecord {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  size: string;
  color: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string | null;
  address: string;
  city: string;
  notes: string;
  internalNotes: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  items?: OrderItemRecord[];
}

export interface AdminSettings {
  telegramEnabled: boolean;
  shippingFee: number;
  adminWhatsapp: string;
}

export interface PlanTier {
  id: string;
  code: 'day-pass' | 'basic' | 'pro' | 'elite';
  name: LocalizedString;
  tagline: LocalizedString;
  monthlyPrice: number;
  yearlyPrice: number;
  recommended: boolean;
  features: LocalizedString[];
  limits: {
    clubAccess: LocalizedString;
    classesPerMonth: LocalizedString;
    recoverySuite: boolean;
    personalCoaching: LocalizedString;
    guestPasses: number;
  };
}

export interface PlanAddon {
  id: string;
  name: LocalizedString;
  description: LocalizedString;
  monthlyPrice: number;
}

export interface Branch {
  id: string;
  slug: string;
  name: LocalizedString;
  district: LocalizedString;
  address: LocalizedString;
  city: string;
  country: string;
  phone: string;
  hours: LocalizedString;
  openingHoursSpec: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  facilities: LocalizedString[];
  capacityBase: number;
  bestTimeHint: LocalizedString;
}

export interface Trainer {
  id: string;
  name: LocalizedString;
  role: LocalizedString;
  specialty: LocalizedString;
  experienceYears: number;
  certifications: string[];
  bio: LocalizedString;
  usePortraitPhoto: boolean;
  photoKey?: 'trainer' | 'trainerElena' | 'trainerMarcus' | 'trainerLayla';
  initials: string;
  accentHue: string;
}

export interface GymClass {
  id: string;
  slug: string;
  title: LocalizedString;
  discipline: 'strength' | 'cardio' | 'yoga' | 'boxing' | 'recovery';
  durationMinutes: number;
  intensity: 'moderate' | 'high' | 'peak' | 'restorative';
  description: LocalizedString;
  caloriesEstimate: number;
  dayOfWeek: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  startTime: string;
  branchId: string;
  trainerId: string;
  spotsTotal: number;
  spotsTaken: number;
}

export interface FaqItem {
  id: string;
  category: 'membership' | 'freezing' | 'facilities' | 'policies';
  question: LocalizedString;
  answer: LocalizedString;
}

export interface MediaItem {
  id: string;
  category: 'strength' | 'architecture' | 'recovery' | 'community';
  title: LocalizedString;
  caption: LocalizedString;
  aspect: 'landscape' | 'portrait' | 'square';
  sourceType: 'photo' | 'vector';
  photoKey?:
    | 'hero'
    | 'strength'
    | 'recovery'
    | 'dumbbell'
    | 'apparel'
    | 'belt'
    | 'shaker'
    | 'bands'
    | 'glovesWraps'
    | 'mat'
    | 'kettlebell'
    | 'trainer';
  durationLabel?: string;
}

export interface Testimonial {
  id: string;
  memberName: LocalizedString;
  memberRole: LocalizedString;
  branchName: LocalizedString;
  metricOutcome: LocalizedString;
  quote: LocalizedString;
}

export interface MuscleGroupWorkout {
  id: 'chest' | 'back' | 'shoulders' | 'arms' | 'core' | 'legs';
  label: LocalizedString;
  focusSummary: LocalizedString;
  exercises: Array<{
    name: LocalizedString;
    setsReps: string;
    equipmentSlug: string;
  }>;
}
