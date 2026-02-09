import { Minus, Trash2, CarFront } from "lucide-react";

export default function ItemRow({ item, onDecrement, onDelete }) {
  const out = item.quantity <= 0;
  const low = item.quantity > 0 && item.quantity <= 3;

  return (
    <div
      className={[
        "flex items-center justify-between gap-3 rounded-lg border-2 p-3 transition-all hover:shadow-md",
        out
          ? "bg-slate-100 border-slate-300 opacity-70"
          : low
          ? "bg-yellow-50 border-yellow-300"
          : "bg-white border-slate-200",
      ].join(" ")}
    >
      <div className="flex items-center gap-3 min-w-0">
        <CarFront className="w-6 h-6 text-slate-600 flex-shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="font-semibold text-slate-900 truncate">{item.name}</p>
            {out && (
              <span className="text-xs rounded-full bg-red-100 px-2 py-0.5 text-red-700 font-semibold">
                Out of Stock
              </span>
            )}
            {low && !out && (
              <span className="text-xs rounded-full bg-yellow-100 px-2 py-0.5 text-yellow-700 font-semibold">
                Low Stock
              </span>
            )}
          </div>
          <div className="flex gap-4 text-sm mt-1">
            <span className="text-slate-700">
              Price: <span className="font-semibold">${item.price}</span>
            </span>
            <span className="text-slate-700">
              Qty: <span className="font-semibold">{item.quantity}</span>
            </span>
            <span className="text-slate-600">
              Total: ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => onDecrement(item.id)}
          disabled={out}
          title="Decrease quantity by 1"
          className={[
            "rounded-lg p-2 transition-all",
            out
              ? "cursor-not-allowed bg-slate-200 text-slate-400"
              : "bg-blue-500 hover:bg-blue-600 text-white",
          ].join(" ")}
        >
          <Minus className="w-5 h-5" />
        </button>

        <button
          onClick={() => onDelete(item.id)}
          title="Delete item"
          className="rounded-lg p-2 bg-red-500 text-white hover:bg-red-600 transition-all"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
