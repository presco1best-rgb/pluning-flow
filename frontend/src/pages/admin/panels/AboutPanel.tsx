import { useContent } from "@/content/ContentContext";
import { iconNames } from "@/content/icons";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { IconName } from "@/content/defaultContent";

export const AboutPanel = () => {
  const { content, update } = useContent();
  const a = content.about;
  const set = (patch: Partial<typeof a>) => update("about", { ...a, ...patch });

  return (
    <>
      <PanelHeader title="About page" />
      <Card title="Header">
        <Field label="Eyebrow"><TextInput value={a.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} /></Field>
        <Field label="Title"><TextInput value={a.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        <Field label="Body"><TextArea rows={6} value={a.body} onChange={(e) => set({ body: e.target.value })} /></Field>
      </Card>
      <Card title="Pillars">
        {a.pillars.map((p, i) => (
          <div key={i} className="grid grid-cols-[140px_1fr_2fr_auto] gap-3 items-end">
            <Field label="Icon">
              <select value={p.icon} onChange={(e) => set({ pillars: a.pillars.map((x, idx) => idx === i ? { ...x, icon: e.target.value as IconName } : x) })} className="w-full h-11 px-4 rounded-xl bg-secondary text-sm">
                {iconNames.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </Field>
            <Field label="Title"><TextInput value={p.t} onChange={(e) => set({ pillars: a.pillars.map((x, idx) => idx === i ? { ...x, t: e.target.value } : x) })} /></Field>
            <Field label="Description"><TextInput value={p.d} onChange={(e) => set({ pillars: a.pillars.map((x, idx) => idx === i ? { ...x, d: e.target.value } : x) })} /></Field>
            <button onClick={() => set({ pillars: a.pillars.filter((_, idx) => idx !== i) })} className="h-11 w-11 rounded-xl bg-secondary hover:bg-destructive hover:text-white grid place-items-center"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        <Button variant="outline" onClick={() => set({ pillars: [...a.pillars, { icon: "Star", t: "New", d: "" }] })}><Plus className="w-4 h-4" /> Add pillar</Button>
      </Card>
      <Card title="CTA">
        <Field label="Button label"><TextInput value={a.ctaLabel} onChange={(e) => set({ ctaLabel: e.target.value })} /></Field>
        <Field label="Button link"><TextInput value={a.ctaHref} onChange={(e) => set({ ctaHref: e.target.value })} /></Field>
      </Card>
    </>
  );
};
