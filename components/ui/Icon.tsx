import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Box,
  BrainCircuit,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  DraftingCompass,
  Eye,
  Flag,
  Globe,
  Handshake,
  Headset,
  Layers,
  Mail,
  MapPin,
  MapPinned,
  Maximize2,
  Megaphone,
  Menu,
  Minus,
  Network,
  Plus,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Terminal,
  UserCog,
  UserPlus,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/site-content";

interface IconProps {
  name: IconName;
  className?: string;
  filled?: boolean;
}

const LUCIDE_ICONS: Record<IconName, LucideIcon> = {
  menu: Menu,
  close: X,
  arrow_outward: ArrowUpRight,
  arrow_forward: ArrowRight,
  arrow_back: ArrowLeft,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  public: Globe,
  language: Globe,
  deployed_code: Box,
  terminal: Terminal,
  shopping_bag: ShoppingBag,
  smartphone: Smartphone,
  hub: Network,
  neurology: BrainCircuit,
  campaign: Megaphone,
  groups: Users,
  person_add: UserPlus,
  tune: SlidersHorizontal,
  architecture: DraftingCompass,
  auto_awesome: Sparkles,
  engineering: UserCog,
  layers: Layers,
  handshake: Handshake,
  verified_user: ShieldCheck,
  support_agent: Headset,
  location_on: MapPin,
  pin_drop: MapPinned,
  mail: Mail,
  add: Plus,
  remove: Minus,
  open_in_full: Maximize2,
  flag: Flag,
  visibility: Eye,
  check_circle: CheckCircle2,
};

export function Icon({ name, className = "w-5 h-5", filled = false }: IconProps) {
  const LucideComponent = LUCIDE_ICONS[name];
  return (
    <LucideComponent
      aria-hidden="true"
      strokeWidth={1.75}
      fill={filled ? "currentColor" : "none"}
      className={`inline-block shrink-0 ${className}`}
    />
  );
}
