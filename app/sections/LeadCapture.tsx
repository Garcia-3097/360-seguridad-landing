"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Mail,
  User,
  Building,
  Briefcase,
  Phone,
  MapPin,
} from "lucide-react";
import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";
import FormField from "@/components/molecules/FormField";
import { sendContactEmail } from "@/app/actions/contact";

const formSchema = z.object({
  nombreCompleto: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  empresa: z.string().min(2, "El nombre de la empresa es requerido"),
  correoCorporativo: z.string().email("Ingresa un correo corporativo válido"),
  interesPrincipal: z.enum(
    ["consultoria-diagnostico", "instalacion-hardware", "desarrollo-software"],
    { required_error: "Seleccione una opción" }
  ),
});

type FormData = z.infer<typeof formSchema>;

const INTERES_OPTIONS = [
  { value: "consultoria-diagnostico", label: "Consultoría y Diagnóstico de Riesgos" },
  { value: "instalacion-hardware", label: "Instalación de Hardware (CCTV, Alarmas, Control de Acceso)" },
  { value: "desarrollo-software", label: "Desarrollo de Software y Ecosistemas Web" },
];

const inputBaseClasses =
  "w-full rounded-lg border border-[#455e7c]/50 bg-[#1a1d42]/60 px-4 py-3 text-sm text-white placeholder:text-[#455e7c] outline-none transition-all duration-300 focus:border-[#46a3b9]/50 focus:ring-1 focus:ring-[#46a3b9]/20";

export default function LeadCapture() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus("submitting");
    setErrorMessage("");

    try {
      const result = await sendContactEmail(data);

      if (result.success) {
        setStatus("success");
        setShowSuccess(true);
        reset();
      } else {
        setErrorMessage(result.error || "Error al enviar");
        setStatus("error");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage("Error de conexión");
      setStatus("error");
    }
  };

  const handleReset = useCallback(() => {
    setStatus("idle");
    setErrorMessage("");
    setShowSuccess(false);
    reset();
  }, [reset]);

  return (
    <section id="contacto" className="relative overflow-hidden bg-[#25275c] py-24 sm:py-32">
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-20" />
      <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/4 rounded-full bg-[#46a3b9]/[0.02] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Columna Izquierda */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <Badge>Contacto</Badge>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Inicie Hoy su{" "}
              <span className="text-[#46a3b9]">Blindaje 360°</span>: Diagnóstico,
              Hardware y Software en Acción
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#a48da3]">
              Elimine riesgos con expertos que integran consultoría estratégica,
              instalaciones técnicas de CCTV/alarmas y soluciones digitales a
              medida. Su consulta inicia un plan personalizado —sin compromisos.
            </p>

            <div className="mt-10 space-y-5">
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
                Contáctenos Directo
              </h3>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#46a3b9]/10 text-[#46a3b9] ring-1 ring-[#46a3b9]/20">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">WhatsApp Ejecutivo</h4>
                  <p className="text-sm text-[#a48da3]">+57 322 6257902 — Respuesta inmediata para urgencias.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#46a3b9]/10 text-[#46a3b9] ring-1 ring-[#46a3b9]/20">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Correo Estratégico</h4>
                  <p className="text-sm text-[#a48da3]">Serviciosseguridadfisica@gmail.com — Para consultas detalladas.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#46a3b9]/10 text-[#46a3b9] ring-1 ring-[#46a3b9]/20">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Ubicación Medellín</h4>
                  <p className="text-sm text-[#a48da3]">Medellín - Antioquia — Visitas programadas con diagnóstico previo.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna Derecha: Formulario */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative rounded-2xl border border-white/5 bg-[#1a1d42]/40 p-6 backdrop-blur-xl sm:p-8 lg:p-10">
              <div className="absolute -inset-px rounded-2xl bg-[#46a3b9]/[0.03]" />

              <div className="relative mb-6">
                <h3 className="text-lg font-semibold text-white">
                  Formulario de Contacto Estratégico
                </h3>
              </div>

              <div className="relative">
                {showSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#4cc396]/10 text-[#4cc396] ring-1 ring-[#4cc396]/30">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">¡Solicitud recibida!</h3>
                    <p className="mt-2 text-sm text-[#a48da3]">
                      Nuestro equipo estratégico se pondrá en contacto en menos de 24 horas.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#46a3b9]/30 px-6 py-2.5 text-sm font-medium text-[#46a3b9] transition-all hover:bg-[#46a3b9]/10 hover:border-[#46a3b9]/60 active:scale-95"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="relative space-y-5">
                    <FormField label="Nombre Completo" htmlFor="nombreCompleto" error={errors.nombreCompleto?.message}>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#455e7c]" />
                        <input id="nombreCompleto" type="text" placeholder="Ej: Juan Pérez, Director de Operaciones" className={cn(inputBaseClasses, "pl-10")} {...register("nombreCompleto")} />
                      </div>
                    </FormField>

                    <FormField label="Empresa" htmlFor="empresa" error={errors.empresa?.message}>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#455e7c]" />
                        <input id="empresa" type="text" placeholder="Ej: Manufacturas ABC S.A.S." className={cn(inputBaseClasses, "pl-10")} {...register("empresa")} />
                      </div>
                    </FormField>

                    <FormField label="Correo Corporativo" htmlFor="correoCorporativo" error={errors.correoCorporativo?.message}>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#455e7c]" />
                        <input id="correoCorporativo" type="email" placeholder="Ej: juan.perez@manufacturasabc.com" className={cn(inputBaseClasses, "pl-10")} {...register("correoCorporativo")} />
                      </div>
                    </FormField>

                    <FormField label="Interés Principal" htmlFor="interesPrincipal" error={errors.interesPrincipal?.message}>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#455e7c]" />
                        <select id="interesPrincipal" className={cn(inputBaseClasses, "pl-10 appearance-none cursor-pointer")} {...register("interesPrincipal")}>
                          <option value="" className="bg-[#1a1d42] text-[#455e7c]">Seleccione una opción</option>
                          {INTERES_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value} className="bg-[#1a1d42]">{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </FormField>

                    <div className="pt-2">
                      <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
                        {status === "submitting" ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#1a1d42] border-t-transparent" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            Solicitar Diagnóstico 360°
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#455e7c]">
                      <span>Opciones alternativas:</span>
                      <button type="button" className="text-[#46a3b9]/70 underline underline-offset-2 transition-colors hover:text-[#46a3b9]">Hablar con Consultor Técnico</button>
                      <span>|</span>
                      <button type="button" className="text-[#46a3b9]/70 underline underline-offset-2 transition-colors hover:text-[#46a3b9]">Iniciar Optimización Digital</button>
                    </div>

                    {status === "error" && (
                      <div className="flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400 ring-1 ring-red-500/20">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMessage || "Ocurrió un error. Por favor intenta de nuevo."}</span>
                      </div>
                    )}

                    <p className="text-center text-xs text-[#455e7c]">
                      Sus datos están protegidos bajo estricta confidencialidad. Respuesta experta en &lt;24 horas.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function cn(...inputs: (string | undefined | false)[]) {
  return inputs.filter(Boolean).join(" ");
}