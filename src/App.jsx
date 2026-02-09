import { useEffect, useMemo, useState } from "react";
import { Package, DollarSign, AlertCircle, Loader2, Inbox } from "lucide-react";
import SearchBar from "./components/SearchBar";
import CategoryCard from "./components/CategoryCard";
import { transformInventory, normalizeItem } from "./lib/transform";

const API_URL = "/smart-inventory-dashboard";

export default function App() {
  const [rawItems, setRawItems] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // filters
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 10000]);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      setErrorMsg("");

      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();

        // ✅ API: { message, data: [...] }
        const arr = Array.isArray(json?.data) ? json.data : [];

        const normalized = arr.map(normalizeItem);

        if (alive) setRawItems(normalized);
      } catch (e) {
        if (alive) setErrorMsg(`Gagal fetch data: ${e?.message ?? "unknown error"}`);
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();

    return () => {
      alive = false;
    };
  }, []);

  // dropdown kategori
  const allCategories = useMemo(() => {
    return [...new Set(rawItems.map((it) => it.category).filter(Boolean))].sort();
  }, [rawItems]);

  // filter items (search + category + price range)
  const filteredItems = useMemo(() => {
    let result = rawItems;

    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter((it) => (it.name || "").toLowerCase().includes(q));
    }

    if (selectedCategory) {
      result = result.filter((it) => it.category === selectedCategory);
    }

    result = result.filter(
      (it) => it.price >= priceRange[0] && it.price <= priceRange[1]
    );

    return result;
  }, [rawItems, query, selectedCategory, priceRange]);

  // group + total value + sort
  const grouped = useMemo(() => transformInventory(filteredItems), [filteredItems]);

  // stats
  const statsData = useMemo(() => {
    const total = rawItems.length;
    const totalValue = rawItems.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const outOfStock = rawItems.filter((it) => Number(it.quantity) === 0).length;
    return { total, totalValue, outOfStock };
  }, [rawItems]);

  function handleDecrement(id) {
    setRawItems((prev) =>
      prev.map((it) => {
        if (it.id !== id) return it;
        const nextQty = Math.max(0, Number(it.quantity) - 1);
        return { ...it, quantity: nextQty };
      })
    );
  }

  function handleDelete(id) {
    setRawItems((prev) => prev.filter((it) => it.id !== id));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Smart Inventory Dashboard
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            SiTechno Task
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Stats Cards */}
        {!loading && !errorMsg && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Total Items</p>
                  <p className="text-3xl font-bold text-slate-900">{statsData.total}</p>
                </div>
                <Package className="w-10 h-10 text-blue-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Total Value</p>
                  <p className="text-3xl font-bold text-slate-900">
                    ${statsData.totalValue.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-10 h-10 text-green-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 text-sm font-medium">Out of Stock</p>
                  <p className="text-3xl font-bold text-slate-900">
                    {statsData.outOfStock}
                  </p>
                </div>
                <AlertCircle className="w-10 h-10 text-red-500 opacity-20" />
              </div>
            </div>
          </div>
        )}

        {/* Search + Filters */}
        <div className="mb-8">
          <SearchBar
            value={query}
            onChange={setQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            categories={allCategories}
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <div className="inline-flex items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin" />
              <p className="text-slate-700 font-medium">Loading data…</p>
            </div>
          </div>
        )}

        {/* Error */}
        {!loading && errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-rose-800 shadow-md">
            <p className="font-semibold">Error</p>
            <p className="text-sm mt-1">{errorMsg}</p>
          </div>
        )}

        {/* Empty */}
        {!loading && !errorMsg && grouped.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-600 shadow-md">
            <div className="flex flex-col items-center gap-2">
              <Inbox className="w-10 h-10 opacity-40" />
              <p className="text-lg font-medium">
                Tidak ada item yang sesuai dengan search / filter.
              </p>
            </div>
          </div>
        )}

        {/* Data */}
        {!loading && !errorMsg && grouped.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grouped.map((g) => (
              <CategoryCard
                key={g.category}
                group={g}
                onDecrement={handleDecrement}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
