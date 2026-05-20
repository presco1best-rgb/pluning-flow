import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";
import { FaucetReveal } from "@/components/effects/FaucetReveal";

const About = () => {
  const { content } = useContent();
  const a = content.about;
  return (
    <div className="container mx-auto px-6 lg:px-10 py-16">
      <FaucetReveal>
        <div className="max-w-3xl">
          <span className="text-orange text-sm font-semibold uppercase tracking-wider">{a.eyebrow}</span>
          <h1 className="text-5xl md:text-6xl font-extrabold mt-2 leading-tight">{a.title}</h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{a.body}</p>
        </div>
      </FaucetReveal>

      <div className="mt-14 grid md:grid-cols-3 gap-6">
        {a.pillars.map((p, i) => (
          <FaucetReveal key={p.t} delay={i * 0.1}>
            <div className="p-8 rounded-3xl bg-white border border-border h-full">
              <div className="w-12 h-12 rounded-2xl gradient-orange grid place-items-center mb-5">
                <Icon name={p.icon} className="w-6 h-6 text-white" />
              </div>
              <div className="font-bold text-lg">{p.t}</div>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.d}</p>
            </div>
          </FaucetReveal>
        ))}
      </div>

      <div className="mt-16">
        <Button asChild variant="hero" size="lg">
          <Link to={a.ctaHref}>{a.ctaLabel}</Link>
        </Button>
      </div>
    </div>
  );
};

export default About;
