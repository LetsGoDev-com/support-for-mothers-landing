"use client";

import { BatteryLow, HeartCrack, MessageCircleOff, Timer } from "lucide-react";
import { Agitacion } from "@/components/landing/Agitacion";
import { AppPorDentro } from "@/components/landing/AppPorDentro";
import { CtaFinal } from "@/components/landing/CtaFinal";
import { Faq } from "@/components/landing/Faq";
import { FooterLegal } from "@/components/landing/FooterLegal";
import { Garantia } from "@/components/landing/Garantia";
import { Hero } from "@/components/landing/Hero";
import { Oferta } from "@/components/landing/Oferta";
import { PhoneMock } from "@/components/landing/PhoneMock";
import { Problema } from "@/components/landing/Problema";
import {
  BibliotecaScreenMock,
  DiarioScreenMock,
  HomeScreenMock,
  RecorridoScreenMock,
} from "@/components/landing/ScreenMocks";
import { Solucion } from "@/components/landing/Solucion";
import { StickyCtaMobile } from "@/components/landing/ui";

const CTA_HREF = "#oferta";
const CTA_LABEL = "Quiero mi ratito de hoy";

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--text-primary)] [font-family:var(--font-body)]">
      <Hero
        appName="Siendo Mamá"
        logo={
          <span className="flex size-6 items-center justify-center rounded-[8px] bg-[var(--accent)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-heart.svg" alt="" width={14} height={13} />
          </span>
        }
        h1Marked="Recuperá tu calma [acento]un ratito[/acento] a la vez"
        subtitleMarked="El Ratito de Hoy: 3 minutos ya revisados, no un sermón."
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
        socialProof={<span>Garantía de 7 días · sin preguntas</span>}
        visual={<PhoneMock />}
      />

      <Problema
        titulo="¿Te suena?"
        preguntas={[
          { icon: Timer, textoMarked: "¿No querés gritar, pero [b]a veces no das más[/b]?" },
          { icon: HeartCrack, textoMarked: "¿Después te sentís [b]una mala madre[/b]?" },
          { icon: BatteryLow, textoMarked: "¿Llegás a la noche [b]agotada y sin margen[/b]?" },
          { icon: MessageCircleOff, textoMarked: "¿No sabés qué decir [b]en el momento[/b]?" },
        ]}
      />

      <Agitacion
        frases={[
          "Cada grito deja un nudo. Y la culpa [b]no se va sola[/b].",
          "En un año, el vínculo se siente más pelea que [acento]compañía[/acento].",
          "Otra frase motivacional no alcanza cuando [b]estás por estallar[/b].",
        ]}
        contraste={{
          labelHoy: "Hoy",
          hoy: "Paciencia corta, culpa larga, y nada a mano en el momento.",
          labelFuturo: "Si nada cambia",
          futuro: "Los mismos episodios. Con más cansancio encima.",
        }}
      />

      <Solucion
        tituloMarked="Un ratito [acento]ya escrito[/acento] para vos"
        mecanismo="el Ratito de Hoy"
        bigIdeaMarked="No te falta ser perfecta. Te falta un plan corto, [b]revisado[/b], para el momento en que se te acaba la paciencia."
        pasos={[
          { titulo: "Contanos cómo estás", detalle: "Un cuestionario corto arma tu camino." },
          { titulo: "El Ratito de Hoy", detalle: "3 a 5 minutos. Un ejercicio, no un ensayo." },
          { titulo: "Pausa si estallás", detalle: "El botón de calma está a un toque." },
        ]}
        antesDespues={{
          labelAntes: "Antes",
          antes: "Gritás, te culpás, y mañana repetís.",
          labelDespues: "Con Siendo Mamá",
          despues: "Un ratito, una frase, y un camino de 30 días.",
        }}
      />

      <AppPorDentro
        tituloMarked="Así se ve [acento]por dentro[/acento]"
        frames={[
          { label: "Tu ratito y la pausa", nombrePantalla: "Inicio", visual: <HomeScreenMock /> },
          { label: "30 días para volver a vos", nombrePantalla: "Recorrido", visual: <RecorridoScreenMock /> },
          { label: "Lo que sentiste, sin juicio", nombrePantalla: "Diario", visual: <DiarioScreenMock /> },
          { label: "Guías para el momento", nombrePantalla: "Biblioteca", visual: <BibliotecaScreenMock /> },
        ]}
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
      />

      <Oferta
        tituloMarked="Tu camino, [acento]un mes[/acento] a la vez"
        stack={{
          lineas: [
            { resultado: "Siendo Mamá 12 meses + el Ratito de Hoy", valor: "$118" },
            { resultado: "Pausa de calma y biblioteca de situaciones", valor: "$40" },
            { resultado: "Diario y recorrido de 30 días", valor: "$29" },
          ],
          totalTachado: "$187",
          nota: "Hoy: $9.90/mes · se cobra $99/año",
        }}
        anual={{
          nombre: "Anual",
          badge: "MÁS SIMPLE",
          precioMes: "$8.25",
          totalAnual: "Se cobra $99/año",
          ahorro: "2 meses de diferencia",
          descomposicionDia: "menos de $0.28 al día",
          ctaLabel: CTA_LABEL,
          ctaHref: CTA_HREF,
          features: [
            "El Ratito de Hoy, todos los días",
            "Pausa de calma cuando estés por estallar",
            "Camino de 30 días ya armado",
            "Diario y biblioteca de situaciones",
          ],
        }}
        mensual={{
          nombre: "Mensual",
          precioMes: "$9.90",
          ctaLabel: CTA_LABEL,
          ctaHref: CTA_HREF,
          features: [
            "El Ratito de Hoy, todos los días",
            "Pausa de calma cuando estés por estallar",
            "Camino de 30 días ya armado",
            "Cancelás cuando quieras",
          ],
        }}
      />

      <Garantia
        nombre="la Garantía del Primer Ratito"
        condicionMarked="Si en 7 días no sentís un ratito más habitable, escribís y te devolvemos todo. [b]Sin pelea[/b]."
        pisoLegal="Cuando el cobro esté activo, se suma la garantía de la pasarela (Hotmart, 7 días)"
      />

      <Faq
        items={[
          {
            pregunta: "¿Tengo que tener una hora libre?",
            respuestaMarked: "No. El Ratito de Hoy dura [b]3 a 5 minutos[/b]. Si no da, está la pausa.",
          },
          {
            pregunta: "¿Es terapia o me va a diagnosticar una IA?",
            respuestaMarked:
              "No. Es contenido [b]ya revisado[/b]. La app no inventa consejos ni hace diagnóstico.",
          },
          {
            pregunta: "Ya abandoné otras apps. ¿Por qué esta no?",
            respuestaMarked: "Porque el camino está escrito. [b]No depende de que improvises[/b] un día malo.",
          },
          {
            pregunta: "¿Y si ya grité hoy?",
            respuestaMarked: "También hay reparación. No te pide ser perfecta. Te pide [b]un ratito[/b].",
          },
          {
            pregunta: "¿Cómo se paga?",
            respuestaMarked:
              "Va a ser suscripción mensual por la pasarela de pago. [b]El link de cobro se carga cuando esté listo[/b].",
          },
        ]}
      />

      <CtaFinal
        h2Marked="Mañana, [acento]un ratito[/acento] tuyo"
        futurePacingMarked="Te sentás, abrís Siendo Mamá, y en tres minutos ya hiciste algo por vos — sin un sermón."
        ctaLabel={CTA_LABEL}
        ctaHref={CTA_HREF}
        recap="Garantía del Primer Ratito · 7 días"
        psMarked="PS: Siendo Mamá te da el Ratito de Hoy, un camino de 30 días y una pausa cuando estás por estallar. Contenido revisado. Sin diagnóstico."
      />

      <FooterLegal
        appName="Siendo Mamá"
        logo={
          <span className="flex size-5 items-center justify-center rounded-[6px] bg-[var(--text-tertiary)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-heart.svg" alt="" width={12} height={11} />
          </span>
        }
        soporteEmail="soporte@siendomama.app"
        anio={2026}
        enlaces={[
          { label: "Privacidad", href: "/privacidad" },
          { label: "Términos", href: "/terminos" },
          { label: "Reembolsos", href: "/reembolsos" },
        ]}
      />

      <StickyCtaMobile labelComercial={CTA_LABEL} href={CTA_HREF} />
    </div>
  );
}
