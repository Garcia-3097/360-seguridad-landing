import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}

export default function FormField({
  label,
  htmlFor,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-sm font-medium text-slate-300"
      >
        {label}
      </label>
      {children}
      {error && (
        <span className="text-xs font-medium text-red-400 animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
}