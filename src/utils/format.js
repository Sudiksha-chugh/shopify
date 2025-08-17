export const money = (n) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(Number(n || 0));

export const short = (s, n=80) => (s?.length > n ? s.slice(0, n) + "…" : s || "");
