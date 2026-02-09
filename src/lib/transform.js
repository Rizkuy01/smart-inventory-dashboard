export function toNumberSafe(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function normalizeItem(raw) {
  const id = raw?.id;
  const name = typeof raw?.name === "string" ? raw.name.trim() : "";
  const category = typeof raw?.category === "string" ? raw.category.trim() : "Uncategorized";

  const price = toNumberSafe(raw?.price, 0);
  const quantity = Math.max(0, toNumberSafe(raw?.quantity, 0));

  return { id, name, category, price, quantity };
}

export function transformInventory(rawArray) {
  const cleaned = (Array.isArray(rawArray) ? rawArray : [])
    .map(normalizeItem)
    .filter((it) => it.id !== undefined && it.id !== null && it.name.length > 0);

  const groupMap = new Map();

  for (const item of cleaned) {
    const key = item.category || "Uncategorized";
    if (!groupMap.has(key)) groupMap.set(key, []);
    groupMap.get(key).push(item);
  }

  const grouped = Array.from(groupMap.entries()).map(([category, items]) => {
    const totalValue = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    return { category, totalValue, items };
  });

  grouped.sort((a, b) => b.totalValue - a.totalValue);

  return grouped;
}
