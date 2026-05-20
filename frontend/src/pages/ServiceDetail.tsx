import { useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";
import { PressureGauge } from "@/components/effects/PressureGauge";
import { HydroShine } from "@/components/effects/HydroShine";

const ServiceDetail = () => {
  const { slug } = useParams();
  const { content } = useContent();
  const service = content.services.find((s) => s.slug === slug);
  const [hours, setHours] = useState(2);
  const [urgent, setUrgent] = useState(false);

  const total = useMemo(() => {
    if (!service) return 0;
    const base = service.basePrice + service.hourlyRate * hours;
    return urgent ? Math.round(base * 1.35) : base;
  }, [service, hours, urgent]);

  // Translate quote into a 0..100 "pressure" reading for the gauge.
  const pressure = useMemo(() => {
    if (!service) return 0;
    const ceiling = service.basePrice + service.hourlyRate * 8 * 1.35 || 1;
    return Math.round((total / ceiling) * 100);
  }, [service, total]);

  if (!service) return <Navigate to="/services" replace />;

  return (
    <div className="container mx-auto px-6 lg:px-10 py-12">
      <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-orange transition-smooth">
        <ArrowLeft className="w-4 h-4" /> All services
      </Link>

      <div className="mt-8 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl gradient-orange grid place-items-center shadow-orange">
              <Icon name={service.icon} className="w-8 h-8 text-white" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {service.category}
            </span>
          </div>
          <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight">{service.name}</h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-2xl">{service.description}</p>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            {service.features.map((f) => (
              <div key={f} className="p-5 rounded-2xl bg-secondary">
                <CheckCircle2 className="w-5 h-5 text-orange mb-2" />
                <div className="font-semibold text-sm">{f}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 rounded-3xl bg-white border border-border">
            <h2 className="text-2xl font-bold mb-2">What's included</h2>
            <p className="text-muted-foreground text-sm mb-6">Every visit comes with our promise:</p>
            <ul className="space-y-3 text-sm">
              {service.included.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange mt-0.5 shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Quote calculator */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 p-8 rounded-3xl bg-primary text-primary-foreground shadow-lift">
            <div className="text-xs uppercase tracking-wider text-white/60">Instant quote</div>
            <div className="mt-2 text-5xl font-extrabold">
              ${total}
              <span className="text-base font-medium text-white/60 ml-1">est.</span>
            </div>
            <p className="text-sm text-white/70 mt-2">Final price confirmed on-site, before any work begins.</p>

            <div className="mt-6 -mx-2">
              <PressureGauge value={pressure} label={urgent ? "Emergency rate" : "Standard rate"} />
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-white/80">Estimated hours</span>
                  <strong>{hours}h</strong>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full accent-orange"
                />
              </div>

              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm text-white/80">Emergency / after-hours</span>
                <span
                  onClick={() => setUrgent((u) => !u)}
                  className={`w-11 h-6 rounded-full transition-smooth relative ${urgent ? "bg-orange" : "bg-white/20"}`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-smooth ${urgent ? "translate-x-5" : ""}`}
                  />
                </span>
                <input type="checkbox" className="hidden" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} />
              </label>

              <div className="flex items-center justify-between text-sm text-white/70 border-t border-white/10 pt-4">
                <span>Base call-out</span><span>${service.basePrice}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-white/70 -mt-3">
                <span>Labor ({hours}h × ${service.hourlyRate})</span><span>${service.hourlyRate * hours}</span>
              </div>

              <HydroShine className="w-full">
                <Button asChild variant="hero" size="lg" className="w-full">
                  <Link to="/book">Book this service <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </HydroShine>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ServiceDetail;
