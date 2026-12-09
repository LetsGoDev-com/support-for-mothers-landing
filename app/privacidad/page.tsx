import type { Metadata } from "next";
import "../legal.css";

export const metadata: Metadata = {
  title: "Privacidad — Siendo Mamá",
};

export default function PrivacidadPage() {
  return (
    <main className="legal">
      <div className="legal-inner">
        <p>
          <a href="/">← Volver a Siendo Mamá</a>
        </p>
        <h1>Privacidad</h1>
        <p>Última actualización: 8 de diciembre de 2026. Borrador hasta que un abogado lo revise.</p>
        <h2>Qué datos usamos</h2>
        <p>
          Siendo Mamá guarda lo mínimo para tu cuenta: email, nombre, respuestas del cuestionario,
          diario y progreso del camino. El diario es privado: no se muestra a otras mamás.
        </p>
        <h2>Para qué</h2>
        <p>
          Para entrar a la app, armar tu camino de 30 días y cobrar la suscripción cuando el pago
          esté activo. No vendemos tus datos. No usamos una IA que lea tu diario para inventar
          consejos.
        </p>
        <h2>Contacto</h2>
        <p>
          Preguntas de privacidad:{" "}
          <a href="mailto:soporte@siendomama.app">soporte@siendomama.app</a> (casilla propuesta,
          todavía no está en producción).
        </p>
      </div>
    </main>
  );
}
