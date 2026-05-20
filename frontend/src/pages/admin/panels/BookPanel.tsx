import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextArea, TextInput } from "./_ui";

export const BookPanel = () => {
  const { content, update } = useContent();
  const p = content.bookPage;
  const set = (patch: Partial<typeof p>) => update("bookPage", { ...p, ...patch });
  return (
    <>
      <PanelHeader title="Book page" description="Booking page header and time slot configuration." />
      <Card>
        <Field label="Eyebrow"><TextInput value={p.eyebrow} onChange={(e) => set({ eyebrow: e.target.value })} /></Field>
        <Field label="Title"><TextInput value={p.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        <Field label="Subtitle"><TextArea value={p.subtitle} onChange={(e) => set({ subtitle: e.target.value })} /></Field>
        <Field label="Confirmation title"><TextInput value={p.confirmationTitle} onChange={(e) => set({ confirmationTitle: e.target.value })} /></Field>
        <Field label="Time slots (comma-separated)" hint="e.g. 08:00, 10:00, 12:00, 14:00, 16:00, 18:00">
          <TextInput value={p.timeSlots.join(", ")} onChange={(e) => set({ timeSlots: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
        </Field>
      </Card>
    </>
  );
};
