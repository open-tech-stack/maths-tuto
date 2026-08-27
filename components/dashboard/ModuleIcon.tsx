/* eslint-disable react-hooks/static-components */
// components/dashboard/ModuleIcon.tsx
import { getModuleIcon } from "@/lib/moduleIcons";
import type { LucideProps } from "lucide-react";

interface ModuleIconProps extends Omit<LucideProps, "ref"> {
  icon: string; // la valeur svgIcon existante, ex: "/icons/sprite.svg#icon-vectors"
}

export default function ModuleIcon({ icon, ...props }: ModuleIconProps) {
  const Icon = getModuleIcon(icon);
  return <Icon {...props} />;
}
