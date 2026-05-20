import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";

export const ServicesPagePanel = () => {
  const { content, update } = useContent();
  const p = content.servicesPage;
  const set = (patch: Partial<typeof p>) => update("servicesPage", { ...p, ...patch });
  return (
    <>
      <PanelHeader title="Services page" description="Header copy for the /services listing page." />
      <Card>
        <Field label="Eyebrow"><TextInput value={p.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} /></Field>
        <Field label="Title" hint="Use \\n for a line break"><TextArea value={p.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        <Field label="Subtitle"><TextArea value={p.subtitle} onChange={(e) => set({ subtitle: e.target.value })} /></Field>
        <Field label="Search placeholder"><TextInput value={p.searchPlaceholder} onChange={(e) => set({ searchPlaceholder: e.target.value })} /></Field>
      </Card>
    </>
  );
};
