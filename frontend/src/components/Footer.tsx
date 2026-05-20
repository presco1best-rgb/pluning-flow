import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { useContent } from "@/content/ContentContext";
import { Icon } from "@/content/icons";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M16.5 3a5.5 5.5 0 0 0 4.5 4.5v3a8.5 8.5 0 0 1-4.5-1.31V15a6 6 0 1 1-6-6c.34 0 .67.03 1 .08v3.1a3 3 0 1 0 2 2.82V3h3z" />
  </svg>
);

export const Footer = () => {
  const { content } = useContent();
  const { brand, footer, socials } = content;
  const year = new Date().getFullYear();

  const socialLinks = [
    socials.facebook && { href: socials.facebook, label: "Facebook", icon: <Facebook className="w-4 h-4" /> },
    socials.instagram && { href: socials.instagram, label: "Instagram", icon: <Instagram className="w-4 h-4" /> },
    socials.twitter && { href: socials.twitter, label: "Twitter / X", icon: <Twitter className="w-4 h-4" /> },
    socials.tiktok && { href: socials.tiktok, label: "TikTok", icon: <TikTokIcon className="w-4 h-4" /> },
  ].filter(Boolean) as { href: string; label: string; icon: JSX.Element }[];

  return (
    <footer className="bg-primary text-primary-foreground mt-32">
      <div className="container mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-extrabold text-xl mb-4">
            <span className="w-9 h-9 rounded-2xl gradient-orange grid place-items-center overflow-hidden">
              {brand.logoImage ? (
                <img src={brand.logoImage} alt={`${brand.name} logo`} className="w-full h-full object-cover" />
              ) : (
                <Icon name={brand.logoIcon} className="w-5 h-5 text-white" />
              )}
            </span>
            {brand.name}
          </Link>
          <p className="text-sm text-white/70 leading-relaxed">{footer.blurb}</p>

          {socialLinks.length > 0 && (
            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-orange grid place-items-center transition-smooth"
                >
                  {l.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        {footer.columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="hover:text-orange transition-smooth">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-orange shrink-0" />
              <a href={`tel:${footer.contact.phone.replace(/[^+\d]/g, "")}`} className="hover:text-orange transition-smooth">
                {footer.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-orange shrink-0" />
              <a href={`mailto:${footer.contact.email}`} className="hover:text-orange transition-smooth break-all">
                {footer.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-orange shrink-0" /> {footer.contact.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        {footer.copyright.replace("{year}", String(year))} · <Link to="/admin" className="hover:text-orange">Admin</Link>
      </div>
    </footer>
  );
};
