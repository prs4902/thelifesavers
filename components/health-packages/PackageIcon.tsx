import {
  Activity,
  Droplets,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
} from "lucide-react";
import type { PackageIconKey } from "@/data/healthPackages";

const ICON_MAP = {
  activity: Activity,
  sparkles: Sparkles,
  shield: ShieldCheck,
  heart: Heart,
  userCheck: UserCheck,
  droplets: Droplets,
  sun: Sun,
  heartHandshake: HeartHandshake,
} as const;

export function PackageIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: PackageIconKey;
  className?: string;
}) {
  const Icon = ICON_MAP[iconKey] ?? Activity;
  return <Icon className={className} aria-hidden="true" />;
}

