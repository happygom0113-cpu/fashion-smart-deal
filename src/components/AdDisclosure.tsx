import { Info } from "lucide-react";

interface AdDisclosureProps {
  variant?: "banner" | "inline" | "badge" | "top";
  className?: string;
}

/**
 * 공정거래위원회 「추천·보증 등에 관한 표시·광고 심사지침」에 따른
 * 경제적 이해관계(광고·제휴) 표시.
 */
export const AdDisclosure = ({ variant = "inline", className = "" }: AdDisclosureProps) => {
  if (variant === "top") {
    return (
      <div
        className={`border-b border-border/60 bg-muted/50 ${className}`}
        role="note"
        aria-label="광고·제휴 서비스 안내"
      >
        <p className="mx-auto w-full max-w-xl px-5 py-2 text-[10.5px] font-medium leading-[1.5] tracking-[-0.01em] text-muted-foreground/90">
          광고·제휴 · 카드 선택 시 외부 사이트 이동 · 구매 시 수수료 발생
        </p>
      </div>
    );
  }

  if (variant === "badge") {
    return (
      <span
        className={`inline-flex shrink-0 items-center rounded border border-border px-1 py-px text-[9.5px] font-bold leading-none text-muted-foreground ${className}`}
        aria-label="광고 표시"
      >
        AD
      </span>
    );
  }

  if (variant === "banner") {
    return (
      <div
        className={`flex items-start gap-2.5 rounded-[22px] bg-surface-muted px-4 py-3.5 text-[11.5px] leading-relaxed text-muted-foreground ${className}`}
        role="note"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <p>
          <span className="font-bold text-foreground">[광고·제휴 안내]</span> 이 앱은
          링크프라이스 제휴 마케팅으로 수수료를 받아요. 상품 가격·재고·배송은 브랜드가
          정하고, 결제도 브랜드 공식 사이트에서 해요.
        </p>
      </div>
    );
  }

  return (
    <p className={`text-[11px] text-muted-foreground ${className}`}>
      <span className="font-semibold">광고</span> · 제휴 링크를 누르면 수수료를 받아요.
    </p>
  );
};
