"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, MapPin, Mail, Phone, ExternalLink, Send } from "lucide-react";
import Image from "next/image";

const FOOTER_LINKS = {
  soluciones: {
    title: "Soluciones 🛡️",
    links: [
      { label: "Consultoría Estratégica", href: "#servicios" },
      { label: "Instalación CCTV/Alarmas", href: "#servicios" },
      { label: "Auditoría Normativa", href: "#servicios" },
      { label: "Desarrollo Software SecTech", href: "#servicios" },
    ],
  },
  compania: {
    title: "Compañía 👥",
    links: [
      { label: "Nosotros", href: "#nosotros" },
      { label: "Metodología", href: "#" },
      { label: "Blog/Noticias", href: "#" },
    ],
  },
  soporte: {
    title: "Soporte 📞",
    links: [
      { label: "Contacto", href: "#contacto" },
      { label: "Preguntas Frecuentes", href: "#" },
      { label: "Políticas de Privacidad", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#25275c]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#46a3b9]/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Visión 360°:{" "}
            <span className="text-[#46a3b9]">Estrategia, Tecnología y Control Absoluto</span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            {Object.entries(FOOTER_LINKS).map(([key, section]) => (
              <div key={key}>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">{section.title}</h4>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-sm text-[#a48da3] transition-colors hover:text-[#46a3b9]">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#46a3b9]/60" />
                <div className="text-sm text-[#a48da3]">
                  <p className="text-white">Medellín, Colombia</p>
                  <p>Medellín - Antioquia</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#46a3b9]/60" />
                <a href="mailto:contacto@360seguridad.co" className="text-sm text-[#a48da3] transition-colors hover:text-[#46a3b9]">Serviciosseguridadfisica@gmail.com</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#46a3b9]/60" />
                <a href="tel:+573001234567" className="text-sm text-[#a48da3] transition-colors hover:text-[#46a3b9]">+57 322 6257902</a>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/5 bg-[#1a1d42]/40 p-5 backdrop-blur-sm">
              <h4 className="text-sm font-semibold text-white">Suscríbase a Insights de Seguridad</h4>
              <p className="mt-1 text-xs text-[#455e7c]">Reciba análisis de riesgos y tendencias tech exclusivas.</p>

              {subscribed ? (
                <motion.p initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-sm font-medium text-[#4cc396]">
                  ¡Gracias por suscribirse!
                </motion.p>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Correo Electrónico"
                    required
                    className="flex-1 rounded-lg border border-[#455e7c]/50 bg-[#25275c]/60 px-3 py-2 text-sm text-white placeholder:text-[#455e7c] outline-none transition-all focus:border-[#46a3b9]/50 focus:ring-1 focus:ring-[#46a3b9]/20"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#46a3b9] px-4 py-2 text-sm font-semibold text-[#1a1d42] transition-all hover:bg-[#46a3b9]/90 hover:shadow-[0_0_15px_rgba(70,163,185,0.3)]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Suscribirse
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8 overflow-hidden rounded-lg">
              <Image src="/images/logo-360.png" alt="360 Seguridad" fill className="object-cover" />
            </div>
            <span className="text-xs text-[#455e7c]">
              © 2026 360 Asesoría y Consultoría en Seguridad. Todos los derechos reservados.
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#455e7c]">
            <a href="#" className="transition-colors hover:text-[#a48da3]">Términos de Uso</a>
            <span>|</span>
            <a href="#" className="transition-colors hover:text-[#a48da3]">Política de Datos</a>
            <a href="#" className="ml-2 text-[#46a3b9]/60 transition-colors hover:text-[#46a3b9]" aria-label="LinkedIn">
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}