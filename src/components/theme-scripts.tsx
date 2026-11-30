"use client";
import { useEffect } from "react";
import type { PageScript } from "@/lib/pages";

// Theme JS (jQuery, Swiper, lazyload) must run in order after the HTML is in the DOM.
export function ThemeScripts({ scripts }: { scripts: PageScript[] }) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const s of scripts) {
        if (cancelled) return;
        const el = document.createElement("script");
        if (s.src) {
          el.src = s.src;
          await new Promise((done) => {
            el.onload = el.onerror = done;
            document.body.appendChild(el);
          });
        } else {
          el.text = s.code ?? "";
          document.body.appendChild(el);
        }
      }
      // jQuery's ready/load handlers registered late still fire; nudge window.load listeners too.
      window.dispatchEvent(new Event("load"));
    })();
    return () => {
      cancelled = true;
    };
  }, [scripts]);
  return null;
}
