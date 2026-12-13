export function formatCurrency(amount: number): string {
  return Number.isInteger(amount) ? `R${amount}` : `R${amount.toFixed(2)}`;
}
