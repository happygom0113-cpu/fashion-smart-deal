import { useState } from "react";
import { ArrowRight, ChevronRight, Gem, ShoppingBag, Sparkles, Store } from "lucide-react";
import {
  buildDealUrl,
  canSearch,
  dealCta,
  dealSummary,
  keywordFor,
  type CategoryId,
  type Deal,
} from "@/data/deals";
import { dealCovers } from "@/data/covers";
import { AdDisclosure } from "./AdDisclosure";
import { ExternalLinkSheet } from "./ExternalLinkSheet";

interface DealCardProps {
  deal: Deal;
  keyword: string;
}

/** 뱃지 아이콘은 분야를 한눈에 알아보게 도와줘요. */
const badgeIcon: Record<CategoryId, typeof ShoppingBag> = {
  domestic: Store,
  global: Sparkles,
  shoes: Gem,
};

/**
 * 파트너 카드예요.
 *
 * 위쪽에 16:9 실사 사진을 꽉 채우고, 아래 흰 영역에 이름·한 줄 설명·뱃지·이동 문구를 놓았어요.
 * 카드 어디를 눌러도 이동 확인 창이 열리고, 그 창에서 검색어를 확인한 뒤 이동해요.
 * (할인율·가격 비교 같은 문구는 넣지 않아요)
 */
export const DealCard = ({ deal, keyword }: DealCardProps) => {
  const cover = dealCovers[deal.id];
  const [sheetOpen, setSheetOpen] = useState(false);
  const url = buildDealUrl(deal, keyword);
  const searchable = canSearch(deal, keyword);
  const cta = dealCta(deal, keyword);
  const BadgeIcon = badgeIcon[deal.category];

  return (
    <>
      <article className="relative overflow-hidden rounded-[22px] bg-surface shadow-[var(--shadow-card)] ring-1 ring-black/[0.03] transition active:scale-[0.99]">
        <div aria-hidden className="relative aspect-[16/9] w-full overflow-hidden bg-surface-muted">
          {cover && (
            <img
              src={cover}
              alt=""
              width={780}
              height={440}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="px-4 pb-4 pt-3.5">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-[16.5px] font-extrabold leading-tight tracking-tight text-foreground">
              {deal.name}
            </h3>
            <AdDisclosure variant="badge" />
            <ChevronRight
              className="ml-auto h-[18px] w-[18px] shrink-0 text-muted-foreground/70"
              aria-hidden
            />
          </div>

          <p className="mt-1 truncate text-[13px] leading-snug text-muted-foreground">
            {deal.shortDesc}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="inline-flex min-h-[30px] max-w-[58%] items-center gap-1.5 rounded-full bg-primary-soft px-2.5 text-[12px] font-bold text-primary">
              <BadgeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate">{deal.badge}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-extrabold text-primary">
              {cta}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </div>

          {!searchable && (
            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
              검색 대신 {deal.name} 브랜드관 첫 화면으로 이동해요.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          aria-haspopup="dialog"
          aria-label={`${deal.name} ${cta}`}
          className="absolute inset-0 rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        />
      </article>

      <ExternalLinkSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        dealName={deal.name}
        url={url}
        summary={dealSummary(deal, keyword)}
        carriedKeyword={searchable ? keywordFor(deal, keyword) : null}
      />
    </>
  );
};
