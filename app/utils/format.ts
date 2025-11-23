export function shortAddress(addr: string = ""): string {
  if (!addr) return "";
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

export function formatNumber(num: number): string {
  if (!num) return "0";
  if (num > 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + "B";
  if (num > 1_000_000) return (num / 1_000_000).toFixed(2) + "M";
  if (num > 1_000) return (num / 1_000).toFixed(2) + "K";
  return num.toFixed(2);
}

export function formatPrice(p: number): string {
  if (!p) return "0.000000";
  return p.toString();
}

export function formatPercent(v: number | null | undefined): string {
  if (v === undefined || v === null) return "0%";
  return (v * 100).toFixed(2) + "%";
}

export function getImageUrl(info: string): string {
  try {
    const logoInfo = JSON.parse(info);
    return logoInfo.baseLogo?.length ? logoInfo.baseLogo : logoInfo.quoteLogo;
  } catch {
    return "https://dummyimage.com/32x32/fff/aaa";
  }
}
