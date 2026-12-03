import { useState } from "react";
import { ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { openExternalUrl } from "@/lib/openExternal";
import { withDirectionParticle } from "@/data/deals";

interface ExternalLinkSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dealName: string;
  url: string;
  /** 화면에 보여줄 이동 요약 */
  summary: string;
  /** 파트너사로 넘기는 검색어 (없으면 null) */
  carriedKeyword: string | null;
}

/**
 * 외부 파트너사로 이동하기 전 확인 화면이에요.
 *
 * - 어디로, 어떤 검색어로 이동하는지 그대로 보여줘요.
 * - '닫기'와 '이동'을 모두 제공해요. (닫아도 아무 일도 일어나지 않아요)
 * - 실제 이동은 앱인토스 Device.openURL을 사용해요.
 */
export const ExternalLinkSheet = ({
  open,
  onOpenChange,
  dealName,
  url,
  summary,
  carriedKeyword,
}: ExternalLinkSheetProps) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = (next: boolean) => {
    if (!next) {
      setBusy(false);
      setError(null);
    }
    onOpenChange(next);
  };

  const handleConfirm = async () => {
    setBusy(true);
    setError(null);
    const opened = await openExternalUrl(url);
    setBusy(false);
    if (opened) {
      onOpenChange(false);
    } else {
      setError("브라우저를 열지 못했어요. 잠시 뒤 다시 시도해 주세요.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-sm rounded-[24px] p-5">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
            <ExternalLink className="h-5 w-5 text-primary" aria-hidden />
          </div>
          <DialogTitle className="text-left text-[17px] font-extrabold tracking-tight">
            {withDirectionParticle(dealName)} 이동할까요?
          </DialogTitle>
          <DialogDescription className="text-left text-[13px] leading-relaxed text-muted-foreground">
            {carriedKeyword
              ? "고른 검색어로 찾은 브랜드관 페이지가 열려요. 결제와 배송은 파트너사에서 해요."
              : "이 브랜드는 앱에서 검색어를 넘기지 않아요. 브랜드관 첫 화면에서 찾아 주세요."}
          </DialogDescription>
        </DialogHeader>

        <p className="num rounded-2xl bg-surface-muted px-3.5 py-2.5 text-[12.5px] font-bold text-foreground">
          {summary}
        </p>

        <p className="text-[11.5px] leading-relaxed text-muted-foreground">
          [광고·제휴] 이 링크를 거쳐 구매하면 앱이 링크프라이스 제휴 수수료를 받아요. 상품
          가격·재고·배송·환불은 브랜드(파트너사) 정책을 따라요.
        </p>

        {error && (
          <p className="text-[12px] font-semibold text-destructive" role="alert">
            {error}
          </p>
        )}

        <DialogFooter className="mt-1 flex-row gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => close(false)}
            className="flex-1 rounded-2xl bg-surface-muted px-4 py-3.5 text-[14px] font-bold text-foreground transition active:scale-[0.98]"
          >
            닫기
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={busy}
            className="flex-1 rounded-2xl bg-primary px-4 py-3.5 text-[14px] font-bold text-primary-foreground transition active:scale-[0.98] disabled:opacity-60"
          >
            {busy ? "여는 중…" : "이동할게요"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
