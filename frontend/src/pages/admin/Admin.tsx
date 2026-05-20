import { Link, NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import { Lock, LogOut, Save, RotateCcw, Download, Upload } from "lucide-react";
import { useContent } from "@/content/ContentContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { BrandPanel } from "./panels/BrandPanel";
import { NavPanel } from "./panels/NavPanel";
import { HomePanel } from "./panels/HomePanel";
import { ServicesPanel } from "./panels/ServicesPanel";
import { ServicesPagePanel } from "./panels/ServicesPagePanel";
import { BookPanel } from "./panels/BookPanel";
import { AboutPanel } from "./panels/AboutPanel";
import { FooterPanel } from "./panels/FooterPanel";
import { SocialsPanel } from "./panels/SocialsPanel";
import { SeoPanel } from "./panels/SeoPanel";
import { EffectsPanel } from "./panels/EffectsPanel";

const ADMIN_KEY = "pluning.admin.session";
const PASSWORD = "pluning-admin"; // demo only — local CMS, not real auth

const sections = [
  { to: "brand", label: "Brand & Logo" },
  { to: "nav", label: "Navigation" },
  { to: "home", label: "Home page" },
  { to: "services", label: "Services (catalog)" },
  { to: "services-page", label: "Services page" },
  { to: "book", label: "Book page" },
  { to: "about", label: "About page" },
  { to: "footer", label: "Footer" },
  { to: "socials", label: "Socials & contact" },
  { to: "seo", label: "SEO" },
  { to: "effects", label: "Animations & effects" },
];

const Gate = ({ children }: { children: ReactNode }) => {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(ADMIN_KEY) === "1");
  const [pw, setPw] = useState("");

  if (authed) return <>{children}</>;
  return (
    <div className="min-h-screen grid place-items-center bg-secondary px-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (pw === PASSWORD) {
            sessionStorage.setItem(ADMIN_KEY, "1");
            setAuthed(true);
          } else {
            toast.error("Incorrect password");
          }
        }}
        className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-lift border border-border"
      >
        <div className="w-12 h-12 rounded-2xl gradient-orange grid place-items-center mb-5">
          <Lock className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-extrabold">Admin access</h1>
        <p className="text-sm text-muted-foreground mt-1">Demo password: <code className="bg-secondary px-2 py-0.5 rounded">pluning-admin</code></p>
        <input
          type="password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Password"
          className="mt-6 w-full h-12 px-4 rounded-xl bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
        />
        <Button type="submit" variant="hero" size="lg" className="w-full mt-4">Sign in</Button>
        <Link to="/" className="mt-4 block text-center text-xs text-muted-foreground hover:text-foreground">← Back to site</Link>
      </form>
    </div>
  );
};

const Admin = () => {
  const { content, setContent, reset } = useContent();
  const location = useLocation();

  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pluning-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Content exported");
  };

  const importJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const next = JSON.parse(String(reader.result));
        setContent(next);
        toast.success("Content imported");
      } catch {
        toast.error("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  return (
    <Gate>
      <div className="min-h-screen flex bg-secondary">
        {/* Sidebar */}
        <aside className="w-72 shrink-0 bg-primary text-primary-foreground flex flex-col">
          <div className="p-6 border-b border-white/10">
            <Link to="/" className="text-xs text-white/60 hover:text-white">← View site</Link>
            <h1 className="mt-2 text-2xl font-extrabold">Pluning CMS</h1>
            <p className="text-xs text-white/60 mt-1">All edits saved to this browser</p>
          </div>
          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {sections.map((s) => (
              <NavLink
                key={s.to}
                to={s.to}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-xl text-sm font-medium transition-smooth ${
                    isActive ? "bg-orange text-white shadow-orange" : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {s.label}
              </NavLink>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10 space-y-2">
            <button onClick={exportJson} className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/80 hover:bg-white/5 hover:text-white">
              <Download className="w-4 h-4" /> Export JSON
            </button>
            <label className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/80 hover:bg-white/5 hover:text-white cursor-pointer">
              <Upload className="w-4 h-4" /> Import JSON
              <input type="file" accept="application/json" className="hidden" onChange={(e) => e.target.files?.[0] && importJson(e.target.files[0])} />
            </label>
            <button
              onClick={() => { if (confirm("Reset ALL content to defaults?")) { reset(); toast.success("Reset to defaults"); } }}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              <RotateCcw className="w-4 h-4" /> Reset to defaults
            </button>
            <button
              onClick={() => { sessionStorage.removeItem(ADMIN_KEY); window.location.reload(); }}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/80 hover:bg-white/5 hover:text-white"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-8 lg:p-12">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
              <Save className="w-3 h-3" /> Auto-saved · {new Date().toLocaleTimeString()}
            </div>
            <Routes>
              <Route index element={<Navigate to="brand" replace />} />
              <Route path="brand" element={<BrandPanel />} />
              <Route path="nav" element={<NavPanel />} />
              <Route path="home" element={<HomePanel />} />
              <Route path="services" element={<ServicesPanel />} />
              <Route path="services-page" element={<ServicesPagePanel />} />
              <Route path="book" element={<BookPanel />} />
              <Route path="about" element={<AboutPanel />} />
              <Route path="footer" element={<FooterPanel />} />
              <Route path="socials" element={<SocialsPanel />} />
              <Route path="seo" element={<SeoPanel />} />
              <Route path="effects" element={<EffectsPanel />} />
            </Routes>
          </div>
        </main>
      </div>
    </Gate>
  );
};

export default Admin;
