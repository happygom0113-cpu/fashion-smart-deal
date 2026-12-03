import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * 화면을 옮기면 스크롤을 맨 위로 돌려요.
 * `#notice`처럼 앵커가 있으면 그 위치로 이동해요.
 */
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};
