type CurrencyValue = number | string;

export function formatCurrency(value: CurrencyValue): string {
  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return '0.00 kr';
  }

  return `${amount.toFixed(2)} kr`;
}
