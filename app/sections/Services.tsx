"use client";

import { motion } from "framer-motion";
import Badge from "@/components/atoms/Badge";
import ServiceCard from "@/components/molecules/ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-[#25275c] py-24 sm:py-32"
    >
      {/* Background sutil cohesivo con el resto */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-20" />
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#46a3b9]/[0.04] blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#4cc396]/[0.03] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge>Servicios Especializados</Badge>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            De la Estrategia a la Ejecución:{" "}
            <span className="text-[#46a3b9]">Servicios 360°</span> que Blindan
            su Operación
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#a48da3]">
            Integramos consultoría estratégica con instalaciones técnicas,
            software a medida y transformación digital para entregar seguridad
            integral, sin silos ni medias soluciones.
          </p>
        </motion.div>

        {/* Grid de 6 cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              benefit={service.benefit}
              icon={service.icon}
              features={service.features}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}