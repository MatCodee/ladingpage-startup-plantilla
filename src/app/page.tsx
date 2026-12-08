"use client";

/* eslint-disable @next/next/no-img-element -- The visual clone reuses remote source-site assets directly. */

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  ChevronRight,
  Mail,
  Menu,
  MessageCircle,
  Mic,
  Phone,
  Play,
  Send,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";

const asset = (path: string) => `https://www.getnexor.ai${path}`;

const logoAssets = [
  "/assets/dentalink-CX-XrW3U.png",
  "/assets/entel-7nJB1J0z.png",
  "/assets/capitaria-_wlebn37.png",
  "/assets/diio-BT-fO1A6.png",
  "/assets/fintoc-CjEBLPh1.png",
  "/assets/mennt-C5kUJiCI.png",
  "/assets/comunidadfeliz-CdddNJCE.png",
  "/assets/mycocos-C1-A2QC8.png",
  "/assets/healthatom-CZ29-9Li.png",
  "/assets/icewalls-CDyzHyZ6.png",
  "/assets/kunzapp-Bh5Hd7kl.png",
  "/assets/tika-1QrUuKYQ.png",
  "/assets/datascope-CBSFTIap.png",
];

const inboundRows = [
  ["Call", "Renata", "9s"],
  ["WhatsApp", "Matias", "38s"],
  ["Email", "Carla", "51s"],
  ["Instagram", "Tomas", "44s"],
];

const outboundRows = [
  ["Andres F.", "Qualified"],
  ["Josefa R.", "Meeting booked"],
  ["Tomas V.", "Calling"],
];

const integrationEvents = [
  ["lead.created", "crm"],
  ["call.completed", "crm"],
  ["meeting.booked", "calendar"],
  ["payment.confirmed", "erp"],
  ["lead.recontact.scheduled", "crm"],
];

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut" },
} as const;

function Header() {
  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-transparent bg-white/90 backdrop-blur-[10px]">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 lg:px-0">
        <a href="#top" aria-label="Nexor AI">
          <img
            src={asset("/assets/nexor-logo-D9mguA4w.png")}
            alt="Nexor AI"
            className="h-[26px] w-auto"
          />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#202023] md:flex">
          <a className="transition hover:text-black/60" href="#bento">
            Agents
          </a>
          <a className="transition hover:text-black/60" href="#offering">
            Pricing
          </a>
          <a className="transition hover:text-black/60" href="#integrations">
            Docs
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a className="hidden text-sm font-medium text-[#202023] md:block" href="#">
            Login
          </a>
          <a className="gradient-cta group" href="#contacto">
            <span className="hidden sm:inline">Book a demo</span>
            <span className="sm:hidden">Demo</span>
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <button className="rounded-full border border-neutral-200 p-2 md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-8 pb-16 md:pt-12 md:pb-24">
      <div className="pointer-events-none absolute top-16 left-1/2 h-[430px] w-[430px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_38%,rgba(32,32,35,0.05),rgba(32,32,35,0.01)_45%,transparent_62%)]" />
      <div className="pointer-events-none absolute top-28 left-[13%] h-52 w-52 rounded-full bg-[#ff544e]/25 blur-3xl" />
      <div className="pointer-events-none absolute top-20 right-[10%] h-56 w-56 rounded-full bg-[#8bd1cf]/35 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 text-center lg:px-0">
        <motion.div {...reveal} className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-4 py-2 text-sm font-medium text-[#202023] shadow-sm">
          <span className="text-neutral-500">Backed by</span>
          <span className="font-semibold">a16z speedrun</span>
        </motion.div>
        <motion.h1 {...reveal} transition={{ ...reveal.transition, delay: 0.05 }} className="mx-auto max-w-5xl text-[42px] leading-[1.08] font-semibold tracking-tight text-[#202023] sm:text-5xl md:text-6xl lg:text-7xl">
          Agents that power your <span className="hero-gradient">revenue</span>
        </motion.h1>
        <motion.p {...reveal} transition={{ ...reveal.transition, delay: 0.1 }} className="mx-auto mt-6 max-w-3xl text-base leading-7 text-[#5a6168] md:text-lg">
          Deploy human-sounding omnichannel agents across WhatsApp, email, SMS, phone calls and Instagram to qualify leads and close more revenue.
        </motion.p>
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.15 }} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a className="gradient-cta group px-6 py-3" href="#contacto">
            Book a demo
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
          <span className="text-sm text-neutral-500">and live the nexor experience</span>
        </motion.div>
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.22 }} className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 shadow-[0_18px_50px_rgba(10,10,11,0.14)]">
          <video
            className="aspect-video w-full object-cover"
            src={asset("/assets/nexor-animation-en-tD-YMlK-.mp4")}
            poster={asset("/assets/nexor-animation-en-poster-0bFg6LW6.jpg")}
            autoPlay
            muted
            loop
            playsInline
          />
          <button className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-[#202023] shadow backdrop-blur">
            <Play className="h-3.5 w-3.5 fill-current" /> Full screen
          </button>
        </motion.div>
        <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.28 }} className="mt-12">
          <p className="mb-5 text-sm font-medium text-neutral-400">Trusted by</p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="marquee flex w-max items-center gap-12 py-3">
              {[...logoAssets, ...logoAssets].map((logo, index) => (
                <img key={`${logo}-${index}`} src={asset(logo)} alt="Client logo" className="h-7 max-w-36 object-contain grayscale opacity-40" />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InboundOutbound() {
  return (
    <section id="inbound-outbound" className="bg-white py-12 md:py-14">
      <div className="mx-auto max-w-6xl px-5 lg:px-0">
        <motion.h2 {...reveal} className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-[#202023] md:text-5xl">
          Inbound and Outbound, whatever you need.
        </motion.h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <motion.div {...reveal} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-neutral-400">
            <div className="rounded-2xl bg-[#faf9f6] p-4">
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-neutral-500">
                <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" /></span>
                Leads coming in · live
              </div>
              <div className="space-y-2">
                {inboundRows.map(([channel, name, time]) => (
                  <div key={name} className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm">
                    <span className="flex items-center gap-2 font-medium text-[#202023]">{channelIcon(channel)} {channel} · {name}</span>
                    <span className="font-mono text-xs text-neutral-500">{time}</span>
                  </div>
                ))}
              </div>
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-[#202023]">Inbound</h3>
            <p className="mt-3 text-[15px] leading-7 text-[#5a6168]">Every lead that enters your funnel gets a reply in under 60 seconds, and the agent stays on it until they convert or say no.</p>
            <div className="mt-6 flex items-end gap-3"><strong className="text-5xl font-semibold tracking-tight">100%</strong><span className="pb-1 text-sm text-neutral-500">of your leads contacted, not abandoned.</span></div>
          </motion.div>
          <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:border-neutral-400">
            <div className="rounded-2xl bg-[#faf9f6] p-4">
              <div className="mb-4 flex items-center justify-between text-sm font-medium text-neutral-500">
                <span>Working your lead base</span><span className="font-mono text-xs">1,240 leads</span>
              </div>
              <div className="space-y-2">
                {outboundRows.map(([name, status]) => (
                  <div key={name} className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm">
                    <span className="font-medium text-[#202023]">{name}</span>
                    <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600">{status}</span>
                  </div>
                ))}
              </div>
            </div>
            <h3 className="mt-6 text-2xl font-semibold text-[#202023]">Outbound</h3>
            <p className="mt-3 text-[15px] leading-7 text-[#5a6168]">Your lead base worked around the clock: the agent qualifies live and books only when the meeting is worth it.</p>
            <div className="mt-6 flex items-end gap-3"><strong className="text-5xl font-semibold tracking-tight">3.1x</strong><span className="pb-1 text-sm text-neutral-500">more qualified demos than a human SDR.</span></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function channelIcon(channel: string) {
  const className = "h-4 w-4 text-neutral-500";
  if (channel === "Call") return <Phone className={className} />;
  if (channel === "WhatsApp") return <MessageCircle className={className} />;
  if (channel === "Email") return <Mail className={className} />;
  return <Sparkles className={className} />;
}

function Bento() {
  const cards = [
    ["Every channel, one API call", "Call, WhatsApp, email and Instagram, all triggered from the same request. Ship omnichannel sales without owning a single integration.", "lg:col-span-3"],
    ["Replies before the lead cools", "Every conversation answered in seconds and kept alive until it closes or the prospect says no.", "lg:col-span-3"],
    ["Audits every call it makes", "A second model reviews every conversation and rewrites the agent's playbook, so quality scales with volume.", "lg:col-span-2"],
    ["Drops into your stack", "HubSpot, Salesforce, Pipedrive, Zoho, Kommo and hundreds more. Nexor AI plugs into whatever your customers already run.", "lg:col-span-2"],
    ["Books straight into the calendar", "Qualifies the prospect in real time and drops the meeting on your team's calendar. No manual handoff.", "lg:col-span-2"],
    ["Wakes up dead pipeline", "Reopens cold leads and abandoned threads automatically, and hands you back a warm one.", "lg:col-span-6"],
  ];

  return (
    <section id="bento" className="bg-[#f4f3ef] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-0">
        <motion.h2 {...reveal} className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-[#202023] md:text-5xl">
          Every channel, connected to your agents.
        </motion.h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          {cards.map(([title, body, span], index) => (
            <motion.article {...reveal} transition={{ ...reveal.transition, delay: index * 0.04 }} key={title} className={`${span} rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm`}>
              <div className="mb-5 min-h-40 rounded-2xl bg-[#faf9f6] p-4">{bentoVisual(index)}</div>
              <h3 className="text-xl font-semibold text-[#202023]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5a6168]">{body}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function bentoVisual(index: number) {
  if (index === 0) {
    return <div className="space-y-3 text-sm"><div className="ml-auto max-w-[80%] rounded-2xl bg-white p-3 shadow-sm">Hi, is the annual plan still discounted this month?</div><div className="max-w-[86%] rounded-2xl bg-[#202023] p-3 text-white">Yes, and I can lock that rate for your team right now. Want me to send the invoice?</div><span className="font-mono text-xs text-neutral-500">Replied in 9s</span></div>;
  }
  if (index === 2) {
    return <div className="flex h-full flex-col justify-center gap-3 text-sm"><span className="pill"><Check className="h-4 w-4" />Call reviewed</span><span className="pill"><Check className="h-4 w-4" />WhatsApp reviewed</span><span className="pill"><Sparkles className="h-4 w-4" />Playbook updated</span></div>;
  }
  if (index === 3) {
    return <div className="flex h-full items-center justify-center gap-4"><img src={asset("/nexor-isotipo.png")} alt="Nexor" className="h-12 w-12 rounded-2xl" />{["/assets/salesforce-BHuAY3ci.svg", "/assets/pipedrive-Bq3-rqmA.svg", "/assets/kommo-B_xbjqbj.svg", "/assets/ghl-DDq-pcFf.webp"].map((logo) => <img key={logo} src={asset(logo)} alt="Integration" className="h-8 w-8 rounded-full object-contain" />)}</div>;
  }
  if (index === 4) {
    return <div className="mx-auto flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white shadow-sm"><CalendarDays className="mb-2 h-6 w-6" /><span className="font-mono text-lg">14:30</span></div>;
  }
  return <div className="flex h-full items-center justify-center"><Bot className="h-14 w-14 text-[#202023]" /></div>;
}

function Integrations() {
  return (
    <section id="integrations" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-0">
        <motion.h2 {...reveal} className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-[#202023] md:text-5xl">
          Plugs into everything you already use.
        </motion.h2>
        <motion.div {...reveal} className="relative mt-14 grid gap-6 rounded-2xl border border-neutral-200 bg-[#faf9f6] p-5 md:grid-cols-[1fr_auto_1fr] md:p-8">
          <div className="grid grid-cols-2 gap-3 self-center">
            {["Your CRM", "ERP", "Database", "Spreadsheets", "Billing", "Internal systems"].map((label) => <span key={label} className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium shadow-sm">{label}</span>)}
          </div>
          <div className="relative flex items-center justify-center py-6">
            <div className="beam absolute hidden h-px w-56 md:block" />
            <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-[2rem] border border-neutral-200 bg-white shadow-lg">
              <img src={asset("/favicon-192.png")} alt="Nexor" className="h-11 w-11" />
              <span className="mt-2 text-sm font-semibold">Nexor AI</span>
              <span className="font-mono text-[11px] text-neutral-500">API · Webhooks</span>
            </div>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between text-sm"><span className="font-semibold">Webhooks</span><span className="text-neutral-500">live</span></div>
            <div className="space-y-2">{integrationEvents.map(([event, target]) => <div key={event} className="flex items-center justify-between rounded-xl bg-[#faf9f6] px-3 py-2 text-sm"><span className="font-mono">{event}</span><span className="text-neutral-500">{target}</span></div>)}</div>
          </div>
        </motion.div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {["A webhook for every event", "An endpoint for everything", "Sync in both directions"].map((title, index) => (
            <motion.div {...reveal} transition={{ ...reveal.transition, delay: index * 0.05 }} key={title} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
              <Workflow className="mb-4 h-6 w-6" />
              <h3 className="font-semibold text-[#202023]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#5a6168]">{integrationCopy[index]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const integrationCopy = [
  "New lead, answered call, booked meeting, confirmed payment: every event fires the instant it happens, straight to wherever you point it.",
  "Everything the agents do, you can also trigger by API: create leads, query conversations, move stages, pull reports.",
  "Nexor AI writes to your stack and reads from it. Nobody copies data by hand and nothing goes stale.",
];

function Offering() {
  return (
    <section id="offering" className="bg-[#faf8f4] py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-0">
        <motion.h2 {...reveal} className="mx-auto max-w-4xl text-center text-3xl font-semibold tracking-tight text-[#202023] md:text-5xl">
          We implement our agents, or you build them yourself.
        </motion.h2>
        <div className="mt-12 grid gap-5 md:grid-cols-[1.08fr_0.92fr]">
          <motion.article {...reveal} className="rounded-2xl bg-[#202023] p-6 text-white md:p-8">
            <span className="text-sm text-white/55">For everyone else</span>
            <div className="my-8 grid gap-3 sm:grid-cols-3">{["Agent implemented", "Live in production", "Iterating weekly"].map((item) => <span key={item} className="rounded-xl bg-white/8 px-3 py-3 text-sm">{item}</span>)}</div>
            <h3 className="text-3xl font-semibold tracking-tight">Discover our ready-to-use agents</h3>
            <p className="mt-4 leading-7 text-white/65">No technical team, no problem. We implement our ready to use agents in your company, the platform keeps improving them, and we stay on as your support team for as long as you run them.</p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">{["Ready to use agents, implemented by our team", "Live in 2 to 3 weeks", "We keep iterating them for you"].map((item) => <li key={item} className="flex gap-2"><Check className="h-5 w-5 text-[#8bd1cf]" />{item}</li>)}</ul>
            <a href="#bento" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#202023]">Meet the agents <ChevronRight className="h-4 w-4" /></a>
          </motion.article>
          <motion.article {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
            <span className="text-sm text-neutral-500">For technical teams</span>
            <div className="my-8 rounded-2xl bg-[#202023] p-5 font-mono text-sm leading-8 text-[#8bd1cf]"><p>$ npm i @getnexorai/sdk</p><p>$ nexor mcp connect</p><p className="text-white">✓ agent ready · POST /leads 201</p></div>
            <h3 className="text-3xl font-semibold tracking-tight text-[#202023]">Wire it in with the API and MCP</h3>
            <p className="mt-4 leading-7 text-[#5a6168]">Ship agentic sales without waiting on a roadmap. Full access to the API and MCP, the exact engine every Nexor AI agent runs on, live the same week you start.</p>
            <ul className="mt-6 space-y-3 text-sm text-[#202023]">{["Full access to the API and the MCP", "Docs at docs.getnexor.ai", "The same engine behind every Nexor AI agent"].map((item) => <li key={item} className="flex gap-2"><Check className="h-5 w-5" />{item}</li>)}</ul>
            <div className="mt-8 flex flex-wrap items-center gap-4"><a href="#integrations" className="inline-flex items-center gap-2 rounded-full bg-[#202023] px-5 py-3 text-sm font-semibold text-white">See the docs <ChevronRight className="h-4 w-4" /></a><a href="#integrations" className="text-sm font-medium text-neutral-500">MCP server</a></div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contacto" className="bg-white py-16 md:py-24">
      <motion.div {...reveal} className="mx-auto max-w-6xl px-5 lg:px-0">
        <div className="rounded-2xl bg-[#f4f3ef] px-6 py-14 text-center md:px-12">
          <h2 className="text-3xl font-semibold tracking-tight text-[#202023] md:text-5xl">Your leads deserve an answer.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#5a6168]">Talk to Sophie now. She answers right away and shows you how Nexor AI would work on your business.</p>
          <a className="gradient-cta mt-8 inline-flex px-6 py-3" href="#top">Book a demo <ArrowRight className="h-4 w-4" /></a>
        </div>
      </motion.div>
    </section>
  );
}

function Proof() {
  return (
    <section id="proof" className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 lg:px-0">
        <motion.div {...reveal} className="rounded-2xl border border-neutral-200 p-6"><p className="text-sm text-neutral-500">Clients operating in</p><div className="mt-5 flex flex-wrap gap-3 text-3xl"><span title="Chile">🇨🇱</span><span title="United Arab Emirates">🇦🇪</span><span title="Colombia">🇨🇴</span><span title="Peru">🇵🇪</span></div></motion.div>
        <motion.div {...reveal} className="rounded-2xl border border-neutral-200 p-6"><p className="text-sm text-neutral-500">Featured in</p><div className="mt-5 flex flex-wrap gap-4 text-xl font-semibold text-[#202023]"><span>Forbes</span><span>Diario Financiero</span><span>ADN Radio</span></div></motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#202023] pt-16 pb-10 text-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-0">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div><img src={asset("/assets/nexor-logo-white-BRJSnEIq.png")} alt="Nexor AI" className="h-7 w-auto" /><div className="mt-6 inline-flex rounded-full border border-white/10 p-1 text-xs"><span className="rounded-full bg-white px-3 py-1 text-[#202023]">EN</span><span className="px-3 py-1 text-white/60">ES</span></div><p className="mt-6 max-w-xs text-sm leading-6 text-white/55">24/7 sales agent. Call, WhatsApp, email, Instagram & more.</p></div>
          <FooterColumn title="Product" links={["Agents", "Pricing"]} />
          <FooterColumn title="Company" links={["Partners"]} />
          <FooterColumn title="Legal" links={["Privacy", "Terms", "Data Processing"]} />
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row"><span>© 2026 Nexor AI, Inc. · San Francisco, California, USA</span><span className="font-mono tracking-[0.2em]">BUILT IN SF</span></div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return <div><h3 className="text-sm font-semibold">{title}</h3><div className="mt-4 flex flex-col gap-3 text-sm text-white/55">{links.map((link) => <a key={link} href="#top" className="hover:text-white">{link}</a>)}</div></div>;
}

function SophieChatbot() {
  const [open, setOpen] = useState(true);

  return (
    <div className="fixed right-4 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open ? (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="w-[calc(100vw-2rem)] max-w-[380px] overflow-hidden rounded-[28px] border border-neutral-200 bg-white shadow-[0_24px_70px_rgba(10,10,11,0.22)]"
        >
          <div className="relative overflow-hidden bg-[#202023] px-5 pt-5 pb-4 text-white">
            <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#8bd1cf]/30 blur-2xl" />
            <div className="absolute -bottom-14 -left-10 h-32 w-32 rounded-full bg-[#ee797e]/30 blur-2xl" />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white">
                  <img src={asset("/favicon-192.png")} alt="Sophie" className="h-7 w-7" />
                  <span className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#202023] bg-[#8bd1cf]" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Sophie from Nexor AI</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/55">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8bd1cf]" />
                    Answers right away
                  </p>
                </div>
              </div>
              <button
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="rounded-full bg-white/10 p-2 text-white/70 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3 bg-[#faf9f6] px-4 py-5">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="max-w-[86%] rounded-2xl rounded-bl-sm border border-neutral-200 bg-white px-4 py-3 text-sm leading-6 text-[#202023] shadow-sm">
              Hi, I&apos;m Sophie. Want to see how Nexor AI would answer and qualify your leads?
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-[#202023] px-4 py-3 text-sm leading-6 text-white shadow-sm">
              Yes, show me how it works for my sales team.
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }} className="max-w-[88%] rounded-2xl rounded-bl-sm border border-neutral-200 bg-white px-4 py-3 text-sm leading-6 text-[#202023] shadow-sm">
              Perfect. I can ask a few questions, detect fit, and book a qualified demo in your calendar.
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }} className="flex items-center gap-1.5 pl-2 text-xs text-neutral-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#8bd1cf]" />
              Sophie is typing
            </motion.div>
          </div>

          <div className="border-t border-neutral-200 bg-white p-3">
            <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-[#fafafa] p-1.5 pl-4 shadow-inner">
              <input
                aria-label="Chat message"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#202023] placeholder:text-neutral-400 focus:outline-none"
                placeholder="Ask Sophie anything..."
                readOnly
              />
              <button className="rounded-full p-2 text-neutral-400" aria-label="Voice message">
                <Mic className="h-4 w-4" />
              </button>
              <button className="gradient-cta h-9 w-9 p-0" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-neutral-400">Visual demo only · no message is sent</p>
          </div>
        </motion.aside>
      ) : null}

      <button
        onClick={() => setOpen((value) => !value)}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#202023] text-white shadow-[0_14px_34px_rgba(10,10,11,0.25)] transition hover:scale-105"
        aria-label={open ? "Hide Sophie chat" : "Open Sophie chat"}
      >
        <span className="absolute inset-0 rounded-full bg-[#8bd1cf]/30 animate-ping" />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-[#202023]">
          {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-6 w-6" />}
        </span>
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#202023]">
      <Header />
      <Hero />
      <InboundOutbound />
      <Bento />
      <Integrations />
      <Offering />
      <FinalCta />
      <Proof />
      <Footer />
      <SophieChatbot />
      <div className="bottom-frost" />
    </main>
  );
}
