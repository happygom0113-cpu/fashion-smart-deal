import { useState } from "react";
import { Search, X } from "lucide-react";
import type { CategoryId } from "@/data/deals";

export interface QuickKeyword {
  keyword: string;
  category: CategoryId;
}

/** 히어로에서 한 번에 고를 수 있는 인기 검색어예요. */
export const QUICK_KEYWORDS: QuickKeyword[] = [
  { keyword: "원피스", category: "domestic" },
  { keyword: "니트", category: "domestic" },
  { keyword: "아우터", category: "domestic" },
  { keyword: "스니커즈", category: "shoes" },
  { keyword: "가방", category: "shoes" },
  { keyword: "주얼리", category: "shoes" },
];

interface SearchBarProps {
  keyword: string;
  onSearch: (keyword: string) => void;
  placeholder?: string;
}

/**
 * 상품명·키워드 검색 폼이에요.
 *
 * 검색어를 비우면 파트너별 기본 검색어로 동작하고, 그것도 없으면 사이트 첫 화면으로 가요.
 * (앱은 상품을 검색·비교하지 않고, 검색어만 파트너사로 넘겨요)
 */
export const SearchBar = ({
  keyword,
  onSearch,
  placeholder = "예: 원피스, 니트, 스니커즈",
}: SearchBarProps) => {
  const [draft, setDraft] = useState(keyword);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(draft.trim());
  };

  const clear = () => {
    setDraft("");
    onSearch("");
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-[26px] bg-surface p-3 shadow-[var(--shadow-float)] ring-1 ring-black/[0.02]"
      role="search"
    >
      <div className="flex items-center gap-2 rounded-2xl bg-surface-muted px-3.5">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={placeholder}
          aria-label="아이템명이나 키워드"
          enterKeyHint="search"
          maxLength={30}
          className="min-h-[48px] w-full bg-transparent text-[15px] font-semibold text-foreground outline-none placeholder:font-medium placeholder:text-muted-foreground/80"
        />
        {draft.length > 0 && (
          <button
            type="button"
            onClick={clear}
            aria-label="검색어 지우기"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-border/70 text-muted-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        )}
        <button
          type="submit"
          className="my-1.5 shrink-0 rounded-xl bg-primary px-3.5 py-2 text-[13.5px] font-extrabold text-primary-foreground transition active:scale-[0.97]"
        >
          찾기
        </button>
      </div>

      <p className="mt-2 px-1 text-[11px] leading-relaxed text-muted-foreground">
        검색어는 파트너사 사이트로 그대로 전달돼요. 앱에서는 상품을 팔지 않아요.
      </p>
    </form>
  );
};
