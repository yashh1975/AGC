import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Arrow, GoldLink, Reveal, Section, SectionHeading } from "./primitives";
import { services, trustBar, type ServiceKey } from "@/lib/site";
import { cn } from "@/lib/utils";
import necklace from "@/assets/jewel-necklace.webp";
import ring from "@/assets/jewel-ring.webp";
import bangle from "@/assets/jewel-bangle.webp";
import earrings from "@/assets/jewel-earrings.webp";
import chain from "@/assets/jewel-chain.webp";

const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

export function TrustBar() {
  return (
    <div className="relative border-y border-gold/20 bg-ink/80 py-4 sm:py-6">
      <div aria-hidden className="absolute inset-0 light-sweep opacity-40" />
      <ul className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 gap-y-2.5 px-4 sm:px-8">
        {trustBar.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: isMobile ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: isMobile ? 0 : i * 0.05, duration: 0.4 }}
            className="flex items-center gap-1.5 sm:gap-2 text-[0.58rem] sm:text-[0.65rem] font-bold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-ivory/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]"
          >
            <span
              aria-hidden
              className="h-1 w-1 rotate-45 bg-gold shrink-0 shadow-[0_0_6px_var(--gold)]"
            />
            {item}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const brandFeatures = [
  {
    title: "German XRF Purity Testing",
    desc: "Accurate spectroscopic purity analysis for 22K and 24K gold with 100% non-destructive precision.",
    badge: "German Tech",
  },
  {
    title: "Live Spot Market Rates",
    desc: "100% transparent gold valuation directly linked to real-time market gold prices with no hidden cuts.",
    badge: "Fair Price",
  },
  {
    title: "Instant Bank IMPS / RTGS Settlement",
    desc: "Immediate fund transfer into your bank account or cash handover on the spot after verification.",
    badge: "Instant Transfer",
  },
] as const;

export function BrandIntro() {
  const [openFeat, setOpenFeat] = useState<number | null>(null);

  return (
    <Section id="about" labelledBy="about-title" className="veil">
      <div aria-hidden className="absolute inset-0 grain" />
      <div className="relative mx-auto grid max-w-7xl items-stretch gap-6 lg:gap-8 lg:grid-cols-2">
        {/* Glass panel — solid bg, no backdrop-blur (expensive GPU layer on iOS) */}
        <div className="rounded-2xl border border-gold/25 bg-[rgba(18,3,0,0.88)] p-5 xs:p-7 sm:p-10 shadow-2xl flex flex-col justify-between h-full">
          <div>
            <SectionHeading
              eyebrow="Anjaneya Gold Company"
              title={
                <span id="about-title">
                  More than gold. <span className="text-gold-metal">A trusted process.</span>
                </span>
              }
            />
          </div>
          <Reveal delay={0.25} className="mt-6 sm:mt-8">
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              <GoldLink
                href="#services"
                variant="ember"
                className="touch-manipulation text-xs px-5 py-3"
              >
                Explore Our Services <Arrow />
              </GoldLink>
              <GoldLink
                href="#how-it-works"
                variant="outline"
                className="touch-manipulation text-xs px-5 py-3"
              >
                See How It Works
              </GoldLink>
            </div>
          </Reveal>
        </div>

        {/* Feature Cards Column */}
        <div className="flex flex-col justify-between gap-3 sm:gap-4 h-full">
          {brandFeatures.map((feat, i) => {
            const isOpen = openFeat === i;
            return (
              <motion.div
                key={feat.title}
                /* Mobile: opacity only — no X translate to avoid layout reflow */
                initial={{ opacity: 0, x: isMobile ? 0 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: isMobile ? 0 : i * 0.1, duration: 0.5 }}
                className="flex-1 flex"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFeat(isOpen ? null : i)}
                  className={cn(
                    "w-full flex flex-col justify-center rounded-xl border p-4 sm:p-5 text-left transition-all shadow-xl cursor-pointer touch-manipulation",
                    isOpen
                      ? "border-gold/60 bg-[rgba(18,3,0,0.92)] shadow-[var(--glow-gold)]"
                      : "border-gold/20 bg-[rgba(18,3,0,0.82)] hover:border-gold/50",
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-[0.58rem] sm:text-[0.6rem] font-mono uppercase tracking-[0.18em] text-gold bg-gold/15 border border-gold/30 px-2.5 py-0.5 rounded">
                      {feat.badge}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-gold/60">0{i + 1}</span>
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "h-4 w-4 text-gold/80 transition-transform duration-300",
                          isOpen && "rotate-180",
                        )}
                      />
                    </div>
                  </div>
                  <h3 className="mt-2 font-display text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-ivory drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    {feat.title}
                  </h3>
                  <motion.div
                    initial={false}
                    animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    aria-hidden={!isOpen}
                    className="overflow-hidden"
                  >
                    <p className="pt-1.5 text-xs leading-relaxed text-ivory/80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                      {feat.desc}
                    </p>
                  </motion.div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

const serviceVisual: Record<ServiceKey, { src: string; alt: string }> = {
  sell: { src: necklace, alt: "Gold necklace evaluated for cash" },
  release: { src: bangle, alt: "Gold bangle released from pledge" },
  repledge: { src: chain, alt: "Gold chain assessed for re-pledging" },
  mobile: { src: earrings, alt: "Gold earrings tested at your location" },
};

export function Services() {
  const [activeKey, setActiveKey] = useState<ServiceKey | null>(null);
  const active = (activeKey ? services.find((s) => s.key === activeKey) : null) || services[0]!;
  const visual = serviceVisual[activeKey || "sell"];

  return (
    <Section id="services" labelledBy="services-title" className="veil">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Services"
          title={<span id="services-title">Four ways we turn gold into value.</span>}
          copy="Select a service to follow its process from first evaluation to completion."
        />

        <div className="mt-10 sm:mt-14 grid gap-8 sm:gap-10 lg:grid-cols-[1fr_1.1fr] items-stretch">
          <ul
            className="flex flex-col justify-between gap-2.5 sm:gap-3 h-full"
            role="tablist"
            aria-label="Gold services"
          >
            {services.map((s) => {
              const isActive = s.key === activeKey;
              return (
                <li key={s.key} className="flex-1 flex">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveKey((prev) => (prev === s.key ? null : s.key))}
                    className={cn(
                      "group w-full flex flex-col justify-center rounded-xl border px-4 py-3.5 sm:px-6 sm:py-5 text-left transition-all duration-300 touch-manipulation",
                      isActive
                        ? "border-gold/60 bg-card shadow-[var(--glow-gold)]"
                        : "border-border bg-card/40 hover:border-gold/40 hover:bg-card/70",
                    )}
                  >
                    <div className="flex items-baseline gap-3 sm:gap-4">
                      <span
                        className={cn(
                          "font-display text-xs font-bold tracking-[0.2em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]",
                          isActive ? "text-gold" : "text-ivory/50",
                        )}
                      >
                        {s.index}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-[0.05em] text-ivory drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                        {s.title}
                      </h3>
                    </div>
                    <motion.div
                      initial={false}
                      animate={
                        isActive ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3 }}
                      aria-hidden={!isActive}
                      className="overflow-hidden"
                    >
                      <p className="pl-7 sm:pl-9 pt-2.5 sm:pt-3 text-xs sm:text-sm leading-relaxed text-ivory/80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                        {s.copy}
                      </p>
                    </motion.div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Service visual panel — transparent card without step wording */}
          <div className="relative h-full min-h-[22rem] sm:min-h-[26rem] overflow-hidden rounded-2xl border border-gold/25 bg-transparent shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeKey || "default"}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col items-center justify-center p-5 sm:p-8"
              >
                {/* Deep radial shadow behind jewelry so it stands out distinctly from the background */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 m-auto h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-black/85 blur-3xl -z-0"
                />
                <img
                  src={visual.src}
                  alt={visual.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-36 sm:h-56 w-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.95)] drop-shadow-[0_0_30px_rgba(0,0,0,0.9)] drop-shadow-[0_0_60px_rgba(0,0,0,0.85)]"
                />
                <GoldLink
                  href="#contact"
                  variant="gold"
                  size="sm"
                  className="relative z-10 mt-6 sm:mt-8 touch-manipulation font-bold"
                >
                  {active.cta} <Arrow />
                </GoldLink>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
