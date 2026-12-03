import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface LegalLayoutProps {
  title: string;
  updatedAt?: string;
  children: ReactNode;
}

/** 약관·정책·고객센터 화면의 공통 틀 */
export const LegalLayout = ({ title, updatedAt = "2026년 12월 2일", children }: LegalLayoutProps) => (
  <div className="min-h-screen bg-background pb-14">
    <div className="sticky top-0 z-10 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-xl items-center gap-2 px-5 py-3">
        <Link
          to="/"
          className="flex h-9 w-9 items-center justify-center rounded-full active:bg-surface-muted"
          aria-label="앱으로 돌아가기"
        >
          <ArrowLeft className="h-4.5 w-4.5 text-foreground" />
        </Link>
        <h1 className="text-[15px] font-extrabold text-foreground">{title}</h1>
      </div>
    </div>

    <main className="mx-auto max-w-xl px-5 pt-5">
      <p className="mb-5 text-[11.5px] text-muted-foreground">최종 수정일 {updatedAt}</p>
      <div className="space-y-6 text-[13px] leading-relaxed text-foreground/90">{children}</div>
      <p className="mt-10 rounded-xl bg-surface-muted px-4 py-3 text-[11.5px] leading-relaxed text-muted-foreground">
        문의:{" "}
        <a href="mailto:nexdamcs@gmail.com" className="font-semibold underline">
          nexdamcs@gmail.com
        </a>
      </p>
    </main>
  </div>
);

interface SectionProps {
  heading: string;
  id?: string;
  children: ReactNode;
}

export const LegalSection = ({ heading, id, children }: SectionProps) => (
  <section id={id} className="scroll-mt-20">
    <h2 className="mb-1.5 text-[14px] font-extrabold text-foreground">{heading}</h2>
    <div className="space-y-1.5 text-foreground/80">{children}</div>
  </section>
);
