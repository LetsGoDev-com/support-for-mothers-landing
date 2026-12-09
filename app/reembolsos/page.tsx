import type { Metadata } from "next";
import "../legal.css";

export const metadata: Metadata = {
  title: "Reembolsos — Siendo Mamá",
};

export default function ReembolsosPage() {
  return (
    <main className="legal">
      <div className="legal-inner">
        <p>
          <a href="/">← Volver a Siendo Mamá</a>
        </p>
        <h1>Reembolsos</h1>
        <p>Última actualización: 8 de diciembre de 2026. Borrador hasta activar el cobro.</p>
        <h2>La Garantía del Primer Ratito</h2>
        <p>
          Si en 7 días no sentís un ratito más habitable, escribís a soporte y te devolvemos todo.
          Sin pelea. Cuando el cobro esté activo, se suma la garantía de la pasarela (Hotmart, 7
          días).
        </p>
        <h2>Cómo pedirla</h2>
        <p>
          Escribí a <a href="mailto:soporte@siendomama.app">soporte@siendomama.app</a> con el email
          de compra. Todavía no hay cobros en vivo: esta página adelanta la política.
        </p>
      </div>
    </main>
  );
}
