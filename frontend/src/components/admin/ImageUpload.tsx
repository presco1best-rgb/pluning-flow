import { useRef, useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";

type Props = {
  value: string;
  onChange: (next: string) => void;
  /** Optional aspect className for the preview frame, e.g. "aspect-square" */
  previewClass?: string;
  /** Bytes — defaults to 1.5MB. localStorage budget is small. */
  maxBytes?: number;
  hint?: string;
};

/**
 * Image picker for the admin CMS.
 * Stores the picture as a data URL in the content JSON (which lives in
 * localStorage). Also accepts pasted URLs for externally hosted images.
 */
export const ImageUpload = ({ value, onChange, previewClass = "aspect-video", maxBytes = 1_500_000, hint }: Props) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return toast.error("Please select an image file");
    if (file.size > maxBytes) {
      return toast.error(`Image is too large (max ${(maxBytes / 1_000_000).toFixed(1)}MB). Try a smaller file or paste a URL instead.`);
    }
    setBusy(true);
    const reader = new FileReader();
    reader.onload = () => {
      onChange(String(reader.result));
      setBusy(false);
      toast.success("Image uploaded");
    };
    reader.onerror = () => {
      setBusy(false);
      toast.error("Couldn't read that file");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-3">
      <div className={`relative rounded-2xl bg-secondary border-2 border-dashed border-border overflow-hidden ${previewClass}`}>
        {value ? (
          <>
            {/* eslint-disable-next-line jsx-a11y/img-redundant-alt */}
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white grid place-items-center hover:bg-destructive"
              aria-label="Remove image"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="absolute inset-0 grid place-items-center text-muted-foreground text-sm">
            <div className="flex flex-col items-center gap-2">
              <ImageIcon className="w-8 h-8 opacity-50" />
              <span>No image yet</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-xl gradient-orange text-white text-sm font-semibold shadow-orange disabled:opacity-60"
        >
          <Upload className="w-4 h-4" /> {busy ? "Uploading…" : value ? "Replace image" : "Upload image"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
        <input
          type="text"
          value={value && value.startsWith("data:") ? "" : value}
          placeholder="…or paste an image URL"
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 min-w-[200px] h-11 px-4 rounded-xl bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
        />
      </div>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
};
