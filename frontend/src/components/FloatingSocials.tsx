import { useEffect, useState } from "react";
import { Facebook, Instagram, Twitter, Phone, Mail, X, Share2 } from "lucide-react";
import { useContent } from "@/content/ContentContext";
import { cn } from "@/lib/utils";

/** TikTok lucide isn't available; render a custom inline SVG to keep brand parity. */
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M16.5 3a5.5 5.5 0 0 0 4.5 4.5v3a8.5 8.5 0 0 1-4.5-1.31V15a6 6 0 1 1-6-6c.34 0 .67.03 1 .08v3.1a3 3 0 1 0 2 2.82V3h3z" />
  </svg>
);

const cls = "w-11 h-11 rounded-full grid place-items-center text-white shadow-lift transition-transform hover:scale-110";

export const FloatingSocials = () => {
  const { content } = useContent();
  const s = content.socials;
  const [open, setOpen] = useState(false);

  // Auto-collapse on small screens after a few seconds of inactivity.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => setOpen(false), 8000);
    return () => window.clearTimeout(t);
  }, [open]);

  const items = [
    s.facebook && { href: s.facebook, label: "Facebook", icon: <Facebook className="w-5 h-5" />, bg: "bg-[hsl(221_44%_41%)]" },
    s.instagram && { href: s.instagram, label: "Instagram", icon: <Instagram className="w-5 h-5" />, bg: "bg-gradient-to-br from-[hsl(330_81%_60%)] to-[hsl(24_94%_53%)]" },
    s.twitter && { href: s.twitter, label: "Twitter / X", icon: <Twitter className="w-5 h-5" />, bg: "bg-[hsl(217_33%_17%)]" },
    s.tiktok && { href: s.tiktok, label: "TikTok", icon: <TikTokIcon className="w-5 h-5" />, bg: "bg-[hsl(0_0%_8%)]" },
    s.phone && { href: `tel:${s.phone.replace(/[^+\d]/g, "")}`, label: "Call us", icon: <Phone className="w-5 h-5" />, bg: "bg-[hsl(142_71%_36%)]" },
    s.email && { href: `mailto:${s.email}`, label: "Email us", icon: <Mail className="w-5 h-5" />, bg: "bg-[hsl(24_94%_53%)]" },
  ].filter(Boolean) as { href: string; label: string; icon: JSX.Element; bg: string }[];

  return (
    <div className="fixed left-3 md:left-5 bottom-24 md:bottom-28 z-40 flex flex-col items-center gap-2">
      <div
        className={cn(
          "flex flex-col items-center gap-2 transition-all duration-300 origin-bottom",
          open ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-90 translate-y-3 pointer-events-none",
        )}
      >
        {items.map((it) => (
          <a
            key={it.label}
            href={it.href}
            target={it.href.startsWith("http") ? "_blank" : undefined}
            rel={it.href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={it.label}
            className={cn(cls, it.bg)}
          >
            {it.icon}
          </a>
        ))}
      </div>
      <button
        type="button"
        aria-label={open ? "Close social menu" : "Open social menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="w-12 h-12 rounded-full gradient-orange grid place-items-center text-white shadow-orange transition-transform hover:scale-110"
      >
        {open ? <X className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
      </button>
    </div>
  );
};
