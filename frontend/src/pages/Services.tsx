import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";
import { DropletHover } from "@/components/effects/DropletHover";

const Services = () => {
  const { content } = useContent();
  const { servicesPage, services } = content;
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return services;
    return services.filter(
      (s) =>
        s.name.toLowerCase().includes(term) ||
        s.short.toLowerCase().includes(term) ||
        s.category.toLowerCase().includes(term),
    );
  }, [q, services]);

  return (
    <div className="container mx-auto px-6 lg:px-10 py-16">
      <div className="max-w-2xl">
        <span className="text-orange text-sm font-semibold uppercase tracking-wider">{servicesPage.eyebrow}</span>
        <h1 className="text-5xl md:text-6xl font-extrabold mt-2 leading-tight whitespace-pre-line">{servicesPage.title}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{servicesPage.subtitle}</p>
      </div>

      <div className="mt-10 max-w-md relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setParams(e.target.value ? { q: e.target.value } : {});
          }}
          placeholder={servicesPage.searchPlaceholder}
          className="w-full h-12 pl-11 pr-4 rounded-full bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
        />
      </div>

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((s) => (
          <DropletHover key={s.slug}>
            <Link
              to={`/services/${s.slug}`}
              className="group block p-8 rounded-3xl bg-white border border-border transition-smooth hover:-translate-y-2 hover:shadow-lift hover:border-orange h-full"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-14 h-14 rounded-2xl bg-orange-soft grid place-items-center group-hover:gradient-orange transition-smooth">
                  <Icon name={s.icon} className="w-7 h-7 text-orange group-hover:text-white transition-smooth" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.category}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{s.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.short}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">From <strong className="text-foreground">${s.basePrice}</strong></span>
                <span className="text-orange font-semibold inline-flex items-center gap-1">
                  Details <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </DropletHover>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 text-muted-foreground">
            No services match "{q}". Try a different keyword.
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
