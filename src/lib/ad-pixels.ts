import { canTrack, onConsentChange } from "./consent";

export const META_PIXEL_ID = "1726025049030838";
export const UTMIFY_PIXEL_ID = "6b2f2748e7b5d1579308a821";
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};
type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq; pixelId?: string };

function loadScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

export function initializeAdPixels() {
  const w = window as PixelWindow;
  let disposed = false;
  async function synchronize() {
    const allowed = await canTrack("advertising");
    if (disposed) return;
    if (!allowed) {
      w.fbq?.("consent", "revoke");
      // Reload into a blocked page to stop UTMify's autonomous listeners too.
      if (document.getElementById("utmify-pixel")) window.location.reload();
      return;
    }
    if (!document.getElementById("meta-pixel")) {
      if (!w.fbq) {
        const fbq = function (...args: unknown[]) {
          if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
          else fbq.queue.push(args);
        } as Fbq;
        fbq.queue = [];
        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = "2.0";
        w.fbq = fbq;
        w._fbq = fbq;
      }
      w.fbq("consent", "grant");
      w.fbq("init", META_PIXEL_ID, {}, { agent: "lovable" });
      w.fbq("trackSingle", META_PIXEL_ID, "PageView");
      loadScript("meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
    } else {
      w.fbq?.("consent", "grant");
    }
    w.pixelId = UTMIFY_PIXEL_ID;
    loadScript("utmify-pixel", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
  }
  void synchronize();
  const unsubscribe = onConsentChange(() => { void synchronize(); });
  return () => { disposed = true; unsubscribe(); };
}