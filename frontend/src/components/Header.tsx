import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";
import { HydroShine } from "./effects/HydroShine";

export const Header = () => {
  const { content } = useContent();
  const { brand, nav, header } = content;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-focus mobile search when opened.
  useEffect(() => {
    if (searchOpen) mobileSearchRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (value: string) => {
    if (!value.trim()) return;
    navigate(`/services?q=${encodeURIComponent(value)}`);
    setSearchOpen(false);
    setOpen(false);
  };

  const Logo = () => (
    <span className="w-9 h-9 rounded-2xl gradient-orange grid place-items-center overflow-hidden shrink-0">
      {brand.logoImage ? (
        <img src={brand.logoImage} alt={`${brand.name} logo`} className="w-full h-full object-cover" />
      ) : (
        <Icon name={brand.logoIcon} className="w-5 h-5 text-white" />
      )}
    </span>
  );

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled ? "bg-white/90 backdrop-blur-lg shadow-soft" : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-10 h-20 flex items-center justify-between gap-3 md:gap-6">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-lg md:text-xl text-foreground min-w-0">
          <Logo />
          <span className="truncate">{brand.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-smooth",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 flex-1 max-w-sm">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="search"
              placeholder={header.searchPlaceholder}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitSearch(e.currentTarget.value);
              }}
              className="w-full h-11 pl-11 pr-4 rounded-full bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
            />
          </div>
        </div>

        <HydroShine className="hidden md:inline-flex">
          <Button variant="navy" size="default" onClick={() => navigate(header.ctaHref)}>
            {header.ctaLabel}
          </Button>
        </HydroShine>

        {/* Mobile right cluster: search + menu */}
        <div className="flex items-center gap-1 md:hidden">
          <button
            onClick={() => setSearchOpen((s) => !s)}
            className="p-2 rounded-full hover:bg-secondary"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
          >
            {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="p-2 rounded-full hover:bg-secondary"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      {searchOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-3 shadow-soft">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              ref={mobileSearchRef}
              type="search"
              placeholder={header.searchPlaceholder}
              onKeyDown={(e) => {
                if (e.key === "Enter") submitSearch(e.currentTarget.value);
              }}
              className="w-full h-11 pl-11 pr-4 rounded-full bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
            />
          </div>
        </div>
      )}

      {open && (
        <div className="lg:hidden bg-white border-t border-border px-4 py-5 space-y-2 shadow-soft">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "block px-4 py-2.5 rounded-full text-sm font-medium",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground",
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
          <Button variant="navy" className="w-full" onClick={() => { setOpen(false); navigate(header.ctaHref); }}>
            {header.ctaLabel}
          </Button>
        </div>
      )}
    </header>
  );
};
