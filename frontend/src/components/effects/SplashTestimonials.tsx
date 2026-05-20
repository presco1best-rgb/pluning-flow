import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useContent } from "@/content/ContentContext";

/**
 * Splash Testimonials.
 * Auto-rotating testimonial card. Each transition triggers a "splash" of dots
 * radiating outward — like a water droplet hitting a pool.
 */
export const SplashTestimonials = () => {
  const { content } = useContent();
  const items = content.home.testimonials;
  const [i, setI] = useState(0);
  const [splash, setSplash] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setI((x) => (x + 1) % items.length);
      setSplash((s) => s + 1);
    }, 6000);
    return () => clearInterval(id);
  }, [items.length]);

  if (!items.length) return null;
  const t = items[i];

  return (
    <div className="relative">
      {/* Splash particles */}
      <AnimatePresence>
        {Array.from({ length: 12 }).map((_, k) => {
          const angle = (k / 12) * Math.PI * 2;
          return (
            <motion.span
              key={`${splash}-${k}`}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(angle) * 90,
                y: Math.sin(angle) * 90,
                opacity: 0,
                scale: 0.3,
              }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="absolute left-1/2 top-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full bg-orange"
            />
          );
        })}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.figure
          key={t.name + i}
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: -10 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          className="relative bg-white rounded-3xl p-8 md:p-10 shadow-lift border border-border max-w-2xl mx-auto"
        >
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: t.rating }).map((_, s) => (
              <Star key={s} className="w-5 h-5 fill-orange text-orange" />
            ))}
          </div>
          <blockquote className="text-lg md:text-xl text-foreground leading-relaxed">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-5 text-sm">
            <div className="font-bold">{t.name}</div>
            <div className="text-muted-foreground">{t.role}</div>
          </figcaption>
        </motion.figure>
      </AnimatePresence>

      <div className="flex items-center justify-center gap-2 mt-6">
        {items.map((_, k) => (
          <button
            key={k}
            onClick={() => { setI(k); setSplash((s) => s + 1); }}
            aria-label={`Show testimonial ${k + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-smooth ${k === i ? "bg-orange w-8" : "bg-border"}`}
          />
        ))}
      </div>
    </div>
  );
};
