import { useContent } from "@/content/ContentContext";
import { iconNames } from "@/content/icons";
import { Card, Field, PanelHeader, TextInput } from "./_ui";
import { ImageUpload } from "@/components/admin/ImageUpload";

export const BrandPanel = () => {
  const { content, update } = useContent();
  const b = content.brand;
  const set = (patch: Partial<typeof b>) => update("brand", { ...b, ...patch });

  return (
    <>
      <PanelHeader title="Brand & Logo" description="Business name, tagline, logo (uploaded image or icon mark), and primary brand colors used across the entire site." />

      <Card title="Identity">
        <Field label="Business name"><TextInput value={b.name} onChange={(e) => set({ name: e.target.value })} /></Field>
        <Field label="Tagline"><TextInput value={b.tagline} onChange={(e) => set({ tagline: e.target.value })} /></Field>
      </Card>

      <Card title="Logo">
        <Field label="Logo image" hint="Upload a square PNG/JPG (max ~1.5MB). When set, this replaces the icon mark in the header and footer.">
          <ImageUpload
            value={b.logoImage}
            onChange={(v) => set({ logoImage: v })}
            previewClass="aspect-square max-w-[160px]"
            hint="Best results: square image with transparent background."
          />
        </Field>
        <Field label="Fallback icon" hint="Used when no logo image is uploaded.">
          <select
            value={b.logoIcon}
            onChange={(e) => set({ logoIcon: e.target.value as typeof b.logoIcon })}
            className="w-full h-11 px-4 rounded-xl bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm"
          >
            {iconNames.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </Field>
      </Card>

      <Card title="Brand colors (HSL)">
        <Field label="Navy / primary" hint='Format: "H S% L%". Example: 217 33% 17%'>
          <TextInput value={b.primaryNavy} onChange={(e) => set({ primaryNavy: e.target.value })} />
        </Field>
        <Field label="Orange / accent" hint='Format: "H S% L%". Example: 24 94% 53%'>
          <TextInput value={b.primaryOrange} onChange={(e) => set({ primaryOrange: e.target.value })} />
        </Field>
        <div className="flex gap-4 pt-2">
          <div className="flex-1 h-16 rounded-xl" style={{ background: `hsl(${b.primaryNavy})` }} />
          <div className="flex-1 h-16 rounded-xl" style={{ background: `hsl(${b.primaryOrange})` }} />
        </div>
      </Card>
    </>
  );
};
