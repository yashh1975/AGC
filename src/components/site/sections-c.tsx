import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, Gauge, MapPin, ShieldCheck, Truck } from "lucide-react";
import { Arrow, GoldLink, Reveal, Section, SectionHeading } from "./primitives";
import { GoldParticles } from "./GoldParticles";
import { serviceAreas, whyUs } from "@/lib/site";
import necklace from "@/assets/jewel-necklace.webp";
import earrings from "@/assets/jewel-earrings.webp";

export function PledgedGold() {
  return (
    <Section id="pledged-gold" labelledBy="pledged-title" className="veil">
      <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-14 lg:grid-cols-2">
        <div className="relative order-2 aspect-auto min-h-[260px] sm:min-h-[340px] overflow-hidden rounded-2xl border border-gold/25 bg-transparent p-6 shadow-2xl lg:order-1">
          <GoldParticles density={0.3} />
          {/* Deep radial shadow behind jewelry so it stands out distinctly from the background */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 m-auto h-48 w-48 sm:h-64 sm:w-64 rounded-full bg-black/85 blur-3xl -z-0"
          />
          <img
            src={necklace}
            alt="Gold necklace released from pledge"
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
            className="relative z-10 absolute inset-0 m-auto h-[60%] sm:h-[70%] w-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.95)] drop-shadow-[0_0_30px_rgba(0,0,0,0.9)] drop-shadow-[0_0_60px_rgba(0,0,0,0.85)]"
          />
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Release Pledged Gold"
            title={
              <span id="pledged-title">
                Your gold is yours.{" "}
                <span className="text-gold-metal">Let&apos;s help you get it back.</span>
              </span>
            }
            copy="We specialise in releasing pledged gold from banks and other finance companies through a verified, transparent process."
          />
          <div className="mt-6 sm:mt-8">
            <GoldLink
              href="#contact"
              variant="ember"
              className="touch-manipulation text-xs px-5 py-3 font-bold"
            >
              Learn About Gold Release <Arrow />
            </GoldLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function RepledgeGold() {
  return (
    <Section id="repledge" labelledBy="repledge-title" className="veil">
      <div aria-hidden className="absolute inset-0 grain" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 sm:gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Re-Pledge"
            title={<span id="repledge-title">Re-pledge your gold with confidence.</span>}
            copy="Need to re-pledge your gold for better terms or a higher loan amount? Our team helps you understand the options available to you."
          />
          <Reveal delay={0.12}>
            <div className="mt-6 sm:mt-8">
              <GoldLink
                href="#contact"
                variant="gold"
                className="touch-manipulation text-xs px-5 py-3 font-bold"
              >
                Compare Re-Pledge Options <Arrow />
              </GoldLink>
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-auto min-h-[260px] sm:min-h-[340px] overflow-hidden rounded-2xl border border-gold/20 bg-transparent p-6 shadow-2xl"
        >
          {/* Deep radial shadow behind jewelry so it stands out distinctly from the background */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 m-auto h-44 w-44 sm:h-60 sm:w-60 rounded-full bg-black/85 blur-3xl -z-0"
          />
          <img
            src={earrings}
            alt="Gold earrings assessed for re-pledging"
            width={1024}
            height={1024}
            loading="lazy"
            decoding="async"
            className="relative z-10 absolute inset-0 m-auto h-[55%] sm:h-[65%] w-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.95)] drop-shadow-[0_0_30px_rgba(0,0,0,0.9)] drop-shadow-[0_0_60px_rgba(0,0,0,0.85)]"
          />
        </motion.div>
      </div>
    </Section>
  );
}

export function MobileService() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 40%"] });
  // Vehicle and gold progress line both follow the exact same progress [0%, 100%]
  const travelProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="mobile-service" labelledBy="mobile-title" className="veil">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Mobile Gold Service"
          title={<span id="mobile-title">Gold service that comes to you.</span>}
          copy="We come to your location to buy gold, conduct purity checks and complete transactions securely and efficiently."
        />

        <div
          ref={ref}
          className="relative mt-10 sm:mt-14 overflow-hidden rounded-2xl border border-gold/25 bg-transparent p-5 xs:p-6 sm:p-12 shadow-2xl"
        >
          <GoldParticles density={0.3} />
          <div className="relative h-20 sm:h-28 flex items-center">
            {/* Track running from left edge to destination pin */}
            <div className="relative w-full mr-7 sm:mr-9">
              {/* Inactive base rail */}
              <div aria-hidden className="w-full h-px bg-gold/20" />
              {/* Active gold line — width is locked to vehicle progress */}
              <motion.div
                aria-hidden
                style={{ width: travelProgress }}
                className="absolute left-0 top-0 h-px bg-gold-light shadow-[0_0_16px_var(--gold)]"
              />
              {/* Vehicle — position is locked to the exact same progress */}
              <motion.div
                style={{ left: travelProgress }}
                className="absolute top-0 -translate-y-1/2 -translate-x-1/2 pointer-events-none"
              >
                <Truck
                  className="h-6 w-6 sm:h-8 sm:w-8 text-ivory drop-shadow-[0_4px_12px_rgba(0,0,0,0.95)] drop-shadow-[0_0_15px_rgba(0,0,0,0.85)]"
                  aria-hidden
                />
              </motion.div>
            </div>
            {/* Destination Pin */}
            <MapPin
              className="h-6 w-6 sm:h-7 sm:w-7 text-gold shrink-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
              aria-hidden
            />
          </div>

          <div className="relative mt-7 sm:mt-9 text-center">
            <GoldLink
              href="#contact"
              variant="gold"
              className="touch-manipulation text-xs px-5 py-3 font-bold"
            >
              Book Mobile Service <Arrow />
            </GoldLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

const whyIcons = [ShieldCheck, Gauge, BadgeCheck, Truck] as const;

export function WhyUs() {
  return (
    <Section id="why-us" labelledBy="why-title" className="veil">
      <div aria-hidden className="absolute inset-0 grain" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Why Us"
          title={<span id="why-title">Why choose Anjaneya Gold Company?</span>}
        />
        <div className="mt-10 sm:mt-14 grid gap-px overflow-hidden rounded-2xl border border-gold/20 bg-gold/15 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => {
            const Icon = whyIcons[i % whyIcons.length]!;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="group relative bg-ink/85 p-5 xs:p-6 sm:p-7 transition-colors duration-300 hover:bg-ink/95 shadow-xl flex flex-col justify-start"
              >
                {/* Icon and Title in ONE single horizontal line */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-gold/10 shadow-[0_0_10px_rgba(212,175,55,0.2)]">
                    <Icon
                      className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-gold transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                  <h3 className="font-display text-xs xs:text-sm sm:text-sm font-bold uppercase tracking-[0.06em] text-ivory drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] leading-snug">
                    {item.title}
                  </h3>
                </div>

                {/* Subtitle / copy directly below */}
                <p className="mt-3 sm:mt-3.5 text-xs sm:text-xs leading-relaxed text-ivory/80 drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)]">
                  {item.copy}
                </p>

                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function YearsExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      aria-labelledby="years-title"
      className="relative overflow-hidden veil border-y border-gold/20 px-4 py-16 sm:py-28 text-center sm:px-8"
    >
      <GoldParticles density={0.5} drift={0.3} />
      <div className="relative mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, scale: 0.85, filter: "blur(18px)" }}
          animate={
            inView
              ? { opacity: 1, scale: 1, filter: "blur(0px)" }
              : { opacity: 0, scale: 0.85, filter: "blur(18px)" }
          }
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl sm:text-8xl md:text-9xl font-bold leading-none text-gold-metal drop-shadow-[0_12px_40px_rgba(0,0,0,0.95)] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          20+
        </motion.p>
        <h2
          id="years-title"
          className="mt-3 sm:mt-4 font-display text-base sm:text-lg font-bold uppercase tracking-[0.2em] sm:tracking-[0.35em] text-ivory drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
        >
          Years of Experience
        </h2>
        <p className="mt-2 sm:mt-4 font-display text-lg sm:text-2xl text-gold-light/95 drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
          Turning gold into value.
        </p>
      </div>
    </section>
  );
}

const serviceComparison = [
  {
    service: "Sell Gold for Cash",
    bestFor: "Selling 22K/24K hallmarked or non-hallmarked gold",
    requirement: "Govt. photo ID & address proof",
    settlement: "Instant IMPS / NEFT / UPI or cash",
    obligation: "Zero obligation to sell",
  },
  {
    service: "Release Pledged Gold",
    bestFor: "Clearing active bank or NBFC gold loans",
    requirement: "Pledge ticket / loan statement + ID",
    settlement: "Loan payoff + spot balance payout",
    obligation: "Decline offer freely if unsatisfied",
  },
  {
    service: "Re-Pledge Gold",
    bestFor: "Lowering interest or increasing loan value",
    requirement: "Gold assessment + ID verification",
    settlement: "Transparent re-pledge terms",
    obligation: "Full terms disclosed upfront",
  },
  {
    service: "Mobile Gold Service",
    bestFor: "Doorstep evaluation across 7 Karnataka cities",
    requirement: "Scheduled visit + photo ID",
    settlement: "On-the-spot XRF check & bank transfer",
    obligation: "Tested live in front of you",
  },
] as const;

export function ServiceAreas() {
  return (
    <Section id="service-areas" labelledBy="areas-title" className="veil">
      <div aria-hidden className="absolute inset-0 grain" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Karnataka Coverage"
          title={
            <span id="areas-title">
              Where does Anjaneya Gold Company serve across{" "}
              <span className="text-gold-metal">Karnataka?</span>
            </span>
          }
          copy="Visit our Nandini Layout, Bengaluru branch—trusted gold buyers in Karnataka—or schedule our doorstep Mobile Gold Service and pledged gold release across seven regions."
        />

        <div className="mt-10 sm:mt-14 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((area, i) => (
            <motion.article
              key={area.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.06, duration: 0.5 }}
              className="glass-panel rounded-2xl p-5 sm:p-6 shadow-xl"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded border border-gold/30 bg-gold/15 px-2.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-gold">
                  {area.badge}
                </span>
                <span className="font-mono text-xs font-bold text-gold/60">0{i + 1}</span>
              </div>
              <h3 className="mt-2.5 font-display text-base sm:text-lg font-bold uppercase tracking-[0.06em] text-ivory">
                {area.displayName}
              </h3>
            </motion.article>
          ))}
        </div>

        {/* Service Comparison Table */}
        <div className="mt-10 sm:mt-14 glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gold/30 text-[0.68rem] uppercase tracking-[0.14em] text-gold">
                  <th className="py-2.5 pr-4 font-bold">Service</th>
                  <th className="py-2.5 pr-4 font-bold">Best For</th>
                  <th className="py-2.5 pr-4 font-bold">Requirement</th>
                  <th className="py-2.5 pr-4 font-bold">Settlement</th>
                  <th className="py-2.5 font-bold">Policy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15 text-ivory/85">
                {serviceComparison.map((row) => (
                  <tr key={row.service}>
                    <td className="py-3 pr-4 font-semibold text-ivory">{row.service}</td>
                    <td className="py-3 pr-4">{row.bestFor}</td>
                    <td className="py-3 pr-4">{row.requirement}</td>
                    <td className="py-3 pr-4">{row.settlement}</td>
                    <td className="py-3 text-gold-light/90">{row.obligation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Section>
  );
}
