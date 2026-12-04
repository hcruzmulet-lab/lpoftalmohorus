import { Award, Globe, GraduationCap, Heart, type LucideIcon } from "lucide-react";
import type { Credential } from "@/lib/content";

export const credentialIcons: Record<Credential["icon"], LucideIcon> = {
  graduation: GraduationCap,
  award: Award,
  globe: Globe,
  heart: Heart,
};
