"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, FileSearch, ClipboardCheck } from "lucide-react";
import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const pillars = [
  {
    icon: FileSearch,
    text: "Diagnosticamos vulnerabilidades para mapear y priorizar amenazas críticas.",
  },
  {
    icon: ShieldCheck,
    text: "Diseñamos protocolos y planes de contingencia que mitigan impactos de alto nivel.",
  },
  {
    icon: ClipboardCheck,
    text: "Auditamos gestión de riesgos para garantizar resiliencia ante escenarios adversos.",
  },
];

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:60px_60px] opacity-30" />
      
      {/* Glow Orbs - ahora en cyan del logo */}
      <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#46a3b9]/[0.04] blur-[120px]" />
      <div className="absolute right-0 top-0 h-[400px] w-[400px] bg-[#46a3b9]/[0.03] blur-[100px]" />
      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] bg-[#4cc396]/[0.03] blur-[100px]" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#25275c]" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="mb-8 flex justify-center">
          <Badge>Consultores Estratégicos en Seguridad</Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Visión 360°: La{" "}
          <span className="text-[#46a3b9]">Inteligencia Estratégica</span> que
          Neutraliza Amenazas Críticas
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#a48da3] sm:text-xl"
        >
          Evaluamos riesgos, auditamos exposiciones y diseñamos estrategias
          preventivas para blindar su operación en ámbitos físicos, electrónicos
          y legales —como consultores puros, no proveedores operativos.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button size="lg" onClick={scrollToContact}>
            Iniciar Evaluación de Riesgos Críticos
            <ArrowRight className="h-5 w-5" />
          </Button>
        </motion.div>

        {/* Three Pillars */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid gap-6 sm:grid-cols-3"
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.15, duration: 0.6 }}
                className="flex flex-col items-center rounded-xl border border-white/5 bg-[#1a1d42]/40 p-6 backdrop-blur-sm transition-colors hover:border-[#46a3b9]/10 hover:bg-[#1a1d42]/60"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#46a3b9]/10 text-[#46a3b9] ring-1 ring-[#46a3b9]/20">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="text-sm leading-relaxed text-[#a48da3]">
                  {pillar.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-[#455e7c] p-1"
        >
          <motion.div className="h-2 w-1 rounded-full bg-[#46a3b9]" />
        </motion.div>
      </motion.div>
    </section>
  );
}