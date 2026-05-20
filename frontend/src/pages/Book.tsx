import { useMemo, useState } from "react";
import { addDays, format, isSameDay, startOfDay } from "date-fns";
import { CalendarDays, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";
import { toast } from "sonner";
import { PipeLoader } from "@/components/effects/PipeLoader";
import { LeakyPipeFix } from "@/components/effects/LeakyPipeFix";
import { DrainSpiral } from "@/components/effects/DrainSpiral";

const Book = () => {
  const { content } = useContent();
  const { bookPage, services } = content;
  const slots = bookPage.timeSlots;

  const days = useMemo(() => Array.from({ length: 10 }, (_, i) => addDays(startOfDay(new Date()), i)), []);
  const [date, setDate] = useState<Date>(days[0]);
  const [time, setTime] = useState<string | null>(null);
  const [serviceSlug, setServiceSlug] = useState(services[0]?.slug ?? "");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) return toast.error("Please pick a time slot");
    if (!form.name || !form.email || !form.phone || !form.address) return toast.error("Please fill in all required fields");
    setSubmitting(true);

    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000"}/api/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: form.address,
        notes: form.notes,
        time,
        date: date.toISOString(),
        serviceSlug,
      }),
    });

    const payload = await response.json();
    if (!response.ok) {
      setSubmitting(false);
      toast.error(payload.error || "Booking failed. Please try again.");
      return;
    }

    setSubmitting(false);
    setSubmitted(true);
    toast.success("Booking received! We'll text you a confirmation shortly.");
  };

  if (submitting) {
    return (
      <div className="container mx-auto px-6 lg:px-10 py-32 text-center">
        <PipeLoader label="Reserving your slot…" size={160} />
      </div>
    );
  }

  if (submitted) {
    const service = services.find((s) => s.slug === serviceSlug);
    return (
      <div className="container mx-auto px-6 lg:px-10 py-20 max-w-xl text-center">
        <DrainSpiral>
          <div className="w-20 h-20 mx-auto rounded-full gradient-orange grid place-items-center shadow-orange">
            <Icon name="ShieldCheck" className="w-10 h-10 text-white" />
          </div>
        </DrainSpiral>
        <h1 className="mt-8 text-4xl font-extrabold">{bookPage.confirmationTitle}</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We've reserved <strong className="text-foreground">{service?.name}</strong> on{" "}
          <strong className="text-foreground">{format(date, "EEE, MMM d")}</strong> at{" "}
          <strong className="text-foreground">{time}</strong>. A confirmation will be sent to{" "}
          <strong className="text-foreground">{form.email}</strong>.
        </p>
        <div className="mt-8 flex justify-center"><LeakyPipeFix fixed /></div>
        <div className="mt-8 p-6 rounded-3xl bg-secondary text-left text-sm space-y-2">
          <div><span className="text-muted-foreground">Address:</span> {form.address}</div>
          <div><span className="text-muted-foreground">Phone:</span> {form.phone}</div>
          {form.notes && <div><span className="text-muted-foreground">Notes:</span> {form.notes}</div>}
        </div>
        <Button variant="navy" className="mt-8" onClick={() => { setSubmitted(false); setTime(null); }}>
          Book another visit
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 lg:px-10 py-8 md:py-12 pb-32">
      <div className="max-w-2xl">
        <span className="text-orange text-xs md:text-sm font-semibold uppercase tracking-wider">{bookPage.eyebrow}</span>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mt-2 leading-tight">{bookPage.title}</h1>
        <p className="mt-3 md:mt-5 text-sm md:text-lg text-muted-foreground">{bookPage.subtitle}</p>
      </div>

      <form onSubmit={submit} className="mt-8 md:mt-12 grid lg:grid-cols-3 gap-5 md:gap-8">
        <div className="lg:col-span-2 space-y-5 md:space-y-8">
          <div className="p-4 md:p-6 rounded-3xl bg-white border border-border">
            <div className="flex items-center gap-2 text-sm font-semibold mb-3 md:mb-4">
              <CalendarDays className="w-4 h-4 text-orange" /> Select a date
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
              {days.map((d) => {
                const active = isSameDay(d, date);
                return (
                  <button
                    type="button"
                    key={d.toISOString()}
                    onClick={() => { setDate(d); setTime(null); }}
                    className={`shrink-0 snap-start w-16 md:w-20 py-2.5 md:py-3 rounded-2xl text-center transition-smooth ${
                      active ? "bg-primary text-primary-foreground shadow-soft" : "bg-secondary text-foreground hover:bg-orange-soft"
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-wider opacity-70">{format(d, "EEE")}</div>
                    <div className="text-lg md:text-xl font-extrabold mt-1">{format(d, "d")}</div>
                    <div className="text-[10px] opacity-70">{format(d, "MMM")}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 md:p-6 rounded-3xl bg-white border border-border">
            <div className="flex items-center gap-2 text-sm font-semibold mb-3 md:mb-4">
              <Clock className="w-4 h-4 text-orange" /> Available slots
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {slots.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setTime(s)}
                  className={`py-2.5 md:py-3 rounded-xl text-sm font-semibold transition-smooth ${
                    time === s ? "bg-orange text-white shadow-orange" : "bg-secondary text-foreground hover:bg-orange-soft"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 md:p-6 rounded-3xl bg-white border border-border">
            <div className="text-sm font-semibold mb-3 md:mb-4">Service</div>
            <div className="grid sm:grid-cols-2 gap-2">
              {services.map((s) => (
                <button
                  type="button"
                  key={s.slug}
                  onClick={() => setServiceSlug(s.slug)}
                  className={`flex items-center gap-3 p-3 rounded-2xl text-left transition-smooth ${
                    serviceSlug === s.slug ? "bg-orange-soft border-2 border-orange" : "bg-secondary border-2 border-transparent hover:border-orange/40"
                  }`}
                >
                  <Icon name={s.icon} className="w-5 h-5 text-orange shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{s.name}</div>
                    <div className="text-xs text-muted-foreground">From ${s.basePrice}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 md:space-y-6">
          <div className="p-4 md:p-6 rounded-3xl bg-white border border-border space-y-3 md:space-y-4">
            <div className="text-sm font-semibold">Your details</div>
            {([
              ["name", "Full name", "text"],
              ["email", "Email", "email"],
              ["phone", "Phone", "tel"],
              ["address", "Service address", "text"],
            ] as const).map(([k, label, type]) => (
              <div key={k}>
                <label className="text-xs text-muted-foreground">{label} *</label>
                <input
                  type={type}
                  required
                  value={form[k]}
                  onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))}
                  className="mt-1 w-full h-11 px-4 rounded-xl bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth"
                />
              </div>
            ))}
            <div>
              <label className="text-xs text-muted-foreground">Notes (optional)</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                className="mt-1 w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-orange focus:bg-white outline-none text-sm transition-smooth resize-none"
              />
            </div>
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full">Confirm booking</Button>
          <p className="text-xs text-muted-foreground text-center">No payment due today. You'll receive a quote on arrival.</p>
        </aside>
      </form>
    </div>
  );
};

export default Book;
