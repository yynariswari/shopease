const USD_TO_IDR_RATE = 16000;

export function formatPrice(usdPrice: number): string {
  const rupiah = usdPrice * USD_TO_IDR_RATE;

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(rupiah);
}
