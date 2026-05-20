import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";
import heroImage from "@/assets/hero-plumber.jpg";
import { DropletHover } from "@/components/effects/DropletHover";
import { FaucetReveal } from "@/components/effects/FaucetReveal";
import { HydroShine } from "@/components/effects/HydroShine";
import { SplashTestimonials } from "@/components/effects/SplashTestimonials";
import { PipeMaze } from "@/components/effects/PipeMaze";

const Index = () => {
  const { content } = useContent();
  const h = content.home;
  // Hero image: import default; allow override by URL
  const heroSrc = h.heroImage && !h.heroImage.startsWith("/src/") ? h.heroImage : heroImage;

  return (
    <>
      {/* HERO */}
      <section className="relative gradient-hero overflow-hidden">
        <div className="container mx-auto px-6 lg:px-10 pt-12 pb-20 lg:pt-20 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-xs font-semibold text-foreground shadow-soft">
              <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
              {h.badge}
            </span>
            <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
              {h.titleA} <span className="text-orange">{h.titleHighlight}</span><br />{h.titleB}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-md leading-relaxed">{h.subtitle}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <HydroShine>
                <Button asChild variant="hero" size="lg">
                  <Link to={h.primaryCta.href}>{h.primaryCta.label} <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </HydroShine>
              <Button asChild variant="outline" size="lg">
                <Link to={h.secondaryCta.href}>{h.secondaryCta.label}</Link>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-orange text-orange" />
                ))}
              </div>
              <span>{h.socialProof}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lift">
              <img src={heroSrc} alt="Professional plumber working on copper pipes" width={1536} height={1152} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-lift max-w-[220px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-orange grid place-items-center">
                  <Icon name="ShieldCheck" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{h.badgeWarranty.subtitle}</div>
                  <div className="font-semibold text-sm">{h.badgeWarranty.title}</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-5 shadow-lift hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary grid place-items-center">
                  <Icon name="Clock" className="w-5 h-5 text-orange" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{h.badgeArrival.subtitle}</div>
                  <div className="font-semibold text-sm">{h.badgeArrival.title}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick links pills */}
        <div className="container mx-auto px-6 lg:px-10 pb-16 relative z-10">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {h.quickLinks.map((q) => (
              <Button key={q.label} asChild variant="pill" size="lg">
                <Link to={q.to}>{q.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {h.stats.map((s) => (
            <FaucetReveal key={s.l}>
              <div className="text-center p-6 rounded-3xl bg-secondary">
                <div className="text-4xl md:text-5xl font-extrabold text-foreground">{s.v}</div>
                <div className="text-sm text-muted-foreground mt-2">{s.l}</div>
              </div>
            </FaucetReveal>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="container mx-auto px-6 lg:px-10 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-orange text-sm font-semibold uppercase tracking-wider">{h.servicesEyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-2 max-w-xl leading-tight whitespace-pre-line">
              {h.servicesTitle}
            </h2>
          </div>
          <Button asChild variant="navy">
            <Link to="/services">All services <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.services.slice(0, 6).map((s) => (
            <DropletHover key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group block p-8 rounded-3xl bg-white border border-border transition-smooth hover:-translate-y-2 hover:shadow-lift hover:border-orange h-full"
              >
                <div className="w-14 h-14 rounded-2xl bg-orange-soft grid place-items-center mb-5 group-hover:gradient-orange transition-smooth">
                  <Icon name={s.icon} className="w-7 h-7 text-orange group-hover:text-white transition-smooth" />
                </div>
                <h3 className="text-xl font-bold mb-2">{s.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{s.short}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">From <strong className="text-foreground">${s.basePrice}</strong></span>
                  <span className="text-orange font-semibold inline-flex items-center gap-1">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </DropletHover>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-secondary relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"><PipeMaze /></div>
        <div className="container mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <span className="text-orange text-sm font-semibold uppercase tracking-wider">{h.whyEyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-extrabold mt-2 leading-tight">{h.whyTitle}</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">{h.whyBody}</p>
            <ul className="mt-8 space-y-4">
              {h.whyPoints.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-orange mt-0.5 shrink-0" />
                  <span className="text-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {h.whyCards.map((c) => (
              <div key={c.t} className="bg-white p-6 rounded-3xl shadow-soft">
                <Icon name={c.icon} className="w-7 h-7 text-orange mb-3" />
                <div className="font-bold">{c.t}</div>
                <div className="text-xs text-muted-foreground mt-1">{c.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-6 lg:px-10 py-24">
        <div className="text-center mb-12">
          <span className="text-orange text-sm font-semibold uppercase tracking-wider">{h.testimonialsEyebrow}</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2 leading-tight">{h.testimonialsTitle}</h2>
        </div>
        <SplashTestimonials />
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 lg:px-10 py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-16 text-center">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full gradient-orange opacity-20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-orange opacity-10 blur-3xl" />
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight max-w-2xl mx-auto">{h.ctaTitle}</h2>
            <p className="mt-4 text-white/70 max-w-xl mx-auto">{h.ctaBody}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <HydroShine>
                <Button asChild variant="hero" size="lg">
                  <Link to={h.primaryCta.href}>{h.primaryCta.label} <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </HydroShine>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-transparent border-white/30 text-white hover:bg-white hover:text-foreground"
              >
                <Link to="/services">View pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
