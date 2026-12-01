'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCartStore } from '@/features/cart/cart.store';
import { formatCurrency } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProductVisual } from '@/features/shop/components/ProductVisual';

const checkoutSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  address: z.string().min(5),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

function createOrderCode(): string {
  return `CHK-${Date.now().toString().slice(-6)}`;
}

export function CartDrawer() {
  const locale = useLocale() as Locale;
  const t = useTranslations('cart');
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const setOpen = useCartStore((s) => s.setOpen);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderRef, setOrderRef] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleClose = () => {
    setOpen(false);
    window.setTimeout(() => setStep('bag'), 200);
  };

  const onSubmit = () => {
    setOrderRef(createOrderCode());
    clearCart();
    reset();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t('title')}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70"
          />

          <motion.aside
            initial={{ x: locale === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: locale === 'ar' ? '-100%' : '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-s border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-6 py-4">
              <h2 className="font-display-heading text-xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
                {t('title')}
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {step === 'confirmed' ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <CheckCircle2 className="h-10 w-10 text-[var(--accent-text)]" />
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('orderConfirmed')}</h3>
                  <p className="font-mono text-sm font-semibold tabular-nums text-[var(--accent-text)]">
                    #{orderRef}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{t('orderNote')}</p>
                  <Button onClick={handleClose} className="mt-2">
                    {t('backToBag')}
                  </Button>
                </div>
              ) : items.length === 0 ? (
                <p className="py-12 text-center text-sm text-[var(--text-muted)]">{t('empty')}</p>
              ) : step === 'bag' ? (
                <div className="flex flex-col gap-5">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      className="flex gap-4 border-b border-[var(--border-hairline)] pb-5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)]">
                        <ProductVisual kind={item.visualKind} alt={pickLocalized(item.name, locale)} />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[var(--text-primary)]">
                              {pickLocalized(item.name, locale)}
                            </p>
                            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                              {item.size} · {item.color}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.size, item.color)}
                            aria-label={t('remove')}
                            className="text-[var(--text-muted)] hover:text-red-500 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-md border border-[var(--border-hairline)]">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                              }
                              className="flex h-7 w-7 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-mono text-sm font-semibold tabular-nums text-[var(--text-primary)]">
                            {formatCurrency(item.price * item.quantity, locale)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                  <Input
                    label={t('fullName')}
                    error={errors.fullName ? 'Required' : undefined}
                    {...register('fullName')}
                  />
                  <Input
                    type="email"
                    label={t('email')}
                    error={errors.email ? 'Valid email required' : undefined}
                    {...register('email')}
                  />
                  <Input
                    label={t('phone')}
                    error={errors.phone ? 'Required' : undefined}
                    {...register('phone')}
                  />
                  <Input
                    label={t('address')}
                    error={errors.address ? 'Required' : undefined}
                    {...register('address')}
                  />
                </form>
              )}
            </div>

            {items.length > 0 && step !== 'confirmed' && (
              <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">{t('subtotal')}</span>
                  <span className="font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
                    {formatCurrency(subtotal, locale)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">{t('shipping')}</p>

                {step === 'bag' ? (
                  <Button className="mt-4 w-full" size="lg" onClick={() => setStep('checkout')}>
                    {t('checkout')}
                  </Button>
                ) : (
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" onClick={() => setStep('bag')}>
                      {t('backToBag')}
                    </Button>
                    <Button type="submit" form="checkout-form" className="flex-1" size="lg">
                      {t('placeOrder')}
                    </Button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
