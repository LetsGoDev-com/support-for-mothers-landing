import type { Metadata } from "next";
import "../legal.css";

export const metadata: Metadata = {
  title: "Términos — Siendo Mamá",
};

export default function TerminosPage() {
  return (
    <main className="legal">
      <div className="legal-inner">
        <p>
          <a href="/">← Volver a Siendo Mamá</a>
        </p>
        <h1>Términos</h1>
        <p>Última actualización: 8 de diciembre de 2026. Borrador hasta que un abogado lo revise.</p>
        <h2>Qué es Siendo Mamá</h2>
        <p>
          Una app de acompañamiento para madres: pausas cortas, un camino de 30 días y contenido ya
          revisado. No es terapia, no diagnostica y no reemplaza a un profesional de la salud.
        </p>
        <h2>Cuenta y pago</h2>
        <p>
          La cuenta se crea al comprar. En la app solo se entra y se recupera la contraseña. El
          cobro será por suscripción (pasarela tipo Hotmart) cuando el link esté listo.
        </p>
        <h2>Contacto</h2>
        <p>
          <a href="mailto:soporte@siendomama.app">soporte@siendomama.app</a>
        </p>
      </div>
    </main>
  );
}
