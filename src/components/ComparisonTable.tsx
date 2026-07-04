import { PRODUCT } from "@/lib/product";

export function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-paper">
      <div className="grid grid-cols-3 border-b border-line bg-cream-deep text-sm font-semibold">
        <div className="px-5 py-4 text-ink-soft">Compared to</div>
        <div className="px-5 py-4 text-center text-ink-faint">Regular Sugar</div>
        <div className="px-5 py-4 text-center text-forest">Off Sugar</div>
      </div>
      {PRODUCT.comparison.map((row, i) => (
        <div
          key={row.label}
          className={`grid grid-cols-3 text-sm ${i % 2 === 1 ? "bg-cream/50" : ""}`}
        >
          <div className="px-5 py-4 font-medium text-ink">{row.label}</div>
          <div className="flex items-center justify-center gap-1.5 px-5 py-4 text-center text-ink-faint">
            {row.sugar}
          </div>
          <div className="flex items-center justify-center gap-1.5 px-5 py-4 text-center font-medium text-forest">
            {row.offSugar}
          </div>
        </div>
      ))}
    </div>
  );
}

export function GlanceRow() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {[
        { label: "Calories", value: "0" },
        { label: "Glycemic Index", value: "0" },
        { label: "Ingredients", value: "2" },
        { label: "Sugar Ratio", value: "1:1" },
      ].map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-line bg-paper px-4 py-5 text-center"
        >
          <p className="font-display text-3xl text-forest">{stat.value}</p>
          <p className="mt-1 text-xs uppercase tracking-wide text-ink-faint">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
