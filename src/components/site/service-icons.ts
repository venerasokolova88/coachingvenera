import {
  Compass,
  Cpu,
  FileText,
  HandCoins,
  HeartPulse,
  Layers,
  MessagesSquare,
  Rocket,
  TrendingUp,
  UserRoundSearch,
  type LucideIcon,
} from "lucide-react";

import type { ServiceId } from "@/lib/i18n";

export const serviceIcons: Record<ServiceId, LucideIcon> = {
  "career-start": Compass,
  "senior-next-step": TrendingUp,
  "own-business": Rocket,
  cv: FileText,
  linkedin: UserRoundSearch,
  "cv-linkedin-bundle": Layers,
  confidence: HeartPulse,
  interview: MessagesSquare,
  salary: HandCoins,
  "ai-readiness": Cpu,
};
