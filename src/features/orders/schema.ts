import { z } from 'zod';

export const ORDER_STATUS_VALUES = [
  'new',
  'confirmed',
  'shipped',
  'delivered',
  'cancelled',
] as const;

export const checkoutItemSchema = z.object({
  productId: z.string().trim().min(1).max(80),
  quantity: z.number().int().min(1).max(99),
  size: z.string().trim().min(1).max(60),
  color: z.string().trim().min(1).max(60),
});

export const checkoutOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(6).max(40),
  email: z
    .string()
    .trim()
    .email()
    .optional()
    .or(z.literal('')),
  address: z.string().trim().min(4).max(240),
  city: z.string().trim().min(2).max(100),
  notes: z.string().trim().max(500).optional().default(''),
  honeypot: z.string().max(120).optional().default(''),
  items: z.array(checkoutItemSchema).min(1).max(50),
});

export const updateOrderStatusSchema = z.object({
  orderId: z.string().trim().min(1),
  status: z.enum(ORDER_STATUS_VALUES),
});

export const updateOrderNotesSchema = z.object({
  orderId: z.string().trim().min(1),
  internalNotes: z.string().trim().max(2000),
});

export type CheckoutOrderInput = z.infer<typeof checkoutOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
export type UpdateOrderNotesInput = z.infer<typeof updateOrderNotesSchema>;
