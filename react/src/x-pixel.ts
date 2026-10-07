import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

declare global {
  interface Window {
    twq?: (...args: unknown[]) => void;
  }
}

export function useXPixelPageViews() {
  const { pathname } = useLocation();
  // The base code in index.html sends the page view for the pathname the app loaded on.
  const trackedPathname = useRef(pathname);

  useEffect(() => {
    if (pathname === trackedPathname.current) return;
    trackedPathname.current = pathname;
    window.twq?.("config", import.meta.env.VITE_X_PIXEL_ID);
  }, [pathname]);
}

export function sendXEvent(
  eventId: string,
  params: Record<string, unknown> = {},
) {
  window.twq?.("event", eventId, params);
}
