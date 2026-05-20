import { useContent } from "@/content/ContentContext";
import { Card, Field, PanelHeader, TextInput } from "./_ui";

export const SocialsPanel = () => {
  const { content, update } = useContent();
  const s = content.socials;
  const set = (patch: Partial<typeof s>) => update("socials", { ...s, ...patch });

  return (
    <>
      <PanelHeader
        title="Social handles & contact"
        description="Used by the floating social cluster on every page and the footer. Leave a field empty to hide that icon."
      />
      <Card title="Social profiles">
        <Field label="Facebook URL"><TextInput value={s.facebook} onChange={(e) => set({ facebook: e.target.value })} placeholder="https://facebook.com/yourpage" /></Field>
        <Field label="Instagram URL"><TextInput value={s.instagram} onChange={(e) => set({ instagram: e.target.value })} placeholder="https://instagram.com/yourhandle" /></Field>
        <Field label="Twitter / X URL"><TextInput value={s.twitter} onChange={(e) => set({ twitter: e.target.value })} placeholder="https://twitter.com/yourhandle" /></Field>
        <Field label="TikTok URL"><TextInput value={s.tiktok} onChange={(e) => set({ tiktok: e.target.value })} placeholder="https://tiktok.com/@yourhandle" /></Field>
      </Card>
      <Card title="Direct contact">
        <Field label="Phone (with country/area code)" hint="Used for the click-to-call icon."><TextInput value={s.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="(555) 010-9090" /></Field>
        <Field label="Email" hint="Used for the click-to-email icon."><TextInput value={s.email} onChange={(e) => set({ email: e.target.value })} placeholder="hello@example.com" /></Field>
      </Card>
    </>
  );
};
