import type { ReactNode } from "react";

const cream = "#faf7f5";
const creamDark = "#eee7e3";
const plum = "#786287";
const plumSoft = "#e7deed";
const plumChip = "#eee7f1";
const ink = "#403848";
const muted = "#716a76";
const panic = "#9e4f4b";
const card = "#ffffff";
const line = "#dcd2e1";

function Eyebrow({ children, color = plum }: { children: string; color?: string }) {
  return (
    <p
      className="text-[9px] font-semibold tracking-[0.12em] uppercase"
      style={{ color, fontFamily: "var(--font-body)" }}
    >
      {children}
    </p>
  );
}

function SoftCard({
  children,
  color = card,
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <div className="rounded-[18px] px-3 py-2.5" style={{ background: color }}>
      {children}
    </div>
  );
}

function NavBar({ active }: { active: "inicio" | "recorrido" | "diario" | "biblioteca" }) {
  const items = [
    { id: "inicio", label: "Inicio" },
    { id: "recorrido", label: "Recorrido" },
    { id: "diario", label: "Diario" },
    { id: "biblioteca", label: "Biblioteca" },
  ] as const;
  return (
    <div className="mt-auto flex border-t px-1 pt-1.5 pb-1" style={{ borderColor: line, background: cream }}>
      {items.map((item) => {
        const selected = item.id === active;
        return (
          <div key={item.id} className="flex flex-1 flex-col items-center gap-0.5">
            <span
              className="h-1.5 w-5 rounded-full"
              style={{ background: selected ? plumSoft : "transparent" }}
            />
            <span
              className="text-[8px]"
              style={{ color: selected ? plum : muted, fontWeight: selected ? 600 : 400 }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ScreenShell({ children, active }: { children: ReactNode; active: "inicio" | "recorrido" | "diario" | "biblioteca" }) {
  return (
    <div className="flex h-full flex-col text-left" style={{ background: cream, color: ink, fontFamily: "var(--font-body)" }}>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden px-3 pt-4">{children}</div>
      <NavBar active={active} />
    </div>
  );
}

export function HomeScreenMock() {
  return (
    <ScreenShell active="inicio">
      <div className="flex items-center justify-between">
        <Eyebrow>Siendo Mamá</Eyebrow>
        <span className="text-[9px]" style={{ color: plum }}>
          Mi perfil
        </span>
      </div>
      <p className="text-[20px] leading-tight" style={{ fontFamily: "var(--font-display)" }}>
        Hola, mamá
      </p>
      <p className="text-[11px]" style={{ color: muted }}>
        ¿Cómo te sentís hoy?
      </p>
      <div className="flex gap-1.5">
        {["Agotada", "Sensible", "En calma"].map((label, i) => (
          <span
            key={label}
            className="flex-1 rounded-[14px] px-1 py-2 text-center text-[9px] font-medium"
            style={{ background: i === 0 ? plumSoft : plumChip, color: ink }}
          >
            {label}
          </span>
        ))}
      </div>
      <SoftCard>
        <p className="text-[8px] font-semibold tracking-[0.08em] uppercase" style={{ color: plum }}>
          Tu programa · Día 4 de 30
        </p>
        <p className="mt-1 text-[12px] font-semibold">30 días para volver a mí</p>
      </SoftCard>
      <SoftCard color={plumSoft}>
        <Eyebrow color={ink}>Mi pequeño momento · diario</Eyebrow>
        <p className="mt-1 text-[15px] leading-snug" style={{ fontFamily: "var(--font-display)" }}>
          Reconocer mis emociones
        </p>
        <p className="mt-0.5 text-[10px]" style={{ color: ink }}>
          3 min
        </p>
        <div
          className="mt-2 flex h-8 items-center justify-center rounded-[12px] text-[11px] font-semibold text-white"
          style={{ background: plum }}
        >
          Hacer mi momento
        </div>
      </SoftCard>
      <div
        className="flex h-10 items-center justify-center rounded-[16px] text-[13px] font-bold tracking-wide text-white"
        style={{ background: panic }}
      >
        SOS · Ayuda
      </div>
    </ScreenShell>
  );
}

export function RecorridoScreenMock() {
  return (
    <ScreenShell active="recorrido">
      <Eyebrow>Mi recorrido</Eyebrow>
      <p className="text-[20px] leading-tight" style={{ fontFamily: "var(--font-display)" }}>
        Tus caminos.
      </p>
      <SoftCard color={plumSoft}>
        <Eyebrow>Estoy haciendo</Eyebrow>
        <p className="text-[14px] leading-snug" style={{ fontFamily: "var(--font-display)" }}>
          30 días para volver a mí
        </p>
        <p className="text-[10px]" style={{ color: muted }}>
          Día 4 de 30
        </p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full" style={{ background: creamDark }}>
          <div className="h-full w-1/4 rounded-full" style={{ background: plum }} />
        </div>
      </SoftCard>
      {["Reconocer mis emociones", "Nombrar lo que siento", "Una pausa de 3 minutos"].map((title, i) => (
        <SoftCard key={title}>
          <p className="text-[8px] font-semibold" style={{ color: plum }}>
            Día {i + 1}
          </p>
          <p className="text-[12px] font-medium">{title}</p>
        </SoftCard>
      ))}
    </ScreenShell>
  );
}

export function DiarioScreenMock() {
  return (
    <ScreenShell active="diario">
      <Eyebrow>Mi diario emocional</Eyebrow>
      <p className="text-[18px] leading-tight" style={{ fontFamily: "var(--font-display)" }}>
        Dale espacio a lo que sentís.
      </p>
      <p className="text-[10px]" style={{ color: muted }}>
        Lo que ya escribiste queda acá, privado.
      </p>
      <SoftCard color={plumSoft}>
        <p className="text-[12px] font-semibold">Hoy, tarde</p>
        <p className="mt-1 text-[11px] leading-snug" style={{ color: muted }}>
          Grité y después me pesó. Escribo para soltarlo, no para juzgarme.
        </p>
      </SoftCard>
      <SoftCard>
        <p className="text-[12px] font-semibold">Ayer</p>
        <p className="mt-1 text-[11px] leading-snug" style={{ color: muted }}>
          Un ratito mío antes de la cena. Alcancé a respirar.
        </p>
      </SoftCard>
      <div
        className="flex h-8 items-center justify-center rounded-[12px] text-[11px] font-semibold text-white"
        style={{ background: plum }}
      >
        Agregar
      </div>
    </ScreenShell>
  );
}

export function BibliotecaScreenMock() {
  return (
    <ScreenShell active="biblioteca">
      <Eyebrow>Mi biblioteca</Eyebrow>
      <p className="text-[18px] leading-tight" style={{ fontFamily: "var(--font-display)" }}>
        Recursos para usar cuando quieras.
      </p>
      <p className="text-[10px]" style={{ color: muted }}>
        Audios, pausas y ejercicios.
      </p>
      <p className="text-[13px]" style={{ fontFamily: "var(--font-display)" }}>
        Pausas y calma
      </p>
      <SoftCard>
        <p className="text-[12px] font-medium">Respiración de 4 tiempos</p>
        <p className="text-[10px]" style={{ color: muted }}>
          3 min
        </p>
      </SoftCard>
      <p className="text-[13px]" style={{ fontFamily: "var(--font-display)" }}>
        Situaciones concretas
      </p>
      <SoftCard>
        <p className="text-[12px] font-medium">Cuando no te hacen caso</p>
        <p className="text-[10px]" style={{ color: muted }}>
          4 min
        </p>
      </SoftCard>
    </ScreenShell>
  );
}

export function PhoneBezel({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center bg-[var(--bg)] px-6 py-8">
      <div
        className="h-[460px] w-[230px] overflow-hidden rounded-[32px] border-[5px] shadow-[var(--shadow-2)]"
        style={{ borderColor: ink, background: cream }}
      >
        {children}
      </div>
    </div>
  );
}
