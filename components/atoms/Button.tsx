import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#46a3b9]/50 disabled:opacity-50 disabled:cursor-not-allowed",
        // Variants
        variant === "primary" &&
          "bg-[#46a3b9] text-[#1a1d42] hover:bg-[#46a3b9]/90 hover:shadow-[0_0_20px_rgba(70,163,185,0.3)]",
        variant === "outline" &&
          "border border-[#46a3b9]/30 text-[#46a3b9] hover:bg-[#46a3b9]/10 hover:border-[#46a3b9]/60",
        variant === "ghost" &&
          "text-[#a48da3] hover:text-white hover:bg-white/5",
        // Sizes
        size === "sm" && "px-4 py-2 text-sm",
        size === "md" && "px-6 py-2.5 text-sm",
        size === "lg" && "px-8 py-3 text-base",
        className
      )}
    >
      {children}
    </button>
  );
}