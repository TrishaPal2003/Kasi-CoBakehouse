import type { CartItem, ShopConfig } from '@/types/menu';
import { formatCurrency } from './formatCurrency';

export function cartTotal(cart: CartItem[]): number {
  return cart.reduce((s, c) => s + c.item.priceZar * c.quantity, 0);
}

export function buildWhatsAppUrl(shop: ShopConfig, cart: CartItem[], pickup?: string, note?: string): string {
  const lines = cart.map((c) => `• ${c.quantity}x ${c.item.name} (${formatCurrency(c.item.priceZar)}) = ${formatCurrency(c.item.priceZar * c.quantity)}`);
  let msg = `Hi! I'd like to place a menu order:\n\n${lines.join('\n')}\n\nTotal: ${formatCurrency(cartTotal(cart))}`;
  if (pickup) msg += `\nPickup: ${pickup}`;
  if (note?.trim()) msg += `\nNote: ${note.trim()}`;
  return `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
