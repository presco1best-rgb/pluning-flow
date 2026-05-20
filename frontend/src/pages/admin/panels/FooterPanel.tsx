import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FooterPanel = () => {
  const { content, update } = useContent();
  const f = content.footer;
  const set = (patch: Partial<typeof f>) => update("footer", { ...f, ...patch });

  return (
    <>
      <PanelHeader title="Footer" />
      <Card title="About blurb & copyright">
        <Field label="Blurb"><TextArea value={f.blurb} onChange={(e) => set({ blurb: e.target.value })} /></Field>
        <Field label="Copyright" hint="Use {year} for the current year"><TextInput value={f.copyright} onChange={(e) => set({ copyright: e.target.value })} /></Field>
      </Card>

      <Card title="Contact">
        <Field label="Phone"><TextInput value={f.contact.phone} onChange={(e) => set({ contact: { ...f.contact, phone: e.target.value } })} /></Field>
        <Field label="Email"><TextInput value={f.contact.email} onChange={(e) => set({ contact: { ...f.contact, email: e.target.value } })} /></Field>
        <Field label="Address"><TextInput value={f.contact.address} onChange={(e) => set({ contact: { ...f.contact, address: e.target.value } })} /></Field>
      </Card>

      {f.columns.map((col, ci) => (
        <Card key={ci} title={`Column: ${col.title}`}>
          <Field label="Column title"><TextInput value={col.title} onChange={(e) => set({ columns: f.columns.map((c, idx) => idx === ci ? { ...c, title: e.target.value } : c) })} /></Field>
          {col.links.map((l, li) => (
            <div key={li} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-end">
              <Field label="Label"><TextInput value={l.label} onChange={(e) => set({ columns: f.columns.map((c, idx) => idx === ci ? { ...c, links: c.links.map((x, j) => j === li ? { ...x, label: e.target.value } : x) } : c) })} /></Field>
              <Field label="Link"><TextInput value={l.to} onChange={(e) => set({ columns: f.columns.map((c, idx) => idx === ci ? { ...c, links: c.links.map((x, j) => j === li ? { ...x, to: e.target.value } : x) } : c) })} /></Field>
              <button onClick={() => set({ columns: f.columns.map((c, idx) => idx === ci ? { ...c, links: c.links.filter((_, j) => j !== li) } : c) })} className="h-11 w-11 rounded-xl bg-secondary hover:bg-destructive hover:text-white grid place-items-center"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
          <Button variant="outline" onClick={() => set({ columns: f.columns.map((c, idx) => idx === ci ? { ...c, links: [...c.links, { label: "New", to: "/" }] } : c) })}><Plus className="w-4 h-4" /> Add link</Button>
          <button onClick={() => set({ columns: f.columns.filter((_, idx) => idx !== ci) })} className="text-xs text-destructive font-semibold inline-flex items-center gap-1 mt-2"><Trash2 className="w-3 h-3" /> Remove column</button>
        </Card>
      ))}
      <Button variant="hero" onClick={() => set({ columns: [...f.columns, { title: "New column", links: [] }] })}><Plus className="w-4 h-4" /> Add column</Button>
    </>
  );
};
