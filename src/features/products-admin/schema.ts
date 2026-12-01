import { z } from 'zod';

export const PRODUCT_CATEGORIES = [
  'dumbbells',
  'apparel',
  'belts',
  'shakers',
  'bands',
  'gloves',
  'mats',
  'accessories',
] as const;

export const PRODUCT_VISUAL_KINDS = [
  'dumbbell-photo',
  'apparel-photo',
  'kettlebell-photo',
  'belt-svg',
  'shaker-svg',
  'bands-svg',
  'gloves-svg',
  'mat-svg',
  'wraps-svg',
] as const;

export const productColorInputSchema = z.object({
  name_en: z.string().trim().min(1).max(60),
  name_ar: z.string().trim().min(1).max(60),
  hex: z.string().trim().regex(/^#[0-9a-fA-F]{6}$/),
});

export const productFormSchema = z.object({
  id: z.string().trim().optional(),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  name_en: z.string().trim().min(2).max(160),
  name_ar: z.string().trim().min(2).max(160),
  subtitle_en: z.string().trim().max(200).optional().default(''),
  subtitle_ar: z.string().trim().max(200).optional().default(''),
  description_en: z.string().trim().min(4).max(2000),
  description_ar: z.string().trim().min(4).max(2000),
  price: z.number().positive().max(100000),
  compare_at_price: z.number().positive().max(100000).nullable().optional(),
  category: z.enum(PRODUCT_CATEGORIES),
  stock: z.number().int().min(0).max(100000),
  is_active: z.boolean(),
  is_featured: z.boolean(),
  visual_kind: z.enum(PRODUCT_VISUAL_KINDS).default('dumbbell-photo'),
  sizes: z.array(z.string().trim().min(1).max(40)).min(1).max(20),
  colors: z.array(productColorInputSchema).min(1).max(12),
  images: z
    .array(
      z
        .string()
        .trim()
        .url()
        .refine((u) => u.startsWith('https://') || u.startsWith('http://'), {
          message: 'Image URL must use http or https.',
        })
    )
    .max(10),
});

export type ProductFormInput = z.infer<typeof productFormSchema>;
