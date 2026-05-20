import { type ReactNode, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

export const PanelHeader = ({ title, description }: { title: string; description?: string }) => (
  <div className="mb-8">
    <h1 className="text-3xl font-extrabold">{title}</h1>
    {description && <p className="mt-2 text-muted-foreground">{description}</p>}
  </div>
);

export const Card = ({ children, title }: { children: ReactNode; title?: string }) => (
  <div className="bg-white rounded-3xl border border-border p-6 mb-6">
    {title && <h2 className="font-bold text-lg mb-4">{title}</h2>}
    <div className="space-y-4">{children}</div>
  </div>
);

type FieldProps = {
  label: string;
  hint?: string;
  children: ReactNode;
};
export const Field = ({ label, hint, children }: FieldProps) => (
  <label className="block">
    <div className="text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wider">{label}</div>
    {children}
    {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
  </label>
);

const baseInput =
  "w-full h-11 px-4 rounded-xl bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth";

export const TextInput = (props: InputHTMLAttributes<HTMLInputElement>) => (
  <input {...props} className={`${baseInput} ${props.className ?? ""}`} />
);

export const TextArea = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea {...props} className={`${baseInput} h-auto py-3 resize-y min-h-[88px] ${props.className ?? ""}`} />
);

export const Toggle = ({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) => (
  <label className="flex items-center justify-between cursor-pointer py-2">
    <span className="text-sm text-foreground">{label}</span>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-11 h-6 rounded-full relative transition-smooth ${checked ? "bg-orange" : "bg-border"}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-smooth ${checked ? "translate-x-5" : ""}`} />
    </button>
  </label>
);
