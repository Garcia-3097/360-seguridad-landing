"use client";

import { motion } from "framer-motion";
import { Search, Wrench, Monitor, ArrowRight } from "lucide-react";
import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";

const PILARES = [
  {
    icon: Search,
    title: "Visión Analítica",
    description:
      "Diagnosticamos vulnerabilidades, auditamos cumplimiento legal y diseñamos protocolos que prevén crisis antes de que ocurran.",
  },
  {
    icon: Wrench,
    title: "Capacidad Técnica",
    description:
      "Instalamos CCTV avanzado, alarmas y controles de acceso con integración experta, garantizando rendimiento impecable en entornos reales.",
  },
  {
    icon: Monitor,
    title: "Innovación Digital",
    description:
      "Desarrollamos dashboards, apps y ecosistemas web a medida para monitoreo en tiempo real y decisiones data-driven.",
  },
];

export default function Trust() {
  const scrollToContact = () => {
    const element = document.getElementById("contacto");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-[#25275c] py-24 sm:py-32"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-20" />
      <div className="absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#46a3b9]/[0.02] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge>Nosotros</Badge>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Inteligencia Estratégica y Ejecución Técnica:{" "}
            <span className="text-[#46a3b9]">Tu Aliado 360°</span> en Seguridad
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#a48da3]">
            En 360 Asesoría, simplificamos la seguridad corporativa compleja.
            Unimos diagnósticos profundos con instalaciones precisas y software
            inteligente, entregando protección integral que anticipa riesgos y
            escala con tu negocio. No somos teóricos ni solo operativos:
            diseñamos, instalamos y automatizamos para que tú lideres con total
            control.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 text-center"
        >
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#46a3b9]/70">
            El Efecto 360°: Nuestros Pilares Únicos
          </h3>
        </motion.div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {PILARES.map((pilar, index) => {
            const Icon = pilar.icon;
            return (
              <motion.div
                key={pilar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col items-center rounded-2xl border border-[#46a3b9]/10 bg-[#1a1d42]/40 p-8 text-center backdrop-blur-xl transition-all duration-500 hover:border-[#46a3b9]/25 hover:bg-[#1a1d42]/60 hover:shadow-[0_0_30px_rgba(70,163,185,0.06)]"
              >
                <div className="absolute inset-0 rounded-2xl bg-[#46a3b9]/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#46a3b9]/10 text-[#46a3b9] ring-1 ring-[#46a3b9]/20 transition-all duration-300 group-hover:bg-[#46a3b9]/15 group-hover:ring-[#46a3b9]/40">
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </div>

                <h4 className="relative mb-3 text-lg font-semibold text-white">
                  {pilar.title}
                </h4>
                <p className="relative text-sm leading-relaxed text-[#a48da3]">
                  {pilar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex justify-center"
        >
          <Button size="lg" onClick={scrollToContact}>
            Conoce Nuestra Metodología Probada
            <ArrowRight className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}