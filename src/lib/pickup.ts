export function pricePickup(refund: number, percent: number, costs: number, hours: number) {
  if (![refund, percent, costs, hours].every(Number.isFinite) ||
    refund < 0 || percent < 0 || percent > 100 || costs < 0 || hours <= 0) return null;
  const fee = Math.round(refund * percent) / 100;
  const balance = fee - costs;
  const perHour = balance / hours;
  if (![fee, balance, perHour].every(Number.isFinite)) return null;
  return { fee, retained: refund - fee, balance, perHour };
}
