import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";

export const SeoPanel = () => {
  const { content, update } = useContent();
  const s = content.seo;
  const set = (patch: Partial<typeof s>) => update("seo", { ...s, ...patch });
  return (
    <>
      <PanelHeader title="SEO" description="Page title, meta description, and Open Graph metadata." />
      <Card>
        <Field label="Page title" hint={`${s.title.length} characters · keep under 60`}><TextInput value={s.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        <Field label="Meta description" hint={`${s.description.length} characters · keep under 160`}><TextArea value={s.description} onChange={(e) => set({ description: e.target.value })} /></Field>
        <Field label="OG title"><TextInput value={s.ogTitle} onChange={(e) => set({ ogTitle: e.target.value })} /></Field>
        <Field label="OG description"><TextArea value={s.ogDescription} onChange={(e) => set({ ogDescription: e.target.value })} /></Field>
      </Card>
    </>
  );
};
