import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextInput } from "./_ui";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const NavPanel = () => {
  const { content, update } = useContent();

  const setNav = (i: number, patch: Partial<{ to: string; label: string }>) => {
    const next = content.nav.map((n, idx) => (idx === i ? { ...n, ...patch } : n));
    update("nav", next);
  };
  const addNav = () => update("nav", [...content.nav, { to: "/", label: "New link" }]);
  const removeNav = (i: number) => update("nav", content.nav.filter((_, idx) => idx !== i));

  const setHeader = (patch: Partial<typeof content.header>) =>
    update("header", { ...content.header, ...patch });

  return (
    <>
      <PanelHeader title="Navigation" description="Header navigation links and the primary CTA button." />

      <Card title="Header CTA & search">
        <Field label="CTA button label"><TextInput value={content.header.ctaLabel} onChange={(e) => setHeader({ ctaLabel: e.target.value })} /></Field>
        <Field label="CTA link"><TextInput value={content.header.ctaHref} onChange={(e) => setHeader({ ctaHref: e.target.value })} /></Field>
        <Field label="Search placeholder"><TextInput value={content.header.searchPlaceholder} onChange={(e) => setHeader({ searchPlaceholder: e.target.value })} /></Field>
      </Card>

      <Card title="Navigation links">
        {content.nav.map((n, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-end">
            <Field label="Label"><TextInput value={n.label} onChange={(e) => setNav(i, { label: e.target.value })} /></Field>
            <Field label="Path"><TextInput value={n.to} onChange={(e) => setNav(i, { to: e.target.value })} /></Field>
            <button onClick={() => removeNav(i)} className="h-11 w-11 rounded-xl bg-secondary hover:bg-destructive hover:text-white grid place-items-center transition-smooth">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <Button variant="outline" onClick={addNav}><Plus className="w-4 h-4" /> Add link</Button>
      </Card>
    </>
  );
};
