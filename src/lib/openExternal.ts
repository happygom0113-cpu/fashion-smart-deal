import { Device } from "@apps-in-toss/web-framework";

type TossWebViewWindow = Window & { ReactNativeWebView?: unknown };

/** 토스 앱(앱인토스 웹뷰) 안에서 실행 중인지 확인해요. */
export function isTossWebView(): boolean {
  return (
    typeof window !== "undefined" &&
    (window as TossWebViewWindow).ReactNativeWebView != null
  );
}

/**
 * 외부 파트너사 주소를 열어요.
 *
 * 1) 토스 앱 안에서는 앱인토스 SDK의 Device.openURL로 외부 브라우저를 열어요.
 * 2) 그 밖의 환경(로컬 브라우저 미리보기)에서는 window.open으로 넘어가요.
 * 3) 둘 다 안 되면 false를 돌려주고, 화면에서 다시 시도하라고 안내해요.
 *
 * 미니앱 화면 안에서 외부 사이트가 그려지면 심사에서 문제가 되므로,
 * 현재 창을 덮어쓰는 이동(window.location)은 쓰지 않아요.
 * 토스 앱 안에서 SDK가 실패하면 웹뷰 안에 새 창을 띄우지 않고 실패로 돌려줘요.
 */
export async function openExternalUrl(url: string): Promise<boolean> {
  if (!url) return false;

  if (isTossWebView()) {
    try {
      await Device.openURL(url);
      return true;
    } catch {
      return false;
    }
  }

  if (typeof window === "undefined") return false;

  try {
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (opened) return true;
  } catch {
    // 팝업이 막히면 더 시도하지 않고 화면에서 안내해요.
  }

  return false;
}
