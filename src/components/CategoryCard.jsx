import ItemRow from "./ItemRow";
import {
  Cpu,
  Package2,
  Shirt,
  BookOpen,
  UtensilsCrossed,
  Gamepad2,
  Trophy,
} from "lucide-react";

const categoryIcons = {
  Electronics: Cpu,
  Furniture: Package2,
  Clothing: Shirt,
  Books: BookOpen,
  Food: UtensilsCrossed,
  Toys: Gamepad2,
  Sports: Trophy,
};

const categoryColors = {
  Electronics: { bg: "bg-blue-50", border: "border-blue-200", icon: "text-blue-500" },
  Furniture: { bg: "bg-amber-50", border: "border-amber-200", icon: "text-amber-500" },
  Clothing: { bg: "bg-pink-50", border: "border-pink-200", icon: "text-pink-500" },
  Books: { bg: "bg-purple-50", border: "border-purple-200", icon: "text-purple-500" },
  Food: { bg: "bg-green-50", border: "border-green-200", icon: "text-green-500" },
  Toys: { bg: "bg-orange-50", border: "border-orange-200", icon: "text-orange-500" },
  Sports: { bg: "bg-red-50", border: "border-red-200", icon: "text-red-500" },
};

export default function CategoryCard({ group, onDecrement, onDelete }) {
  const color = categoryColors[group.category] || {
    bg: "bg-slate-50",
    border: "border-slate-200",
    icon: "text-slate-500",
  };
  const IconComponent = categoryIcons[group.category] || Package2;

  const avgPrice = group.items.length > 0
    ? (group.items.reduce((sum, it) => sum + it.price, 0) / group.items.length).toFixed(2)
    : 0;

  return (
    <div className={`rounded-xl shadow-lg border-2 ${color.border} ${color.bg} p-5 hover:shadow-xl transition-shadow`}>
      <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b-2 border-opacity-50" style={{ borderColor: "currentColor" }}>
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <IconComponent className={`w-6 h-6 ${color.icon}`} />
            <h3 className="text-lg font-bold text-slate-900">{group.category}</h3>
          </div>
          <p className="text-sm text-slate-600">
            Value: <span className="font-bold text-green-600">${group.totalValue.toFixed(2)}</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Avg: ${avgPrice} • Items: <span className="font-semibold">{group.items.length}</span>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 max-h-96 overflow-y-auto">
        {group.items.map((it) => (
          <ItemRow key={it.id} item={it} onDecrement={onDecrement} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
