import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[#46a3b9]/20 bg-[#46a3b9]/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#46a3b9]",
        className
      )}
    >
      {children}
    </span>
  );
}