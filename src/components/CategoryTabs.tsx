import { categories, type CategoryId } from "@/data/deals";

interface CategoryTabsProps {
  active: CategoryId | "all";
  onChange: (id: CategoryId | "all") => void;
}

export const CategoryTabs = ({ active, onChange }: CategoryTabsProps) => {
  const tabs: { id: CategoryId | "all"; label: string; emoji: string }[] = [
    { id: "all", label: "전체", emoji: "✨" },
    ...categories.map((c) => ({ id: c.id, label: c.label, emoji: c.emoji })),
  ];

  return (
    <div className="no-scrollbar -mx-5 overflow-x-auto px-5">
      <div className="flex gap-1.5" role="tablist" aria-label="브랜드 분야">
        {tabs.map((t) => {
          const isActive = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(t.id)}
              className={`flex min-h-[40px] shrink-0 items-center gap-1 rounded-full px-3.5 text-[13.5px] transition-colors ${
                isActive
                  ? "bg-foreground font-extrabold text-background shadow-[var(--shadow-card)]"
                  : "bg-surface font-semibold text-muted-foreground ring-1 ring-border/80 active:bg-surface-muted"
              }`}
            >
              <span className="text-[13px] leading-none" aria-hidden>
                {t.emoji}
              </span>
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
