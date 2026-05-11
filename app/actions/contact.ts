"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactFormData {
  nombreCompleto: string;
  empresa: string;
  correoCorporativo: string;
  interesPrincipal: string;
}

const INTERES_LABELS: Record<string, string> = {
  "consultoria-diagnostico": "Consultoría y Diagnóstico de Riesgos",
  "instalacion-hardware": "Instalación de Hardware (CCTV, Alarmas, Control de Acceso)",
  "desarrollo-software": "Desarrollo de Software y Ecosistemas Web",
};

export async function sendContactEmail(data: ContactFormData) {
  try {
    const { nombreCompleto, empresa, correoCorporativo, interesPrincipal } = data;

    // Validación básica
    if (!nombreCompleto || !empresa || !correoCorporativo || !interesPrincipal) {
      return { success: false, error: "Todos los campos son requeridos" };
    }

    const interesLabel = INTERES_LABELS[interesPrincipal] || interesPrincipal;

    const { data: emailData, error } = await resend.emails.send({
      from: `360 Seguridad <${process.env.FROM_EMAIL}>`,
      to: [process.env.TO_EMAIL!],
      replyTo: correoCorporativo,
      subject: `🛡️ Nuevo Lead: ${nombreCompleto} - ${empresa}`,
      html: `
        <div style="font-family: 'Segoe UI', system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #1a1d42; color: #ffffff; border-radius: 12px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #46a3b9; font-size: 24px; margin: 0;">Nuevo Contacto Estratégico</h1>
            <p style="color: #a48da3; margin: 8px 0 0;">360 Asesoría y Consultoría en Seguridad</p>
          </div>
          
          <div style="background: #25275c; padding: 20px; border-radius: 8px; border: 1px solid #46a3b9/20;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #455e7c; color: #a48da3; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Nombre</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #455e7c; color: #ffffff; font-weight: 600;">${nombreCompleto}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #455e7c; color: #a48da3; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Empresa</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #455e7c; color: #ffffff; font-weight: 600;">${empresa}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #455e7c; color: #a48da3; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Correo</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #455e7c; color: #ffffff; font-weight: 600;">
                  <a href="mailto:${correoCorporativo}" style="color: #46a3b9; text-decoration: none;">${correoCorporativo}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #a48da3; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Interés Principal</td>
                <td style="padding: 12px 0; color: #ffffff; font-weight: 600;">
                  <span style="background: #46a3b9/20; color: #46a3b9; padding: 4px 12px; border-radius: 4px; font-size: 12px;">${interesLabel}</span>
                </td>
              </tr>
            </table>
          </div>
          
          <div style="margin-top: 24px; text-align: center; color: #455e7c; font-size: 12px;">
            <p>Este lead fue generado automáticamente desde la Landing Page 360°</p>
            <p style="margin-top: 4px;">${new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" })}</p>
          </div>
        </div>
      `,
      text: `Nuevo Contacto Estratégico - 360 Seguridad\n\nNombre: ${nombreCompleto}\nEmpresa: ${empresa}\nCorreo: ${correoCorporativo}\nInterés: ${interesLabel}\n\nFecha: ${new Date().toLocaleString("es-CO")}`,
    });

    if (error) {
      console.error("Error Resend:", error);
      return { success: false, error: "Error al enviar el email" };
    }

    return { success: true, messageId: emailData?.id };
  } catch (error) {
    console.error("Error en Server Action:", error);
    return { success: false, error: "Error interno del servidor" };
  }
}