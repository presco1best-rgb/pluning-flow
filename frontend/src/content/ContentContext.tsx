import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultContent, type SiteContent } from "./defaultContent";

const STORAGE_KEY = "pluning.site.content.v1";

type Ctx = {
  content: SiteContent;
  setContent: (next: SiteContent) => void;
  update: <K extends keyof SiteContent>(key: K, value: SiteContent[K]) => void;
  reset: () => void;
};

const ContentContext = createContext<Ctx | null>(null);

// Deep-merge defaults so newly added fields show up for users with old localStorage.
function merge<T>(base: T, override: unknown): T {
  if (Array.isArray(base)) return (override ?? base) as T;
  if (base && typeof base === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    const ov = (override ?? {}) as Record<string, unknown>;
    for (const k of Object.keys(out)) {
      out[k] = merge((base as Record<string, unknown>)[k], ov[k]);
    }
    return out as T;
  }
  return (override ?? base) as T;
}

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContentState] = useState<SiteContent>(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (!raw) return defaultContent;
      return merge(defaultContent, JSON.parse(raw));
    } catch {
      return defaultContent;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      /* quota or private mode */
    }
  }, [content]);

  // Apply CSS variable overrides whenever brand colors change.
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--primary", content.brand.primaryNavy);
    root.style.setProperty("--navy", content.brand.primaryNavy);
    root.style.setProperty("--accent", content.brand.primaryOrange);
    root.style.setProperty("--orange", content.brand.primaryOrange);
    root.style.setProperty("--ring", content.brand.primaryOrange);
    document.title = content.seo.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", content.seo.description);
  }, [content.brand, content.seo]);

  const setContent = useCallback((next: SiteContent) => setContentState(next), []);
  const update = useCallback<Ctx["update"]>((key, value) => {
    setContentState((c) => ({ ...c, [key]: value }));
  }, []);
  const reset = useCallback(() => setContentState(defaultContent), []);

  const value = useMemo(() => ({ content, setContent, update, reset }), [content, setContent, update, reset]);
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useContent = () => {
  const v = useContext(ContentContext);
  if (!v) throw new Error("useContent must be used inside <ContentProvider>");
  return v;
};
