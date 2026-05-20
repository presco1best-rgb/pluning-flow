import { useEffect, useRef } from "react";
import { useContent } from "@/content/ContentContext";

/**
 * Bubble Trail Cursor.
 * Leaves a trail of rising bubbles wherever the cursor moves. Toggleable from /admin.
 * Pure DOM, no re-renders. Disabled on touch devices.
 */
export const BubbleCursor = () => {
  const { content } = useContent();
  const enabled = content.effects.bubbleCursor;
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let last = 0;
    const handler = (e: MouseEvent) => {
      const now = performance.now();
      if (now - last < 35) return;
      last = now;
      const layer = layerRef.current;
      if (!layer) return;
      const b = document.createElement("span");
      const size = 6 + Math.random() * 10;
      b.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;border-radius:9999px;background:radial-gradient(circle at 30% 30%, hsl(200 95% 85% / 0.9), hsl(200 95% 60% / 0.6));border:1px solid hsl(200 95% 75% / 0.8);pointer-events:none;transform:translate(-50%,-50%);transition:transform 1.2s cubic-bezier(0.22,1,0.36,1), opacity 1.2s linear;z-index:99;`;
      layer.appendChild(b);
      requestAnimationFrame(() => {
        b.style.transform = `translate(calc(-50% + ${(Math.random() - 0.5) * 40}px), calc(-50% - ${60 + Math.random() * 60}px))`;
        b.style.opacity = "0";
      });
      setTimeout(() => b.remove(), 1300);
    };

    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={layerRef} aria-hidden className="pointer-events-none fixed inset-0 z-[99]" />;
};
