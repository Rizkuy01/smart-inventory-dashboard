import { useState } from "react";
import { Search, Settings, RotateCcw } from "lucide-react";

export default function SearchBar({ 
  value, 
  onChange, 
  selectedCategory, 
  onCategoryChange, 
  priceRange, 
  onPriceRangeChange, 
  categories 
}) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
        {/* Search Input */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Search Item
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Ketik nama barang…"
              className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        {/* Filter Button */}
        <div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Settings className="w-5 h-5" />
            Filter
            <span className="text-sm">{showFilters ? "▲" : "▼"}</span>
          </button>
        </div>

        {/* Reset Button */}
        <div>
          <button
            onClick={() => {
              onChange("");
              onCategoryChange("");
              onPriceRangeChange([0, 10000]);
              setShowFilters(false);
            }}
            className="w-full rounded-lg bg-slate-300 text-slate-700 px-4 py-3 font-semibold hover:bg-slate-400 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="mt-4 p-4 rounded-lg bg-gradient-to-r from-slate-50 to-blue-50 border border-slate-200 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Filter by Category
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <button
                  onClick={() => onCategoryChange("")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    selectedCategory === ""
                      ? "bg-blue-600 text-white font-semibold"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  ✓ All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => onCategoryChange(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                      selectedCategory === cat
                        ? "bg-blue-600 text-white font-semibold"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {selectedCategory === cat ? "✓" : "•"} {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </label>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-slate-600">Min Price</label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[0]}
                    onChange={(e) => {
                      const newMin = Number(e.target.value);
                      if (newMin <= priceRange[1]) {
                        onPriceRangeChange([newMin, priceRange[1]]);
                      }
                    }}
                    className="w-full"
                  />
                  <input
                    type="number"
                    min="0"
                    max="10000"
                    value={priceRange[0]}
                    onChange={(e) => {
                      const newMin = Number(e.target.value);
                      if (newMin <= priceRange[1]) {
                        onPriceRangeChange([newMin, priceRange[1]]);
                      }
                    }}
                    className="w-full mt-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-600">Max Price</label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) => {
                      const newMax = Number(e.target.value);
                      if (newMax >= priceRange[0]) {
                        onPriceRangeChange([priceRange[0], newMax]);
                      }
                    }}
                    className="w-full"
                  />
                  <input
                    type="number"
                    min="0"
                    max="10000"
                    value={priceRange[1]}
                    onChange={(e) => {
                      const newMax = Number(e.target.value);
                      if (newMax >= priceRange[0]) {
                        onPriceRangeChange([priceRange[0], newMax]);
                      }
                    }}
                    className="w-full mt-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
