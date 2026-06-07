"use client";

import {
  ArrowRight,
  CheckCircle2,
  FileText,
  MousePointerClick,
  PhoneCall,
  Route,
  Search,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";

import { ButtonLink } from "./button-link";

const steps = [
  {
    icon: Search,
    label: "01",
    kicker: "Suchintention",
    title: "Kunde sucht aktiv",
    text: "Ein Hausbesitzer sucht nach Solar, Wallbox oder Elektroinstallation in seiner Region.",
  },
  {
    icon: MousePointerClick,
    label: "02",
    kicker: "Sichtbarkeit",
    title: "Anzeige erscheint",
    text: "Ihr Betrieb wird genau im relevanten Moment sichtbar — dort, wo Nachfrage bereits besteht.",
  },
  {
    icon: FileText,
    label: "03",
    kicker: "Vertrauen",
    title: "Landingpage überzeugt",
    text: "Der Klick landet nicht irgendwo, sondern auf einer Seite, die Angebot, Ablauf und Anfrage klar macht.",
  },
  {
    icon: PhoneCall,
    label: "04",
    kicker: "Messbarkeit",
    title: "Anfrage wird erfasst",
    text: "Formular, Telefonklick und Kampagnendaten werden messbar, damit die Kampagne verbessert werden kann.",
  },
] as const;

const query = "Solaranlage installieren Zug";

function getStepFromProgress(progress: number) {
  if (progress < 0.28) return 0;
  if (progress < 0.54) return 1;
  if (progress < 0.78) return 2;
  return 3;
}

function useSceneTransforms(progress: MotionValue<number>) {
  return {
    searchOpacity: useTransform(progress, [0.02, 0.08, 0.24, 0.31], [0, 1, 1, 0]),
    searchY: useTransform(progress, [0.02, 0.18, 0.31], [90, 0, -180]),
    searchScale: useTransform(progress, [0.02, 0.18, 0.31], [0.9, 1, 0.62]),

    intentOpacity: useTransform(progress, [0.08, 0.18, 0.25], [0, 1, 0]),
    intentY: useTransform(progress, [0.08, 0.18, 0.25], [26, 0, -18]),

    adOpacity: useTransform(progress, [0.29, 0.36, 0.5, 0.57], [0, 1, 1, 0]),
    adY: useTransform(progress, [0.29, 0.42, 0.57], [150, 0, -130]),
    adScale: useTransform(progress, [0.29, 0.42, 0.57], [0.86, 1, 0.72]),
    adGlow: useTransform(progress, [0.35, 0.44, 0.53], [0, 1, 0]),

    ghostOpacity: useTransform(progress, [0.3, 0.39, 0.52], [0, 0.3, 0]),
    clickOpacity: useTransform(progress, [0.43, 0.49, 0.55], [0, 1, 0]),

    landingOpacity: useTransform(progress, [0.56, 0.64, 0.74, 0.81], [0, 1, 1, 0]),
    landingY: useTransform(progress, [0.56, 0.67, 0.81], [150, 0, -110]),
    landingScale: useTransform(progress, [0.56, 0.67, 0.81], [0.82, 1, 0.78]),
    landingHeaderHeight: useTransform(progress, [0.6, 0.69], [64, 180]),
    landingBlocksOpacity: useTransform(progress, [0.65, 0.73], [0, 1]),
    ctaGlow: useTransform(progress, [0.69, 0.77], [0.25, 1]),

    trackingOpacity: useTransform(progress, [0.8, 0.88, 1], [0, 1, 1]),
    formX: useTransform(progress, [0.8, 0.9], [-180, 0]),
    trackingX: useTransform(progress, [0.82, 0.93], [180, 0]),
    dataLineScale: useTransform(progress, [0.89, 0.98], [0, 1]),

    backgroundPulse: useTransform(progress, [0, 0.5, 1], [0.28, 0.48, 0.34]),
  };
}

function FloatingWord({
  children,
  className,
  opacity,
  y,
}: {
  children: React.ReactNode;
  className: string;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute hidden rounded-full border border-white/14 bg-white/[0.09] px-5 py-2 text-sm font-semibold text-white shadow-xl backdrop-blur lg:block ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SearchObject({
  typedCount,
  opacity,
  y,
  scale,
}: {
  typedCount: number;
  opacity: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute left-1/2 top-[46%] z-30 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2"
    >
      <div className="relative rounded-[2rem] bg-white px-7 py-6 text-[#06182f] shadow-[0_35px_140px_rgba(0,87,255,0.38)]">
        <div className="pointer-events-none absolute -inset-px rounded-[2rem] bg-gradient-to-r from-[#0057ff]/45 via-white/0 to-[#ffd23f]/45 opacity-70" />
        <div className="relative flex items-center gap-5">
          <Search className="h-7 w-7 shrink-0 text-[#0057ff]" />

          <div className="flex min-h-9 flex-wrap items-center text-2xl font-semibold tracking-tight md:text-3xl">
            {query.split("").map((char, index) => (
              <span
                key={`${char}-${index}`}
                className={index < typedCount ? "opacity-100" : "opacity-0"}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}

            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="ml-1 h-8 w-0.5 bg-[#0057ff]"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function GhostResults({ opacity }: { opacity: MotionValue<number> }) {
  return (
    <motion.div
      style={{ opacity }}
      className="absolute left-1/2 top-[36%] z-10 w-full max-w-4xl -translate-x-1/2"
    >
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="mb-4 rounded-3xl border border-white/10 bg-white/80 p-5 blur-[1.5px]"
          style={{
            transform: `translateY(${item * 18}px) scale(${1 - item * 0.035})`,
            opacity: 0.5 - item * 0.12,
          }}
        >
          <div className="mb-3 h-3 w-24 rounded-full bg-[#dbe5f2]" />
          <div className="mb-3 h-5 w-2/3 rounded-full bg-[#cbd5e1]" />
          <div className="h-3 w-full rounded-full bg-[#e2e8f0]" />
        </div>
      ))}
    </motion.div>
  );
}

function AdObject({
  opacity,
  y,
  scale,
  glow,
  clickOpacity,
}: {
  opacity: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  glow: MotionValue<number>;
  clickOpacity: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute left-1/2 top-[47%] z-20 w-full max-w-4xl -translate-x-1/2 -translate-y-1/2"
    >
      <div className="relative rounded-[2rem] bg-white p-6 text-[#06182f] shadow-[0_35px_140px_rgba(255,210,63,0.16)]">
        <motion.div
          style={{ opacity: glow }}
          className="pointer-events-none absolute inset-0 rounded-[2rem] ring-2 ring-[#ffd23f]"
        />

        <div className="mb-3 flex items-center gap-2">
          <span className="rounded bg-[#fff2b8] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#6b4a00]">
            Anzeige
          </span>
          <span className="text-xs text-[#64748b]">webx.ch/elektro-photovoltaik</span>
        </div>

        <h3 className="text-2xl font-bold leading-tight text-[#0057ff]">
          Solaranlage installieren lassen in Zug
        </h3>

        <p className="mt-3 max-w-xl text-sm leading-6 text-[#475569]">
          Beratung, Planung und Montage vom regionalen Fachbetrieb. Jetzt unverbindliche Offerte
          anfragen.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {["Photovoltaik", "Wallbox", "Batteriespeicher"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#dbe5f2] bg-[#f8fbff] px-3 py-1 text-xs font-semibold text-[#334155]"
            >
              {item}
            </span>
          ))}
        </div>

        <motion.div
          style={{ opacity: clickOpacity }}
          className="absolute -bottom-7 right-16 rounded-2xl bg-[#06182f] px-4 py-3 text-sm font-bold text-white shadow-xl"
        >
          <div className="flex items-center gap-2">
            <MousePointerClick className="h-4 w-4 text-[#ffd23f]" />
            Klick
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function LandingObject({
  opacity,
  y,
  scale,
  headerHeight,
  blocksOpacity,
  ctaGlow,
}: {
  opacity: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  headerHeight: MotionValue<number>;
  blocksOpacity: MotionValue<number>;
  ctaGlow: MotionValue<number>;
}) {
  const blocks = [
    "Leistungen",
    "Referenzen",
    "Ablauf",
    "Bewertungen",
    "FAQ",
    "Offertanfrage",
  ];

  const ctaShadow = useTransform(
    ctaGlow,
    [0, 1],
    ["0 0 0 rgba(255,210,63,0)", "0 20px 70px rgba(255,210,63,0.38)"],
  );

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute left-1/2 top-[48%] z-30 w-full max-w-5xl -translate-x-1/2 -translate-y-1/2"
    >
      <div className="overflow-hidden rounded-[2rem] bg-white text-[#06182f] shadow-[0_40px_160px_rgba(0,87,255,0.22)]">
        <motion.div
          style={{ height: headerHeight }}
          className="flex flex-col justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(0,87,255,0.35),transparent_35%),linear-gradient(135deg,#071a33,#0f2744)] px-7 text-white"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffd23f]">
            Photovoltaik in Zug
          </p>
          <h3 className="mt-2 max-w-xl text-3xl font-bold leading-tight">
            Solaranlage installieren lassen — vom regionalen Fachbetrieb
          </h3>
        </motion.div>

        <motion.div
          style={{ opacity: blocksOpacity }}
          className="grid grid-cols-2 gap-3 p-5 md:grid-cols-3"
        >
          {blocks.map((block) => (
            <div
              key={block}
              className="rounded-xl border border-[#dbe5f2] bg-[#f8fbff] px-4 py-5 text-center text-sm font-semibold text-[#334155]"
            >
              {block}
            </div>
          ))}
        </motion.div>

        <motion.div style={{ opacity: blocksOpacity }} className="px-5 pb-5">
          <motion.button
            style={{ boxShadow: ctaShadow }}
            className="w-full rounded-xl bg-[#ffd23f] px-4 py-4 text-sm font-bold text-[#071a33]"
          >
            Kostenlose Offerte anfragen
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

function TrackingObject({
  opacity,
  formX,
  trackingX,
  lineScale,
}: {
  opacity: MotionValue<number>;
  formX: MotionValue<number>;
  trackingX: MotionValue<number>;
  lineScale: MotionValue<number>;
}) {
  const fields = ["Name", "Telefon", "Region", "Leistung"];
  const tracking = ["Formular", "Telefonklick", "Suchbegriff", "Lead-Qualität"];
  const dotX = useTransform(lineScale, [0, 1], [0, 110]);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-x-0 top-[49%] z-40 -translate-y-1/2"
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.9fr_0.28fr_1fr]">
        <motion.div
          style={{ x: formX }}
          className="rounded-[2rem] bg-white p-6 text-[#06182f] shadow-[0_35px_120px_rgba(0,87,255,0.22)]"
        >
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#0057ff]">
            Offertanfrage
          </p>

          <div className="grid gap-3">
            {fields.map((field, index) => (
              <div
                key={field}
                className="rounded-xl border border-[#dbe5f2] bg-[#f8fbff] px-4 py-3"
              >
                <div className="mb-2 text-xs font-semibold text-[#64748b]">{field}</div>
                <div
                  className="h-3 rounded-full bg-[#cbd5e1]"
                  style={{ width: index % 2 === 0 ? "72%" : "58%" }}
                />
              </div>
            ))}
          </div>

          <button className="mt-5 w-full rounded-xl bg-[#0057ff] px-4 py-4 text-sm font-bold text-white">
            Anfrage senden
          </button>
        </motion.div>

        <div className="relative hidden h-px lg:block">
          <motion.div
            style={{ scaleX: lineScale }}
            className="h-px origin-left bg-gradient-to-r from-[#0057ff] to-[#ffd23f]"
          />
          <motion.div
            style={{ opacity, x: dotX }}
            className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-[#ffd23f] shadow-[0_0_30px_rgba(255,210,63,0.7)]"
          />
        </div>

        <motion.div
          style={{ x: trackingX }}
          className="relative rounded-[2rem] border border-[#ffd23f]/35 bg-[#071a33]/95 p-6 text-white shadow-[0_35px_120px_rgba(0,0,0,0.35)]"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#ffd23f] text-[#071a33]">
              <CheckCircle2 className="h-6 w-6" />
            </span>
            <div>
              <p className="font-bold">Conversion erfasst</p>
              <p className="text-sm text-white/60">Daten für Optimierung verfügbar</p>
            </div>
          </div>

          <div className="space-y-3">
            {tracking.map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.08] px-4 py-3 text-sm font-semibold"
              >
                <span>{item}</span>
                <span className="text-[#ffd23f]">✓</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CinematicStage({
  progress,
  typedCount,
}: {
  progress: MotionValue<number>;
  typedCount: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const transforms = useSceneTransforms(progress);

  if (shouldReduceMotion) {
    return (
      <div className="relative mx-auto min-h-[58vh] w-full max-w-[1500px]">
        <div className="rounded-[2rem] bg-white p-8 text-[#06182f]">
          <h3 className="text-2xl font-bold">Google Ads → Landingpage → Anfrage → Tracking</h3>
          <p className="mt-3 text-[#475569]">
            Das WebX Lead-System verbindet Sichtbarkeit, Vertrauen und Messbarkeit zu einem klaren
            Anfrage-Ablauf.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto min-h-[58vh] w-full max-w-[1500px] overflow-visible">
      <motion.div
        style={{ opacity: transforms.backgroundPulse }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(0,87,255,0.35),transparent_34%),radial-gradient(circle_at_72%_64%,rgba(255,210,63,0.16),transparent_28%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-28 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:72px_72px]"
        aria-hidden="true"
      />

      <FloatingWord
        opacity={transforms.intentOpacity}
        y={transforms.intentY}
        className="left-[11%] top-[30%]"
      >
        Nachfrage entsteht zuerst in der Suche
      </FloatingWord>

      <FloatingWord
        opacity={transforms.adGlow}
        y={transforms.intentY}
        className="right-[9%] top-[28%]"
      >
        Sichtbarkeit im richtigen Moment
      </FloatingWord>

      <SearchObject
        typedCount={typedCount}
        opacity={transforms.searchOpacity}
        y={transforms.searchY}
        scale={transforms.searchScale}
      />

      <GhostResults opacity={transforms.ghostOpacity} />

      <AdObject
        opacity={transforms.adOpacity}
        y={transforms.adY}
        scale={transforms.adScale}
        glow={transforms.adGlow}
        clickOpacity={transforms.clickOpacity}
      />

      <LandingObject
        opacity={transforms.landingOpacity}
        y={transforms.landingY}
        scale={transforms.landingScale}
        headerHeight={transforms.landingHeaderHeight}
        blocksOpacity={transforms.landingBlocksOpacity}
        ctaGlow={transforms.ctaGlow}
      />

      <TrackingObject
        opacity={transforms.trackingOpacity}
        formX={transforms.formX}
        trackingX={transforms.trackingX}
        lineScale={transforms.dataLineScale}
      />
    </div>
  );
}

function StepStoryRail({ activeStep }: { activeStep: number }) {
  return (
    <div className="relative">
      <div
        className="absolute bottom-7 left-6 top-7 w-px bg-gradient-to-b from-[#ffd23f]/80 via-white/15 to-white/5"
        aria-hidden="true"
      />

      <div className="space-y-3">
        {steps.map(({ icon: Icon, label, kicker, title, text }, index) => {
          const isActive = activeStep === index;
          const isPast = activeStep > index;

          return (
            <motion.article
              key={label}
              animate={{
                opacity: isActive || isPast ? 1 : 0.28,
                y: isActive ? -6 : 0,
                scale: isActive ? 1.02 : 1,
              }}
              transition={{ duration: 0.25 }}
              className="relative pl-16"
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.12 : 1,
                  backgroundColor: isActive ? "#ffd23f" : "rgba(255,255,255,0.08)",
                  color: isActive ? "#06182f" : "#ffd23f",
                  boxShadow: isActive
                    ? "0 18px 60px rgba(255,210,63,0.22)"
                    : "0 0 0 rgba(0,0,0,0)",
                }}
                transition={{ duration: 0.25 }}
                className="absolute left-0 top-1 grid h-12 w-12 place-items-center rounded-2xl border border-white/12"
              >
                <Icon className="h-5 w-5" />
              </motion.div>

              <div
                className={`rounded-3xl border transition ${isActive
                    ? "border-[#ffd23f]/60 bg-white/[0.095] p-6 shadow-2xl shadow-black/25"
                    : "border-white/10 bg-white/[0.025] p-4"
                  }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold uppercase tracking-[0.2em] ${isActive ? "text-[#ffd23f]" : "text-white/35"
                      }`}
                  >
                    {label}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isActive
                        ? "bg-[#ffd23f]/14 text-[#ffd23f]"
                        : "bg-white/[0.05] text-white/35"
                      }`}
                  >
                    {kicker}
                  </span>
                </div>

                <h3
                  className={`mt-3 font-bold tracking-[-0.03em] ${isActive
                      ? "text-2xl leading-tight text-white md:text-3xl"
                      : "text-lg text-white/45"
                    }`}
                >
                  {title}
                </h3>

                <motion.div
                  initial={false}
                  animate={{
                    height: isActive ? "auto" : 0,
                    opacity: isActive ? 1 : 0,
                    marginTop: isActive ? 14 : 0,
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="max-w-lg text-lg leading-8 text-white/76">{text}</p>
                </motion.div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

export function LeadSystemSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [typedCount, setTypedCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setActiveStep(getStepFromProgress(latest));

    const typingProgress = Math.max(0, Math.min(1, latest / 0.18));
    setTypedCount(Math.floor(typingProgress * query.length));
  });

  return (
    <section
      ref={sectionRef}
      id="system"
      className="technical-grid relative min-h-[680vh] bg-[#06182f] text-white"
    >
      <div className="sticky top-[72px] flex h-[calc(100vh-72px)] items-center overflow-hidden py-8">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#0057ff]/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#ffd23f]/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-[1600px] gap-10 px-5 lg:grid-cols-[0.46fr_0.54fr] lg:items-center lg:px-8">
          <div className="min-w-0">
            <div className="mb-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/70">
                <Route className="h-4 w-4" />
                Das System
              </div>

              <h2 className="max-w-xl text-4xl font-bold tracking-[-0.04em] text-white md:text-5xl xl:text-6xl">
                Vom Suchbegriff zur{" "}
                <span className="text-[#ffd23f]">messbaren Anfrage</span>
              </h2>
            </div>

            <StepStoryRail activeStep={activeStep} />

            <div className="mt-7">
              <ButtonLink href="#kontakt" variant="secondary">
                System prüfen lassen
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="min-w-0">
            <CinematicStage progress={scrollYProgress} typedCount={typedCount} />
          </div>
        </div>
      </div>
    </section>
  );
}