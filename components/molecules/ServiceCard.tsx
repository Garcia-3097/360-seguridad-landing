"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Cpu, FileCheck, GraduationCap, Code2, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Shield,
  Cpu,
  FileCheck,
  GraduationCap,
  Code2,
  Globe,
};

interface ServiceCardProps {
  title: string;
  description: string;
  benefit: string;
  icon: string;
  features: string[];
  index: number;
}

export default function ServiceCard({
  title,
  description,
  benefit,
  icon,
  features,
  index,
}: ServiceCardProps) {
  const Icon = ICON_MAP[icon] || Shield;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl",
        "border border-[#46a3b9]/15 bg-[#2a2d63]/60 backdrop-blur-xl",
        "p-6 transition-all duration-500",
        "hover:border-[#46a3b9]/35 hover:bg-[#2a2d63]/80 hover:shadow-[0_0_30px_rgba(70,163,185,0.1)]",
        "sm:p-8"
      )}
    >
      {/* Glow sutil */}
      <div className="absolute inset-0 rounded-2xl bg-[#46a3b9]/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Icono */}
      <div className="relative mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#46a3b9]/15 text-[#46a3b9] ring-1 ring-[#46a3b9]/25 transition-all duration-300 group-hover:bg-[#46a3b9]/25 group-hover:ring-[#46a3b9]/50">
        <Icon className="h-6 w-6" strokeWidth={1.5} />
      </div>

      {/* Título */}
      <h3 className="relative mb-3 text-lg font-semibold tracking-tight text-white sm:text-xl">
        {title}
      </h3>

      {/* Descripción */}
      <p className="relative mb-4 text-sm leading-relaxed text-[#eed0ce]/80">
        {description}
      </p>

      {/* Beneficio Clave */}
      <div className="relative mb-5 rounded-lg border border-[#46a3b9]/15 bg-[#46a3b9]/[0.06] p-3">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#46a3b9]/80">
          Beneficio Clave
        </span>
        <p className="mt-1 text-sm font-medium leading-snug text-[#46a3b9]">
          {benefit}
        </p>
      </div>

      {/* Features */}
      <ul className="relative mb-6 flex flex-col gap-2.5">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[#a48da3]">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#46a3b9]" />
            <span className="leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="relative mt-auto pt-2">
        <button className="inline-flex items-center gap-2 text-sm font-semibold text-[#46a3b9] transition-all duration-300 group-hover:gap-3">
          Explorar pilar
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </motion.article>
  );
}