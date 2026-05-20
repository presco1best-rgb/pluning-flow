import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";
import { iconNames } from "@/content/icons";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { IconName, ServiceContent } from "@/content/defaultContent";

const empty: ServiceContent = {
  slug: "new-service", name: "New service", category: "General",
  short: "", description: "", basePrice: 0, hourlyRate: 0, icon: "Wrench",
  features: [], included: [],
};

export const ServicesPanel = () => {
  const { content, update } = useContent();

  const set = (i: number, patch: Partial<ServiceContent>) =>
    update("services", content.services.map((s, idx) => idx === i ? { ...s, ...patch } : s));
  const add = () => update("services", [...content.services, { ...empty, slug: `new-${Date.now()}` }]);
  const remove = (i: number) => update("services", content.services.filter((_, idx) => idx !== i));

  return (
    <>
      <PanelHeader title="Services catalog" description="Each service powers its own /services/[slug] page with an instant quote calculator." />
      {content.services.map((s, i) => (
        <Card key={i} title={s.name || "(unnamed)"}>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Slug" hint="URL: /services/{slug}"><TextInput value={s.slug} onChange={(e) => set(i, { slug: e.target.value })} /></Field>
            <Field label="Category"><TextInput value={s.category} onChange={(e) => set(i, { category: e.target.value })} /></Field>
            <Field label="Icon">
              <select value={s.icon} onChange={(e) => set(i, { icon: e.target.value as IconName })} className="w-full h-11 px-4 rounded-xl bg-secondary text-sm">
                {iconNames.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Name"><TextInput value={s.name} onChange={(e) => set(i, { name: e.target.value })} /></Field>
          <Field label="Short tagline"><TextInput value={s.short} onChange={(e) => set(i, { short: e.target.value })} /></Field>
          <Field label="Full description"><TextArea rows={4} value={s.description} onChange={(e) => set(i, { description: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Base call-out ($)"><TextInput type="number" value={s.basePrice} onChange={(e) => set(i, { basePrice: Number(e.target.value) })} /></Field>
            <Field label="Hourly rate ($)"><TextInput type="number" value={s.hourlyRate} onChange={(e) => set(i, { hourlyRate: Number(e.target.value) })} /></Field>
          </div>
          <Field label="Feature chips (one per line)">
            <TextArea rows={3} value={s.features.join("\n")} onChange={(e) => set(i, { features: e.target.value.split("\n").filter(Boolean) })} />
          </Field>
          <Field label="What's included (one per line)">
            <TextArea rows={5} value={s.included.join("\n")} onChange={(e) => set(i, { included: e.target.value.split("\n").filter(Boolean) })} />
          </Field>
          <button onClick={() => remove(i)} className="text-xs text-destructive font-semibold inline-flex items-center gap-1"><Trash2 className="w-3 h-3" /> Delete service</button>
        </Card>
      ))}
      <Button variant="hero" onClick={add}><Plus className="w-4 h-4" /> Add service</Button>
    </>
  );
};
