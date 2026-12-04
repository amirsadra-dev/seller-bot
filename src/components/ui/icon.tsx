import {
  BadgeCheck,
  ClipboardList,
  FileSpreadsheet,
  Fingerprint,
  Gauge,
  History,
  Layers,
  LineChart,
  Lock,
  MessagesSquare,
  ScanLine,
  ShieldCheck,
  UserCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * Icons are resolved from an explicit allow-list instead of dynamic imports so
 * that a bad database value can never break a page or bloat the bundle.
 */
const ICONS: Record<string, LucideIcon> = {
  BadgeCheck,
  ClipboardList,
  FileSpreadsheet,
  Fingerprint,
  Gauge,
  History,
  Layers,
  LineChart,
  Lock,
  MessagesSquare,
  ScanLine,
  ShieldCheck,
  UserCheck,
  Users,
  Workflow,
};

export const ICON_NAMES = Object.keys(ICONS).sort();

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Resolved = ICONS[name] ?? ShieldCheck;
  return <Resolved className={className} aria-hidden="true" />;
}
