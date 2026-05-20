import { forwardRef, type SVGProps } from "react";
import {
  Droplet, Wrench, Flame, ShowerHead, Cog, ShieldCheck,
  Award, Users, Sparkles, Star, Clock, ThumbsUp,
  Phone, Mail, MapPin,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "./defaultContent";

export const iconMap: Record<IconName, LucideIcon> = {
  Droplet, Wrench, Flame, ShowerHead, Cog, ShieldCheck,
  Award, Users, Sparkles, Star, Clock, ThumbsUp,
  Phone, Mail, MapPin,
};

export const iconNames: IconName[] = Object.keys(iconMap) as IconName[];

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

// forwardRef so parents (Radix Tooltip, framer-motion, etc.) can attach refs.
export const Icon = forwardRef<SVGSVGElement, IconProps>(({ name, ...rest }, ref) => {
  const Cmp = iconMap[name] ?? Droplet;
  return <Cmp ref={ref} {...rest} />;
});
Icon.displayName = "Icon";
