import { useEffect, useRef, useState } from "react";
import { Facebook, Instagram, Twitter, Phone, Mail, X, Share2, MessageCircle, Send, Sparkles, Wrench, ArrowUp } from "lucide-react";
import { useContent } from "@/content/ContentContext";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

/** TikTok lucide isn't available; render a custom inline SVG to keep brand parity. */
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M16.5 3a5.5 5.5 0 0 0 4.5 4.5v3a8.5 8.5 0 0 1-4.5-1.31V15a6 6 0 1 1-6-6c.34 0 .67.03 1 .08v3.1a2 2 0 1 0 2 2.82V3h3z" />
  </svg>
);

type Msg = { role: "user" | "assistant"; content: string };
type ServiceHit = { name: string; slug: string; basePrice: number };

const STORAGE_KEY = "pluning.chat.history.v1";
const greeting =
  "Hi 👋 I'm Pluning's plumbing assistant. Tell me what's happening — a drip, a clog, no hot water, low pressure — and I'll walk you through it or get a licensed plumber on the way.";

function classify(text: string): { intent: string; tags: string[] } {
  const t = text.toLowerCase();
  const tags: string[] = [];
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (has("emergency", "burst", "flood", "gushing", "no water at all", "sewage", "gas leak")) {
    tags.push("emergency");
    return { intent: "emergency", tags };
  }
  if (has("leak", "drip", "dripping", "leaking")) return { intent: "leak", tags: ["leak"] };
  if (has("clog", "clogged", "blocked", "drain", "slow drain", "backed up", "won't drain")) return { intent: "drain", tags: ["drain"] };
  if (has("hot water", "water heater", "boiler", "no hot")) return { intent: "heater", tags: ["heater"] };
  if (has("toilet", "flush", "running toilet")) return { intent: "toilet", tags: ["toilet"] };
  if (has("pressure", "low pressure", "weak flow")) return { intent: "pressure", tags: ["pressure"] };
  if (has("price", "cost", "quote", "how much", "rate")) return { intent: "pricing", tags: ["pricing"] };
  if (has("book", "appointment", "schedule", "visit")) return { intent: "book", tags: ["book"] };
  if (has("hello", "hi", "hey", "good morning", "good evening")) return { intent: "greeting", tags: [] };
  if (has("thanks", "thank you", "appreciate")) return { intent: "thanks", tags: [] };
  return { intent: "general", tags: [] };
}

function buildReply(
  text: string,
  services: ServiceHit[],
  emergencyPhone: string,
): { reply: string; suggest?: { label: string; to: string }[] } {
  const { intent } = classify(text);
  const find = (slug: string) => services.find((s) => s.slug === slug);

  switch (intent) {
    case "emergency": {
      const svc = find("emergency");
      return {
        reply: [
          "⚠️ That sounds like an emergency. First, do this right now:",
          "1. Shut off the main water valve (usually near the meter or where the supply enters the house).",
          "2. If it's a gas smell, leave the property immediately and call your gas utility.",
          "3. Move valuables and electronics away from the water.",
          "",
          `Then call us on ${emergencyPhone} — we dispatch a licensed plumber within 30 minutes, 24/7.`,
        ].join("\n"),
        suggest: [
          { label: "Book emergency visit", to: "/services/emergency" },
          { label: `Call ${emergencyPhone}`, to: `tel:${emergencyPhone.replace(/[^+\d]/g, "")}` },
        ],
      };
    }
    case "leak": {
      const svc = find("leak-repair");
      return {
        reply: [
          "Leaks can wreck floors and cabinets fast, so let's stop it quickly:",
          "• Place a bucket and old towels under the drip.",
          "• If it's getting worse, close the local shut-off valve under the sink/toilet — or the main if needed.",
          "• Note where the water is coming from (joint, body of a tap, base of a toilet, ceiling stain).",
          "",
          svc
            ? `A small drip from a tap washer is often DIY. Anything behind a wall, under a slab, or near a fitting needs a licensed plumber. Our Leak Detection & Repair starts at $${svc.basePrice} and includes thermal imaging.`
            : "If you can't isolate it, book a licensed plumber to avoid hidden damage.",
        ].join("\n"),
        suggest: [
          { label: "Leak repair details", to: "/services/leak-repair" },
          { label: "Book a visit", to: "/book" },
        ],
      };
    }
    case "drain": {
      const svc = find("drain-cleaning");
      return {
        reply: [
          "Try this safe sequence first:",
          "1. Boil a kettle and pour slowly down the drain (skip on PVC traps if very old).",
          "2. Follow with a plunger — cover the overflow if it's a sink.",
          "3. If still slow, a hand auger ('drain snake') can clear soft blockages.",
          "",
          "Avoid harsh chemical drain openers — they damage pipe walls and seals.",
          svc
            ? `If it keeps coming back or affects multiple drains, the main line is likely the issue. Our hydro-jet service starts at $${svc.basePrice} and includes a CCTV inspection.`
            : "If multiple drains are affected, the main line likely needs professional clearing.",
        ].join("\n"),
        suggest: [
          { label: "Drain cleaning details", to: "/services/drain-cleaning" },
          { label: "Book a visit", to: "/book" },
        ],
      };
    }
    case "heater": {
      const svc = find("water-heater");
      return {
        reply: [
          "No hot water — quick checks before we send a tech:",
          "• Tank unit: confirm the pilot light or breaker is on.",
          "• Tankless: check the display for an error code.",
          "• Smell gas? Stop, ventilate, and call your gas utility.",
          "",
          svc
            ? `Repairs start at $${svc.basePrice}. Most modern tanks last 8–12 years, tankless 15–20. We supply, install, and register the warranty in your name.`
            : "If the unit is over 10 years old or rusting at the base, replacement is usually more cost-effective than repeated repairs.",
        ].join("\n"),
        suggest: [
          { label: "Water heater service", to: "/services/water-heater" },
          { label: "Book a visit", to: "/book" },
        ],
      };
    }
    case "toilet": {
      return {
        reply: [
          "For a running toilet, lift the lid and look at the flapper — if it's not seating, that's usually a $5 part you can swap.",
          "For a clog, use a flange plunger (the one with the rubber sleeve) and firm vertical strokes.",
          "If water rises near the rim — stop flushing and shut off the angle stop behind the bowl.",
          "",
          "If it's overflowing, leaking at the base, or you've got sewage smell, that's a job for a licensed plumber — base seals and flanges need proper resealing.",
        ].join("\n"),
        suggest: [{ label: "Book a visit", to: "/book" }],
      };
    }
    case "pressure": {
      return {
        reply: [
          "Low pressure usually points to one of these:",
          "• A clogged aerator — unscrew the tip of the tap, rinse the screen, refit.",
          "• A partially closed shut-off valve at the fixture or the main.",
          "• A failing pressure-reducing valve (PRV) at the supply.",
          "• In older homes, mineral buildup inside galvanised pipes.",
          "",
          "If only hot is weak, the issue is likely on the heater side. If it's whole-house, it's the PRV or main supply — that needs a plumber with a gauge.",
        ].join("\n"),
        suggest: [{ label: "Book a diagnostic", to: "/book" }],
      };
    }
    case "pricing": {
      const list = services
        .slice(0, 5)
        .map((s) => `• ${s.name} — from $${s.basePrice}`)
        .join("\n");
      return {
        reply: [
          "Every job gets a written, flat-rate quote before we start — no hourly surprises. Typical starting prices:",
          list,
          "",
          "The final price depends on parts and complexity, but you'll always see it in writing first.",
        ].join("\n"),
        suggest: [
          { label: "All services & pricing", to: "/services" },
          { label: "Book a visit", to: "/book" },
        ],
      };
    }
    case "book": {
      return {
        reply:
          "Easy — pick a date and time slot on the booking page and we'll text you a confirmation in under a minute. There's no charge until the job is complete.",
        suggest: [{ label: "Open booking page", to: "/book" }],
      };
    }
    case "greeting": {
      return { reply: "Hey! What's going on with the plumbing? I'll do my best to help." };
    }
    case "thanks": {
      return { reply: "You're welcome — that's what I'm here for. Anything else I can help with?" };
    }
    default: {
      return {
        reply:
          "I want to make sure I help with the right thing. Could you describe what's happening? For example: 'kitchen sink draining slowly', 'no hot water since this morning', 'dripping tap in the bathroom'.",
        suggest: [
          { label: "Browse services", to: "/services" },
          { label: "Book a visit", to: "/book" },
        ],
      };
    }
  }
}

export const FloatingButtons = () => {
  const { content } = useContent();
  const navigate = useNavigate();
  const s = content.socials;

  const [socialOpen, setSocialOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Msg[];
    } catch {
      /* ignore */
    }
    return [{ role: "assistant", content: greeting }];
  });
  const [suggestions, setSuggestions] = useState<{ label: string; to: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!socialOpen) return;
    const t = window.setTimeout(() => setSocialOpen(false), 8000);
    return () => window.clearTimeout(t);
  }, [socialOpen]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      /* ignore */
    }
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    setSuggestions([]);
    setMessages((m) => [...m, { role: "user", content: text }]);
    setTyping(true);

    const services = content.services.map((s) => ({ name: s.name, slug: s.slug, basePrice: s.basePrice }));
    const phone = content.socials.phone || content.footer.contact.phone;

    window.setTimeout(() => {
      const { reply, suggest } = buildReply(text, services, phone);
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
      if (suggest) setSuggestions(suggest);
      setTyping(false);
    }, 500 + Math.min(text.length * 12, 600));
  };

  const quickPrompts = ["Leaky tap", "Slow drain", "No hot water", "Get a quote"];

  // Social items
  const socialItems = [
    s.facebook && { href: s.facebook, label: "Facebook", icon: <Facebook className="w-4 h-4" />, bg: "bg-[hsl(221_44%_41%)]" },
    s.instagram && { href: s.instagram, label: "Instagram", icon: <Instagram className="w-4 h-4" />, bg: "bg-gradient-to-br from-[hsl(330_81%_60%)] to-[hsl(24_94%_53%)]" },
    s.twitter && { href: s.twitter, label: "Twitter / X", icon: <Twitter className="w-4 h-4" />, bg: "bg-[hsl(217_33%_17%)]" },
    s.tiktok && { href: s.tiktok, label: "TikTok", icon: <TikTokIcon className="w-4 h-4" />, bg: "bg-[hsl(0_0%_8%)]" },
    s.phone && { href: `tel:${s.phone.replace(/[^+\d]/g, "")}`, label: "Call us", icon: <Phone className="w-4 h-4" />, bg: "bg-[hsl(142_71%_36%)]" },
    s.email && { href: `mailto:${s.email}`, label: "Email us", icon: <Mail className="w-4 h-4" />, bg: "bg-[hsl(24_94%_53%)]" },
  ].filter(Boolean) as { href: string; label: string; icon: JSX.Element; bg: string }[];

  const buttonClasses = "w-10 h-10 rounded-full grid place-items-center text-white shadow-lift transition-all duration-300 hover:scale-110";

  return (
    <>
      {/* Unified floating buttons container on right side */}
      <div className="fixed right-3 md:right-5 bottom-5 md:bottom-7 z-50 flex flex-col items-center gap-2">
        {/* Back to top button (appears on scroll) */}
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(
            buttonClasses,
            "gradient-orange",
            showBackToTop ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-75 pointer-events-none",
          )}
          title="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        {/* Social buttons (collapsed menu above) */}
        <div
          className={cn(
            "flex flex-col items-center gap-2 transition-all duration-300 origin-bottom",
            socialOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-75 translate-y-2 pointer-events-none",
          )}
        >
          {socialItems.map((it) => (
            <a
              key={it.label}
              href={it.href}
              target={it.href.startsWith("http") ? "_blank" : undefined}
              rel={it.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={it.label}
              className={cn(buttonClasses, it.bg)}
              title={it.label}
            >
              {it.icon}
            </a>
          ))}
        </div>

        {/* Social toggle button */}
        <button
          type="button"
          aria-label={socialOpen ? "Close social menu" : "Open social menu"}
          aria-expanded={socialOpen}
          onClick={() => setSocialOpen((o) => !o)}
          className={cn(buttonClasses, "gradient-orange")}
          title="Social links"
        >
          {socialOpen ? <X className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
        </button>

        {/* Chat button */}
        <button
          type="button"
          aria-label={chatOpen ? "Close assistant" : "Open plumbing assistant"}
          onClick={() => setChatOpen((o) => !o)}
          className={cn(buttonClasses, "gradient-orange")}
          title="Chat with AI"
        >
          {chatOpen ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        </button>
      </div>

      {/* Chat widget */}
      <div
        className={cn(
          "fixed z-50 transition-all duration-300",
          "right-3 md:right-5 bottom-20 md:bottom-24",
          "w-[calc(100vw-1.5rem)] sm:w-[380px] max-w-[400px]",
          chatOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none",
        )}
      >
        <div className="bg-white rounded-3xl shadow-lift border border-border overflow-hidden flex flex-col max-h-[min(560px,calc(100vh-7rem))]">
          <header className="bg-primary text-primary-foreground p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl gradient-orange grid place-items-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm truncate">{content.brand.name} Assistant</div>
              <div className="text-[11px] text-white/70 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Online · usually replies instantly
              </div>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-secondary/40">
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed",
                  m.role === "user"
                    ? "ml-auto bg-orange text-white rounded-br-sm"
                    : "bg-white text-foreground border border-border rounded-bl-sm",
                )}
              >
                {m.content}
              </div>
            ))}
            {typing && (
              <div className="bg-white border border-border w-16 px-3 py-2 rounded-2xl rounded-bl-sm flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:120ms]" />
                <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60 animate-bounce [animation-delay:240ms]" />
              </div>
            )}
            {!typing && suggestions.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      if (s.to.startsWith("tel:") || s.to.startsWith("mailto:")) {
                        window.location.href = s.to;
                      } else {
                        navigate(s.to);
                        setChatOpen(false);
                      }
                    }}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-orange-soft text-orange hover:bg-orange hover:text-white transition-smooth"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="px-4 pt-2 pb-1 flex gap-2 overflow-x-auto">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full bg-secondary text-foreground hover:bg-orange-soft"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="p-3 border-t border-border flex items-center gap-2 bg-white"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe the issue…"
              aria-label="Message"
              className="flex-1 h-11 px-4 rounded-full bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={!input.trim()}
              className="w-11 h-11 rounded-full gradient-orange text-white grid place-items-center disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="px-4 pb-3 text-[10px] text-muted-foreground text-center">
            Guidance only — for risky or complex issues, always book a licensed plumber.
          </p>
        </div>
      </div>
    </>
  );
};
