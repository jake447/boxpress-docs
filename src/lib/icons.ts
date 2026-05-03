import {
  Rocket,
  ShoppingCart,
  Boxes,
  ShieldCheck,
  Megaphone,
  Plug,
  Code2,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  rocket: Rocket,
  cart: ShoppingCart,
  shopping: ShoppingCart,
  boxes: Boxes,
  shield: ShieldCheck,
  megaphone: Megaphone,
  plug: Plug,
  code: Code2,
  life: LifeBuoy,
  troubleshooting: LifeBuoy,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Rocket;
}
