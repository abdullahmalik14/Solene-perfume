export function money(value: number) {
  return "$" + value.toFixed(2);
}
export const SHIPPING_EXPRESS = 18;
export function totals(subtotal: number, express: boolean) {
  const shipping = subtotal === 0 ? 0 : express ? SHIPPING_EXPRESS : 0;
  return { shipping, total: Math.round((subtotal + shipping) * 100) / 100 };
}
