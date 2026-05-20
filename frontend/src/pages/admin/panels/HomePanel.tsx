import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";
import { iconNames } from "@/content/icons";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageUpload } from "@/components/admin/ImageUpload";
import type { IconName } from "@/content/defaultContent";

export const HomePanel = () => {
  const { content, update } = useContent();
  const h = content.home;
  const set = (patch: Partial<typeof h>) => update("home", { ...h, ...patch });

  return (
    <>
      <PanelHeader title="Home page" description="Hero, quick links, stats, services intro, why-us, testimonials, and bottom CTA." />

      <Card title="Hero">
        <Field label="Eyebrow badge"><TextInput value={h.badge} onChange={(e) => set({ badge: e.target.value })} /></Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Title (line 1)"><TextInput value={h.titleA} onChange={(e) => set({ titleA: e.target.value })} /></Field>
          <Field label="Highlighted phrase"><TextInput value={h.titleHighlight} onChange={(e) => set({ titleHighlight: e.target.value })} /></Field>
          <Field label="Title (line 2)"><TextInput value={h.titleB} onChange={(e) => set({ titleB: e.target.value })} /></Field>
        </div>
        <Field label="Subtitle"><TextArea value={h.subtitle} onChange={(e) => set({ subtitle: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Primary CTA label"><TextInput value={h.primaryCta.label} onChange={(e) => set({ primaryCta: { ...h.primaryCta, label: e.target.value } })} /></Field>
          <Field label="Primary CTA link"><TextInput value={h.primaryCta.href} onChange={(e) => set({ primaryCta: { ...h.primaryCta, href: e.target.value } })} /></Field>
          <Field label="Secondary CTA label"><TextInput value={h.secondaryCta.label} onChange={(e) => set({ secondaryCta: { ...h.secondaryCta, label: e.target.value } })} /></Field>
          <Field label="Secondary CTA link"><TextInput value={h.secondaryCta.href} onChange={(e) => set({ secondaryCta: { ...h.secondaryCta, href: e.target.value } })} /></Field>
        </div>
        <Field label="Social proof line"><TextInput value={h.socialProof} onChange={(e) => set({ socialProof: e.target.value })} /></Field>
        <Field label="Hero image" hint="Upload a high-quality photo or paste an image URL.">
          <ImageUpload value={h.heroImage} onChange={(v) => set({ heroImage: v })} previewClass="aspect-[4/3]" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Floating badge — warranty title"><TextInput value={h.badgeWarranty.title} onChange={(e) => set({ badgeWarranty: { ...h.badgeWarranty, title: e.target.value } })} /></Field>
          <Field label="Floating badge — warranty subtitle"><TextInput value={h.badgeWarranty.subtitle} onChange={(e) => set({ badgeWarranty: { ...h.badgeWarranty, subtitle: e.target.value } })} /></Field>
          <Field label="Floating badge — arrival title"><TextInput value={h.badgeArrival.title} onChange={(e) => set({ badgeArrival: { ...h.badgeArrival, title: e.target.value } })} /></Field>
          <Field label="Floating badge — arrival subtitle"><TextInput value={h.badgeArrival.subtitle} onChange={(e) => set({ badgeArrival: { ...h.badgeArrival, subtitle: e.target.value } })} /></Field>
        </div>
      </Card>

      <Card title="Quick-link pills">
        {h.quickLinks.map((q, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-end">
            <Field label="Label"><TextInput value={q.label} onChange={(e) => set({ quickLinks: h.quickLinks.map((x, idx) => idx === i ? { ...x, label: e.target.value } : x) })} /></Field>
            <Field label="Link"><TextInput value={q.to} onChange={(e) => set({ quickLinks: h.quickLinks.map((x, idx) => idx === i ? { ...x, to: e.target.value } : x) })} /></Field>
            <button onClick={() => set({ quickLinks: h.quickLinks.filter((_, idx) => idx !== i) })} className="h-11 w-11 rounded-xl bg-secondary hover:bg-destructive hover:text-white grid place-items-center"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        <Button variant="outline" onClick={() => set({ quickLinks: [...h.quickLinks, { label: "New", to: "/" }] })}><Plus className="w-4 h-4" /> Add</Button>
      </Card>

      <Card title="Stats">
        {h.stats.map((s, i) => (
          <div key={i} className="grid grid-cols-[1fr_2fr_auto] gap-3 items-end">
            <Field label="Value"><TextInput value={s.v} onChange={(e) => set({ stats: h.stats.map((x, idx) => idx === i ? { ...x, v: e.target.value } : x) })} /></Field>
            <Field label="Label"><TextInput value={s.l} onChange={(e) => set({ stats: h.stats.map((x, idx) => idx === i ? { ...x, l: e.target.value } : x) })} /></Field>
            <button onClick={() => set({ stats: h.stats.filter((_, idx) => idx !== i) })} className="h-11 w-11 rounded-xl bg-secondary hover:bg-destructive hover:text-white grid place-items-center"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        <Button variant="outline" onClick={() => set({ stats: [...h.stats, { v: "0", l: "New stat" }] })}><Plus className="w-4 h-4" /> Add stat</Button>
      </Card>

      <Card title="Services section">
        <Field label="Eyebrow"><TextInput value={h.servicesEyebrow} onChange={(e) => set({ servicesEyebrow: e.target.value })} /></Field>
        <Field label="Title" hint="Use \\n for line breaks"><TextArea value={h.servicesTitle} onChange={(e) => set({ servicesTitle: e.target.value })} /></Field>
      </Card>

      <Card title="Why-us section">
        <Field label="Eyebrow"><TextInput value={h.whyEyebrow} onChange={(e) => set({ whyEyebrow: e.target.value })} /></Field>
        <Field label="Title"><TextInput value={h.whyTitle} onChange={(e) => set({ whyTitle: e.target.value })} /></Field>
        <Field label="Body"><TextArea value={h.whyBody} onChange={(e) => set({ whyBody: e.target.value })} /></Field>
        <Field label="Bullet points (one per line)">
          <TextArea
            rows={5}
            value={h.whyPoints.join("\n")}
            onChange={(e) => set({ whyPoints: e.target.value.split("\n") })}
          />
        </Field>
        {h.whyCards.map((c, i) => (
          <div key={i} className="grid grid-cols-[140px_1fr_2fr_auto] gap-3 items-end">
            <Field label="Icon">
              <select value={c.icon} onChange={(e) => set({ whyCards: h.whyCards.map((x, idx) => idx === i ? { ...x, icon: e.target.value as IconName } : x) })} className="w-full h-11 px-4 rounded-xl bg-secondary text-sm">
                {iconNames.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </Field>
            <Field label="Title"><TextInput value={c.t} onChange={(e) => set({ whyCards: h.whyCards.map((x, idx) => idx === i ? { ...x, t: e.target.value } : x) })} /></Field>
            <Field label="Description"><TextInput value={c.d} onChange={(e) => set({ whyCards: h.whyCards.map((x, idx) => idx === i ? { ...x, d: e.target.value } : x) })} /></Field>
            <button onClick={() => set({ whyCards: h.whyCards.filter((_, idx) => idx !== i) })} className="h-11 w-11 rounded-xl bg-secondary hover:bg-destructive hover:text-white grid place-items-center"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        <Button variant="outline" onClick={() => set({ whyCards: [...h.whyCards, { icon: "Star", t: "New", d: "" }] })}><Plus className="w-4 h-4" /> Add card</Button>
      </Card>

      <Card title="Testimonials">
        <Field label="Eyebrow"><TextInput value={h.testimonialsEyebrow} onChange={(e) => set({ testimonialsEyebrow: e.target.value })} /></Field>
        <Field label="Title"><TextInput value={h.testimonialsTitle} onChange={(e) => set({ testimonialsTitle: e.target.value })} /></Field>
        {h.testimonials.map((t, i) => (
          <div key={i} className="p-4 rounded-2xl bg-secondary space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <Field label="Name"><TextInput value={t.name} onChange={(e) => set({ testimonials: h.testimonials.map((x, idx) => idx === i ? { ...x, name: e.target.value } : x) })} /></Field>
              <Field label="Role"><TextInput value={t.role} onChange={(e) => set({ testimonials: h.testimonials.map((x, idx) => idx === i ? { ...x, role: e.target.value } : x) })} /></Field>
              <Field label="Rating (1-5)"><TextInput type="number" min={1} max={5} value={t.rating} onChange={(e) => set({ testimonials: h.testimonials.map((x, idx) => idx === i ? { ...x, rating: Number(e.target.value) } : x) })} /></Field>
            </div>
            <Field label="Quote"><TextArea value={t.quote} onChange={(e) => set({ testimonials: h.testimonials.map((x, idx) => idx === i ? { ...x, quote: e.target.value } : x) })} /></Field>
            <button onClick={() => set({ testimonials: h.testimonials.filter((_, idx) => idx !== i) })} className="text-xs text-destructive font-semibold inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Remove testimonial</button>
          </div>
        ))}
        <Button variant="outline" onClick={() => set({ testimonials: [...h.testimonials, { name: "New", role: "", quote: "", rating: 5 }] })}><Plus className="w-4 h-4" /> Add testimonial</Button>
      </Card>

      <Card title="Bottom CTA">
        <Field label="Title"><TextInput value={h.ctaTitle} onChange={(e) => set({ ctaTitle: e.target.value })} /></Field>
        <Field label="Body"><TextArea value={h.ctaBody} onChange={(e) => set({ ctaBody: e.target.value })} /></Field>
      </Card>
    </>
  );
};
