import React from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Mail, MapPin, Scissors, Sparkles, UtensilsCrossed, SprayCan, PenLine, Feather, BookOpen, Check, Clock, CreditCard } from "lucide-react";

const MAILTO = "mailto:anthonymferreira144@gmail.com?subject=Free Website Preview - Block by Block";
const EMAIL = "anthonymferreira144@gmail.com";

const samples = [
  {
    id: "rivas",
    icon: SprayCan,
    name: "Rivas Martinez Cleaning",
    meta: "Cleaning · Houston, TX",
    copy: "Services, quote form, reviews — built to turn visits into bookings.",
    href: "https://rivas-martin-cleaning-sample.vercel.app",
    linkText: "View Concept",
    badge: "Demo Only",
  },
  {
    id: "fade",
    icon: Scissors,
    name: "Fade Factory Barbershop",
    meta: "Barbershop · New York, NY",
    copy: "Services + prices + booking in one place, instead of just IG DMs.",
    href: "https://fade-factory-sample.vercel.app/",
    linkText: "View Concept",
    badge: "Sample Concept",
  },
  {
    id: "casa",
    icon: UtensilsCrossed,
    name: "Casa Verde Tacos & Grill",
    meta: "Restaurant · New York, NY",
    copy: "Menu, prices, hours, and an order button — made for food spots.",
    href: "https://casa-verde-sample.vercel.app",
    linkText: "View Concept",
    badge: "Sample Concept",
  },
  {
    id: "vesely",
    icon: PenLine,
    name: "Vesely Creative",
    meta: "Crysta Vesely · B2B Writer / Content Strategist",
    copy: "A clear, confident home for B2B writing and content strategy — services, work, and a way to start a conversation.",
    href: "https://vesely-creative-sample.vercel.app",
    linkText: "View Concept Preview",
    badge: "Concept Preview — Demo Only",
  },
  {
    id: "wriarttech",
    icon: Feather,
    name: "WriArtTech Katarina",
    meta: "Katarina Lukic · B2B SaaS Writer",
    copy: "Positioned for B2B SaaS — sharp positioning, writing services, and proof that speaks to product and marketing teams.",
    href: "https://wriarttech-katarina-sample.vercel.app",
    linkText: "View Concept Preview",
    badge: "Concept Preview — Demo Only",
  },
  {
    id: "lea",
    icon: BookOpen,
    name: "Lea Rabinowitz",
    meta: "Lea Rabinowitz · B2B Tech Content Strategist",
    copy: "A strategy-first preview for B2B tech content — services, approach, and the story behind the work.",
    href: "https://lea-rabinowitz-concept.vercel.app",
    linkText: "View Concept Preview",
    badge: "Concept Preview — Demo Only",
    comingSoon: true,
  },
];

const steps = [
  {
    number: "01",
    title: "You pick a business",
    copy: "I find businesses with no site or outdated sites.",
  },
  {
    number: "02",
    title: "I build a free preview",
    copy: "Custom-built, not a template. You see it before you pay.",
  },
  {
    number: "03",
    title: "You love it, we launch it",
    copy: "50% to start, 50% on launch.",
  },
];

const plans = [
  {
    name: "One-Page Website",
    price: "$149",
    deposit: "$74.50",
    stripe: "https://buy.stripe.com/5kQ8wQ74paFQ1Zg5QnfMA00",
    popular: false,
    features: ["1 page", "Mobile-friendly", "Contact + map", "Launch in days"],
  },
  {
    name: "Standard 4–5 Pages",
    price: "$299",
    deposit: "$149.50",
    stripe: "https://buy.stripe.com/dRm00k88t01c5bs4MjfMA01",
    popular: true,
    features: ["Most popular", "Home, Services, About, Gallery, Contact"],
  },
  {
    name: "Advanced",
    price: "$499–$799",
    deposit: "$249.50",
    stripe: "https://buy.stripe.com/6oU6oI4Wh8xIavM2EbfMA02",
    popular: false,
    features: ["More pages", "Booking / forms", "Custom features"],
  },
];

function Logo() {
  return (
    <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Block by Block AI Studio — back to top">
      <span className="grid h-10 w-10 shrink-0 place-items-center bg-[var(--lime)] text-[#0A1F14]">
        <span className="font-display text-xl font-black leading-none">B</span>
      </span>
      <span className="font-display text-[13px] font-extrabold leading-[1.05] tracking-tight sm:text-sm">
        BLOCK BY BLOCK <span className="text-[var(--lime)]">AI STUDIO</span>
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen bg-[var(--bg)] text-[var(--cream)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      <header
        data-safe-area-sticky-top
        className="sticky z-30 border-b border-[var(--line)] bg-[#0A1F14]/95 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <Logo />
          <nav className="hidden items-center gap-5 text-[13px] font-bold lg:flex" aria-label="Main navigation">
            <a href="#work" className="transition hover:text-[var(--lime)]">Sample Work</a>
            <a href="#how" className="transition hover:text-[var(--lime)]">How It Works</a>
            <a href="#pricing" className="transition hover:text-[var(--lime)]">Pricing</a>
            <a href="#contact" className="transition hover:text-[var(--lime)]">Contact</a>
          </nav>
          <a
            href={MAILTO}
            target="_blank"
            rel="noopener"
            className="inline-flex shrink-0 items-center gap-2 bg-[var(--lime)] px-3 py-2.5 text-[12px] font-bold text-[#0A1F14] transition hover:bg-white sm:px-4 sm:text-sm"
          >
            <span className="hidden sm:inline">Get a Free Preview</span>
            <span className="sm:hidden">Free Preview</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <nav className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 pb-2.5 text-[12px] font-bold lg:hidden" aria-label="Mobile navigation">
          <a href="#work" className="shrink-0 transition hover:text-[var(--lime)]">Sample Work</a>
          <a href="#how" className="shrink-0 transition hover:text-[var(--lime)]">How It Works</a>
          <a href="#pricing" className="shrink-0 transition hover:text-[var(--lime)]">Pricing</a>
          <a href="#contact" className="shrink-0 transition hover:text-[var(--lime)]">Contact</a>
        </nav>
      </header>

      <main id="top" className="overflow-x-clip">
        {/* HERO */}
        <section className="relative overflow-x-clip border-b border-[var(--line)]">
          <div className="hero-grid absolute inset-0" aria-hidden="true" />
          <div className="absolute right-0 top-10 hidden h-40 w-40 rounded-full bg-[var(--lime)]/20 blur-3xl lg:block" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[#122B1C]/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--cream)] sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 text-[var(--lime)]" aria-hidden="true" />
                AI-powered strategy. Custom-coded experiences.
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lime)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A1F14] sm:text-xs">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" /> Nationwide
              </span>
            </div>

            <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.75rem,9vw,6.25rem)] font-black leading-[0.92] tracking-tight">
              Good businesses deserve <span className="text-[var(--lime)]">great&nbsp;websites.</span>
            </h1>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <p className="max-w-2xl text-base leading-relaxed text-[var(--cream-dim)] sm:text-lg">
                We build custom websites for small businesses nationwide — cleaning, barbershops, restaurants, and more. No templates. No waiting months.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 bg-[var(--lime)] px-5 py-3.5 text-sm font-bold text-[#0A1F14] transition hover:bg-white"
                >
                  See Sample Work <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={MAILTO}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 border border-[var(--cream)]/30 px-5 py-3.5 text-sm font-bold transition hover:border-[var(--lime)] hover:text-[var(--lime)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" /> Get a Free Preview
                </a>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 divide-x divide-[var(--line)] border border-[var(--line)] bg-[#0A1F14]/70 sm:mt-16">
              {[
                ["Custom-coded", "No templates"],
                ["Built for bookings", "Made to convert"],
                ["Fast to launch", "No months-long wait"],
              ].map(([title, sub]) => (
                <div key={title} className="px-3 py-4 sm:px-5 sm:py-5">
                  <p className="font-display text-[13px] font-extrabold leading-tight sm:text-lg">{title}</p>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--cream-faint)] sm:text-sm">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SAMPLE WORK */}
        <section id="work" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lime)]">01 — Sample Work</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,6vw,3.75rem)] font-black leading-[0.95]">Built block<br className="sm:hidden" /> by block.</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--cream-dim)]">
              Real concepts for real businesses. Each one is made to turn a visit into a booking, an order, or a call.
            </p>
          </div>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--cream-dim)] sm:text-lg">
            Don&apos;t just sell websites. Show businesses what their online presence could become.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {samples.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.id} className="group flex flex-col border border-[var(--line)] bg-[var(--surface)] transition hover:border-[var(--lime)]/60">
                  <a href={item.href} target="_blank" rel="noopener" className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-5 py-4 transition hover:bg-[var(--surface-2)]" aria-label={`Open ${item.name} preview`}>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--lime)]/40 px-2.5 py-1 text-left text-[10px] font-bold uppercase tracking-[0.12em] leading-snug text-[var(--lime)]">
                      {item.badge}
                    </span>
                    <span className="font-display shrink-0 text-sm font-black text-[var(--cream-faint)]">0{index + 1}</span>
                  </a>
                  <div className="flex flex-1 flex-col p-5">
                    <a href={item.href} target="_blank" rel="noopener" className="block w-fit" aria-label={`Open ${item.name} preview`}>
                      <span className="flex h-12 w-12 items-center justify-center bg-[var(--lime)] text-[#0A1F14] transition group-hover:bg-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                    </a>
                    <h3 className="font-display mt-5 text-[22px] font-extrabold leading-tight">
                      <a href={item.href} target="_blank" rel="noopener" className="transition hover:text-[var(--lime)]">
                        {item.name}
                        {"comingSoon" in item && item.comingSoon ? <span className="ml-2 align-middle text-[11px] font-bold uppercase tracking-wider text-[var(--lime)]">· Coming Soon</span> : null}
                      </a>
                    </h3>
                    <p className="mt-2 flex items-start gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--cream-faint)]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--lime)]" aria-hidden="true" />
                      <span className="[overflow-wrap:anywhere]">{item.meta}</span>
                    </p>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[var(--cream-dim)]">{item.copy}</p>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener"
                      className="mt-7 inline-flex w-fit items-center gap-2 border-b-2 border-[var(--lime)] pb-1 text-sm font-bold text-[var(--lime)] transition hover:text-white hover:border-white"
                    >
                      {item.linkText} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="block-pattern h-2 opacity-70" aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="border-t border-[var(--line)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lime)]">02 — How It Works</p>
                <h2 className="font-display mt-3 text-[clamp(2rem,6vw,3.75rem)] font-black leading-[0.95]">Simple. Fast.<br />Built for you.</h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-[var(--cream-dim)]">
                See exactly what your site could look like before you spend anything.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step) => (
                <article key={step.number} className="flex flex-col border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-black text-[var(--lime)]">{step.number}</span>
                    <ArrowRight className="h-5 w-5 text-[var(--cream-faint)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-8 text-[22px] font-extrabold leading-tight">{step.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[var(--cream-dim)]">{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="border-t border-[var(--line)]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--lime)]">03 — Pricing</p>
                <h2 className="font-display mt-3 text-[clamp(2rem,6vw,3.75rem)] font-black leading-[0.95]">Clear pricing.<br />No surprises.</h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-[var(--cream-dim)]">
                Pick the size that fits your business. Every site is custom-built for you.
              </p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <article key={plan.name} className={`relative flex flex-col p-5 sm:p-6 ${plan.popular ? "border-2 border-[var(--lime)] bg-[var(--surface-2)]" : "border border-[var(--line)] bg-[var(--surface)]"}`}>
                  {plan.popular ? (
                    <span className="absolute -top-3 left-5 bg-[var(--lime)] px-2.5 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[#0A1F14]">Most popular</span>
                  ) : null}
                  <h3 className="font-display text-xl font-extrabold leading-tight">{plan.name}</h3>
                  <p className="font-display mt-4 text-[clamp(2rem,6vw,2.75rem)] font-black leading-none text-[var(--lime)]">{plan.price}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[15px] leading-relaxed text-[var(--cream-dim)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lime)]" aria-hidden="true" />
                        <span className="[overflow-wrap:anywhere]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-col gap-2">
                    <a href={plan.stripe} target="_blank" rel="noopener" className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold transition ${plan.popular ? "bg-[var(--lime)] text-[#0A1F14] hover:bg-white" : "bg-[var(--lime)] text-[#0A1F14] hover:bg-white"}`}>
                      Pay Deposit — {plan.deposit} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a href={MAILTO} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 border border-[var(--cream)]/30 px-4 py-3 text-sm font-bold transition hover:border-[var(--lime)] hover:text-[var(--lime)]">
                      <Mail className="h-4 w-4" aria-hidden="true" /> Free Preview / Email
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col border border-[var(--line)] bg-[var(--surface)] px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-extrabold">Maintenance — Basic</p>
                    <p className="mt-1 text-sm text-[var(--cream-dim)]">Keep your site running smoothly.</p>
                  </div>
                  <p className="font-display shrink-0 text-2xl font-black text-[var(--lime)]">$25<span className="text-sm font-bold text-[var(--cream-dim)]">/month</span></p>
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <a href="https://buy.stripe.com/cNi14o3SdbJUcDU5QnfMA03" target="_blank" rel="noopener" className="inline-flex flex-1 items-center justify-center gap-2 bg-[var(--lime)] px-4 py-3 text-sm font-bold text-[#0A1F14] transition hover:bg-white">
                    Pay Monthly — $25 <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href={MAILTO} target="_blank" rel="noopener" className="inline-flex flex-1 items-center justify-center gap-2 border border-[var(--cream)]/30 px-4 py-3 text-sm font-bold transition hover:border-[var(--lime)] hover:text-[var(--lime)]">
                    <Mail className="h-4 w-4" aria-hidden="true" /> Free Preview / Email
                  </a>
                </div>
              </div>
              <div className="flex flex-col border border-[var(--line)] bg-[var(--surface)] px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-extrabold">Maintenance — Extended</p>
                    <p className="mt-1 text-sm text-[var(--cream-dim)]">More updates and ongoing support.</p>
                  </div>
                  <p className="font-display shrink-0 text-2xl font-black text-[var(--lime)]">$59<span className="text-sm font-bold text-[var(--cream-dim)]">/month</span></p>
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <a href="https://buy.stripe.com/7sYfZicoJ7tEfQ6baHfMA04" target="_blank" rel="noopener" className="inline-flex flex-1 items-center justify-center gap-2 bg-[var(--lime)] px-4 py-3 text-sm font-bold text-[#0A1F14] transition hover:bg-white">
                    Pay Monthly — $59 <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href={MAILTO} target="_blank" rel="noopener" className="inline-flex flex-1 items-center justify-center gap-2 border border-[var(--cream)]/30 px-4 py-3 text-sm font-bold transition hover:border-[var(--lime)] hover:text-[var(--lime)]">
                    <Mail className="h-4 w-4" aria-hidden="true" /> Free Preview / Email
                  </a>
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs font-medium leading-relaxed text-[var(--cream-faint)] sm:text-sm">50% deposit to start, 50% on launch. Maintenance billed monthly. Secure payment via Stripe.</p>

            <div className="mt-6 flex flex-col gap-4 border-2 border-[var(--lime)] bg-[var(--lime)]/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="flex items-start gap-3 text-[15px] font-semibold leading-relaxed sm:text-base">
                <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-[var(--lime)]" aria-hidden="true" />
                <span>50% to start, 50% on launch. Pay by card via secure invoice. Free previews are free — you only pay when you want your real site built.</span>
              </p>
              <a href={MAILTO} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center justify-center gap-2 bg-[var(--lime)] px-5 py-3.5 text-sm font-bold text-[#0A1F14] transition hover:bg-white">
                Get a Free Preview <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-y border-[var(--line)] bg-[var(--lime)] text-[#0A1F14]">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.22em]">04 — Free Preview</p>
            <h2 className="font-display mt-4 max-w-4xl text-[clamp(2.25rem,7vw,4.5rem)] font-black leading-[0.95]">
              Want to see what yours could look like?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed sm:text-lg">
              DM us for a free preview. No obligation.
            </p>
            <a
              href={MAILTO}
              target="_blank"
              rel="noopener"
              className="mt-8 inline-flex max-w-full items-center justify-center gap-3 bg-[#0A1F14] px-5 py-4 text-center text-sm font-bold text-[var(--cream)] transition hover:bg-black sm:px-7 sm:text-base"
            >
              <Mail className="h-5 w-5 shrink-0 text-[var(--lime)]" aria-hidden="true" />
              <span className="[overflow-wrap:anywhere]">{EMAIL}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-6 flex items-center gap-2 text-xs font-medium leading-relaxed text-[#0A1F14]/70 sm:text-sm">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              All samples are demo concepts by Block by Block AI Studio.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--bg-deep)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cream-faint)] sm:px-6">
          <p className="normal-case tracking-normal text-[13px] leading-relaxed text-[var(--cream-dim)]">Every preview is custom-built, not a template. Built with AI + custom code.</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span>© Block by Block AI Studio</span>
            <span>Nationwide • All industries</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
