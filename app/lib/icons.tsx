import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  ChartNoAxesCombined,
  Home,
  LayoutDashboard,
  Mail,
  MenuSquare,
  ReceiptText,
  TableProperties,
  UsersRound,
  Waypoints,
  Workflow,
} from "lucide-react";
import clsx from "clsx";

const iconMap = {
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  dashboard: LayoutDashboard,
  home: Home,
  insight: ChartNoAxesCombined,
  integration: Waypoints,
  inventory: Boxes,
  layoutDashboard: LayoutDashboard,
  mail: Mail,
  menu: MenuSquare,
  order: ReceiptText,
  table: TableProperties,
  users: UsersRound,
  workflow: Workflow,
} satisfies Record<string, LucideIcon>;

export type AppIconName = keyof typeof iconMap;

type AppIconProps = {
  name: AppIconName;
  className?: string;
  strokeWidth?: number;
};

export function AppIcon({ name, className, strokeWidth = 1.85 }: AppIconProps) {
  const Icon = iconMap[name];

  return <Icon aria-hidden="true" className={clsx("shrink-0", className)} strokeWidth={strokeWidth} />;
}
