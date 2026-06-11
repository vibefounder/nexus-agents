"use client";

import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

type IconProps = {
  className?: string;
};

function IconShell({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const ArrowUpRight = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M7 17 17 7" />
    <path d="M9 7h8v8" />
  </IconShell>
);
const ChevronRight = (props: IconProps) => (
  <IconShell {...props}>
    <path d="m9 18 6-6-6-6" />
  </IconShell>
);
const Check = (props: IconProps) => (
  <IconShell {...props}>
    <path d="m5 12 4 4L19 6" />
  </IconShell>
);
const CircleDot = (props: IconProps) => (
  <IconShell {...props}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
  </IconShell>
);
const Network = (props: IconProps) => (
  <IconShell {...props}>
    <circle cx="6" cy="6" r="2" />
    <circle cx="18" cy="7" r="2" />
    <circle cx="12" cy="18" r="2" />
    <path d="m8 7 8 0" />
    <path d="m7 8 4 8" />
    <path d="m17 9-4 7" />
  </IconShell>
);
const Building2 = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M4 21V5l8-2 8 2v16" />
    <path d="M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1" />
  </IconShell>
);
const BrainCircuit = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M8 7a4 4 0 0 1 8 0v10a4 4 0 0 1-8 0z" />
    <path d="M8 10H5m11 0h3M8 14H5m11 0h3M12 3v18" />
  </IconShell>
);
const Sparkles = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M12 3 14.5 9 21 12l-6.5 3L12 21l-2.5-6L3 12l6.5-3z" />
  </IconShell>
);
const BadgeCheck = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M12 3 6 5v6c0 4 2.5 7.5 6 10 3.5-2.5 6-6 6-10V5z" />
    <path d="m8.5 12 2.2 2.2 4.8-5" />
  </IconShell>
);
const Zap = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M13 2 4 14h7l-1 8 10-13h-7z" />
  </IconShell>
);
const ShieldCheck = BadgeCheck;
const Fingerprint = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M7 12a5 5 0 0 1 10 0c0 4-2 6-5 8" />
    <path d="M9 12a3 3 0 0 1 6 0c0 2.5-1 4-3 5.5" />
    <path d="M5 12a7 7 0 0 1 14 0" />
  </IconShell>
);
const Database = (props: IconProps) => (
  <IconShell {...props}>
    <ellipse cx="12" cy="5" rx="7" ry="3" />
    <path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5" />
    <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
  </IconShell>
);
const BarChart3 = (props: IconProps) => (
  <IconShell {...props}>
    <path d="M5 20V10M12 20V4M19 20v-7" />
  </IconShell>
);
const LockKeyhole = (props: IconProps) => (
  <IconShell {...props}>
    <rect x="5" y="10" width="14" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    <path d="M12 14v2" />
  </IconShell>
);

const departments = [
  { name: "Sales", agents: "1,247", x: 68, y: 42, color: "#d4b679" },
  { name: "Marketing", agents: "2,184", x: 83, y: 50, color: "#f1d7a2" },
  { name: "Finance", agents: "1,537", x: 52, y: 62, color: "#7aa2ff" },
  { name: "Operations", agents: "2,902", x: 72, y: 74, color: "#bed7ad" },
  { name: "Engineering", agents: "4,876", x: 61, y: 31, color: "#86efff" },
  { name: "Support", agents: "892", x: 91, y: 68, color: "#ffffff" }
];

const ecosystem = [
  { title: "Growth", items: ["SEO Analyst", "Lifecycle Agent"], angle: 24 },
  { title: "Data", items: ["BI Analyst", "Warehouse Agent"], angle: 84 },
  { title: "Finance", items: ["FP&A Analyst", "AP Associate"], angle: 146 },
  { title: "People", items: ["HR Coordinator", "Recruiter"], angle: 214 },
  { title: "Product", items: ["UX Researcher", "QA Agent"], angle: 282 }
];

const workflow = [
  ["Intake", "A request lands from a human or system."],
  ["Plan", "Agents split goals into a dynamic plan."],
  ["Execute", "Specialists collaborate across tools."],
  ["Review", "Outputs are validated with policy and memory."],
  ["Deliver", "Work ships back to the business."]
];

const caseStudies = [
  ["SCALER", "60%", "faster campaign execution with AI growth agents"],
  ["RAMP", "$4.2M", "annual savings across finance operations"],
  ["PERPLEXITY", "35%", "improvement in customer resolution time"]
];

const pricing = [
  ["Launch", "$12k", "For teams deploying their first AI workforce.", ["10 agent seats", "Core memory layer", "Human approval flows"]],
  ["Scale", "$48k", "For operators automating entire departments.", ["Unlimited workflows", "Advanced orchestration", "Priority deployment"]],
  ["Enterprise", "Custom", "For global companies hiring AI at scale.", ["Private cloud options", "Compliance controls", "Dedicated solutions team"]]
];

const trust = [
  ["Security First", "SOC 2 Type II, ISO 27001, encryption in transit and at rest.", ShieldCheck],
  ["Access Control", "SSO, SCIM, role-based permissions, and least privilege.", Fingerprint],
  ["Data Governance", "Retention policies, audit trails, and scoped memory.", Database],
  ["Monitoring", "Real-time observability, traceability, and review queues.", BarChart3],
  ["Compliance Ready", "GDPR, HIPAA, and industry-specific support.", LockKeyhole]
];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export default function Home() {
  const [activeDepartment, setActiveDepartment] = useState(departments[0]);
  const heroRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".reveal",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.08
        }
      );
      gsap.fromTo(
        ".workflow-step",
        { y: 22, opacity: 0.54 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.4
        }
      );
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <main className="grain min-h-screen bg-ink text-platinum">
      <Header />
      <section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden border-b hairline px-5 pt-24 sm:px-8 lg:px-14"
      >
        <div className="absolute inset-0">
          <WorkforceConstellation active={activeDepartment.name} />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-[1500px] flex-col justify-between pb-12">
          <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
            <div className="max-w-4xl pt-10 lg:pt-20">
              <div className="reveal mb-9 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.42em] text-amber">
                <span>NEXUS AGENTS</span>
                <span className="h-px w-28 bg-amber/35" />
              </div>
              <h1 className="reveal max-w-4xl font-sans text-[clamp(4.7rem,12vw,12.5rem)] font-medium leading-[0.86] tracking-normal text-[#f3eee4]">
                The Autonomous Workforce.
              </h1>
              <p className="reveal mt-8 max-w-xl text-lg leading-8 text-white/70 sm:text-xl">
                Build the future where every company can hire AI employees.
              </p>
              <div className="reveal mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="group inline-flex h-14 items-center justify-center gap-3 rounded-md bg-[#f3d59c] px-7 text-sm font-semibold text-black transition hover:bg-[#ffe7b4]"
                >
                  Request access
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#platform"
                  className="inline-flex h-14 items-center justify-center gap-3 px-2 text-sm font-medium text-white/80 transition hover:text-white"
                >
                  Explore platform
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20">
                    <ChevronRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>

            <div className="reveal relative min-h-[520px] lg:min-h-[720px]">
              <div className="absolute right-0 top-4 rounded-md border border-white/12 bg-black/25 px-5 py-4 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">
                  Agents online
                </p>
                <p className="mt-2 text-3xl font-light">12,746</p>
                <p className="mt-1 flex items-center gap-2 text-xs text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Active
                </p>
              </div>
              {departments.map((department) => (
                <button
                  key={department.name}
                  type="button"
                  onMouseEnter={() => setActiveDepartment(department)}
                  onFocus={() => setActiveDepartment(department)}
                  className="absolute hidden border-l border-white/60 pl-3 text-left transition hover:scale-105 lg:block"
                  style={{ left: `${department.x}%`, top: `${department.y}%` }}
                >
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.35em] text-white">
                    {department.name}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.22em] text-white/50">
                    {department.agents} agents
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-12 border-t hairline pt-8">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-sm text-[10px] uppercase tracking-[0.4em] text-white/45">
                Trusted by innovative companies worldwide
              </p>
              <div className="grid flex-1 grid-cols-2 gap-5 text-[11px] uppercase tracking-[0.3em] text-white/42 sm:grid-cols-3 lg:grid-cols-6">
                {["LATTICE", "PIVOT", "VERIDIAN", "NORTHRIDGE", "COVALENT", "ALTURA"].map((logo) => (
                  <span key={logo}>{logo}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand />
      <PlatformSection />
      <EcosystemSection />
      <WorkflowSection />
      <CaseStudiesSection />
      <PricingSection />
      <EnterpriseSection />
      <ContactSection />
    </main>
  );
}

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/35 px-5 backdrop-blur-xl sm:px-8 lg:px-14">
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between">
        <a href="#" className="text-sm font-semibold uppercase tracking-[0.45em] text-white">
          NEXUS AGENTS
        </a>
        <nav className="hidden items-center gap-10 text-xs text-white/58 lg:flex">
          {[
            ["Platform", "#platform"],
            ["Ecosystem", "#ecosystem"],
            ["Workflows", "#workflows"],
            ["Pricing", "#pricing"],
            ["Enterprise", "#enterprise"],
            ["Contact", "#contact"]
          ].map(([item, href]) => (
            <a key={item} href={href} className="transition hover:text-white">
              {item}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="group inline-flex h-11 items-center gap-3 rounded-md border border-white/28 px-5 text-xs font-medium text-white transition hover:border-amber hover:text-amber"
        >
          Request Access
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  );
}

function WorkforceConstellation({ active }: { active: string }) {
  const nodes = useMemo(
    () =>
      Array.from({ length: 190 }, (_, index) => {
        const cluster = departments[index % departments.length];
        const spread = 14 + ((index * 7) % 18);
        const angle = (index * 137.5 * Math.PI) / 180;
        const radius = ((index * 19) % spread) + 2;
        return {
          id: index,
          x: cluster.x + Math.cos(angle) * radius,
          y: cluster.y + Math.sin(angle) * radius,
          size: 1 + ((index * 11) % 4),
          color: cluster.color,
          delay: (index % 16) * 0.18,
          cluster: cluster.name
        };
      }),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-y-0 right-[-8%] w-[82%] opacity-95">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f8e4b7" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f8e4b7" stopOpacity="0" />
            </radialGradient>
          </defs>
          {departments.map((department) => (
            <g key={department.name}>
              <path
                d={`M 47 55 C ${department.x - 20} ${department.y - 16}, ${department.x - 7} ${department.y - 4}, ${department.x} ${department.y}`}
                fill="none"
                stroke={department.color}
                strokeOpacity={active === department.name ? 0.58 : 0.22}
                strokeWidth={active === department.name ? 0.18 : 0.08}
                strokeDasharray="3 4"
                style={{ animation: "pulse-line 7s linear infinite" }}
              />
              <circle cx={department.x} cy={department.y} r="5.5" fill="url(#nodeGlow)" opacity={active === department.name ? 0.95 : 0.38} />
            </g>
          ))}
          {nodes.map((node) => (
            <circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={node.size / 7}
              fill={node.color}
              opacity={active === node.cluster ? 0.95 : 0.36}
              style={{
                animation: `soft-float ${4 + (node.id % 6)}s ease-in-out ${node.delay}s infinite`
              }}
            />
          ))}
          <circle cx="47" cy="55" r="7" fill="none" stroke="#d4b679" strokeOpacity="0.4" strokeWidth="0.12" />
          <circle cx="47" cy="55" r="2.6" fill="#0b0b0d" stroke="#d4b679" strokeWidth="0.2" />
        </svg>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_46%,transparent_0,rgba(5,5,6,.15)_32%,rgba(5,5,6,.78)_76%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050506] via-[#050506]/55 to-transparent" />
    </div>
  );
}

function StatsBand() {
  const stats = [
    ["12.7K+", "AI agents deployed"],
    ["320+", "enterprise customers"],
    ["98.6%", "task success rate"],
    ["4.2M+", "hours automated"],
    ["$2.8B+", "value delivered"]
  ];

  return (
    <section className="border-b hairline px-5 py-12 sm:px-8 lg:px-14">
      <div className="mx-auto grid max-w-[1500px] gap-8 md:grid-cols-5">
        {stats.map(([value, label]) => (
          <div key={label} className="border-l border-white/12 pl-6">
            <p className="text-4xl font-light text-[#f3d59c]">{value}</p>
            <p className="mt-4 text-[10px] uppercase tracking-[0.32em] text-white/45">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlatformSection() {
  return (
    <section id="platform" className="border-b hairline px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="01" label="The Nexus Platform" />
        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <h2 className="max-w-2xl font-sans text-[clamp(3.2rem,6vw,7rem)] font-medium leading-[0.98] tracking-normal">
              An AI workforce that works for you.
            </h2>
            <p className="mt-8 max-w-md text-base leading-8 text-white/62">
              Recruit, train, and deploy AI employees across your organization with precision, safety, and compounding memory.
            </p>
            <a href="#ecosystem" className="mt-8 inline-flex items-center gap-3 text-sm text-amber">
              Explore the platform <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <WorkforceConsole />
        </div>
      </div>
    </section>
  );
}

function WorkforceConsole() {
  return (
    <div className="relative overflow-hidden rounded-md border border-white/14 bg-white/[0.035] p-4 shadow-2xl shadow-black/40">
      <div className="grid gap-4 xl:grid-cols-[0.34fr_1fr_0.36fr]">
        <div className="space-y-4">
          <Panel title="Workforce overview">
            <p className="text-4xl font-light">12,746</p>
            <p className="mt-1 text-xs text-emerald-300">+12.4% active today</p>
            <div className="mt-6 space-y-3">
              {departments.slice(0, 5).map((department) => (
                <div key={department.name} className="flex items-center justify-between text-xs text-white/58">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: department.color }} />
                    {department.name}
                  </span>
                  <span>{department.agents}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Tasks completed">
            <p className="text-4xl font-light">2.4M</p>
            <div className="mt-7 flex h-20 items-end gap-1.5">
              {Array.from({ length: 20 }, (_, i) => (
                <span
                  key={i}
                  className="w-full rounded-sm bg-amber/70"
                  style={{ height: `${18 + ((i * 17) % 58)}%` }}
                />
              ))}
            </div>
          </Panel>
        </div>
        <div className="relative min-h-[470px] overflow-hidden rounded-md border border-white/10 bg-black/35">
          <WorkforceConstellation active="Engineering" />
          <div className="absolute left-5 top-5 flex items-center gap-3 rounded-md border border-white/12 bg-black/40 px-4 py-2 text-xs text-white/65 backdrop-blur">
            All departments <ChevronRight className="h-3.5 w-3.5 rotate-90" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap justify-center gap-3 text-[10px] uppercase tracking-[0.24em] text-white/44">
            <span>Departments</span>
            <span>Roles</span>
            <span>Skills</span>
            <span>Goals</span>
            <span>Guardrails</span>
          </div>
        </div>
        <div className="space-y-4">
          <Panel title="Agent health">
            <p className="text-5xl font-light">98.6%</p>
            <p className="mt-1 text-xs text-emerald-300">+2.1% success rate</p>
            <svg viewBox="0 0 160 60" className="mt-7 h-20 w-full">
              <polyline
                points="0,46 14,34 28,42 42,29 56,37 70,22 84,31 98,20 112,27 126,15 140,19 160,8"
                fill="none"
                stroke="#6ee7a8"
                strokeWidth="2"
              />
            </svg>
          </Panel>
          <Panel title="Top agents">
            {["Sage", "Atlas", "Nova", "Lumen", "Echo"].map((name, i) => (
              <div key={name} className="flex items-center justify-between border-t border-white/10 py-3 text-xs">
                <span className="flex items-center gap-2 text-white/70">
                  <CircleDot className="h-3.5 w-3.5 text-amber" />
                  {name}
                </span>
                <span className="text-white/45">{(98.9 - i * 0.2).toFixed(1)}%</span>
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-white/10 bg-black/42 p-5">
      <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-white/42">{title}</p>
      {children}
    </div>
  );
}

function EcosystemSection() {
  return (
    <section id="ecosystem" className="border-b hairline px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="02" label="Agent ecosystem map" />
        <div className="grid items-center gap-12 lg:grid-cols-[0.52fr_1.48fr]">
          <div>
            <h2 className="font-display text-[clamp(3.8rem,7vw,8rem)] font-medium leading-[0.88]">
              Agent ecosystem map.
            </h2>
            <p className="mt-8 max-w-sm text-base leading-8 text-white/62">
              A growing network of specialized AI employees that collaborate across your business.
            </p>
          </div>
          <div className="relative min-h-[620px]">
            <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber/30 bg-black/70 shadow-[0_0_80px_rgba(212,182,121,.24)]">
              <div className="grid h-full place-items-center font-display text-7xl">N</div>
            </div>
            {[180, 320, 460].map((size) => (
              <div
                key={size}
                className="absolute left-1/2 top-1/2 rounded-full border border-dashed border-white/13"
                style={{
                  width: size,
                  height: size,
                  marginLeft: -size / 2,
                  marginTop: -size / 2,
                  animation: `orbit ${size / 20}s linear infinite`
                }}
              />
            ))}
            {ecosystem.map((group) => (
              <EcosystemNode key={group.title} group={group} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EcosystemNode({ group }: { group: (typeof ecosystem)[number] }) {
  const radius = 270;
  const rad = (group.angle * Math.PI) / 180;
  const x = Math.cos(rad) * radius;
  const y = Math.sin(rad) * radius;
  return (
    <div
      className="absolute left-1/2 top-1/2 w-48 -translate-x-1/2 -translate-y-1/2"
      style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-amber/45 bg-black/70 text-amber shadow-[0_0_35px_rgba(212,182,121,.24)]">
        <Network className="h-5 w-5" />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.32em]">{group.title}</p>
      <div className="mt-3 space-y-2 text-sm text-white/55">
        {group.items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}

function WorkflowSection() {
  return (
    <section id="workflows" className="border-b hairline px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="03" label="Multi-agent workflows" />
        <div className="grid gap-12 lg:grid-cols-[0.48fr_1.52fr]">
          <div>
            <h2 className="font-display text-[clamp(3.5rem,6vw,7rem)] font-medium leading-[0.9]">
              Multi-agent workflows.
            </h2>
            <p className="mt-8 max-w-sm text-base leading-8 text-white/62">
              Agents plan, collaborate, and execute complex work across systems with built-in memory and oversight.
            </p>
          </div>
          <div className="relative pt-12">
            <div className="absolute left-10 right-10 top-[6.5rem] h-px bg-gradient-to-r from-transparent via-amber/70 to-transparent" />
            <div className="grid gap-8 md:grid-cols-5">
              {workflow.map(([title, copy], index) => (
                <div
                  key={title}
                  className="workflow-step relative border-l border-white/14 pl-5"
                >
                  <div
                    className={cn(
                      "mb-8 grid h-24 w-24 place-items-center rounded-full border bg-black text-white shadow-[0_0_50px_rgba(255,255,255,.1)]",
                      index === 2 ? "border-amber/50 text-amber" : "border-white/20"
                    )}
                  >
                    {index === 0 && <Building2 className="h-7 w-7" />}
                    {index === 1 && <BrainCircuit className="h-7 w-7" />}
                    {index === 2 && <Sparkles className="h-8 w-8" />}
                    {index === 3 && <BadgeCheck className="h-7 w-7" />}
                    {index === 4 && <Zap className="h-7 w-7" />}
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-white/42">0{index + 1}</p>
                  <h3 className="mt-3 text-lg">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/52">{copy}</p>
                </div>
              ))}
            </div>
            <p className="mt-12 text-center text-xs text-white/45">
              Memory updates. Learnings compound. Guardrails travel with every action.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudiesSection() {
  return (
    <section id="solutions" className="border-b hairline px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="04" label="Case studies" />
        <div className="grid gap-12 lg:grid-cols-[0.42fr_1.58fr]">
          <div>
            <h2 className="font-display text-[clamp(3.2rem,5.8vw,6.5rem)] font-medium leading-[0.92]">
              Real work. Real impact.
            </h2>
            <a href="#contact" className="mt-8 inline-flex items-center gap-3 text-sm text-amber">
              View all stories <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {caseStudies.map(([company, metric, copy], index) => (
              <article
                key={company}
                className="group relative min-h-[320px] overflow-hidden rounded-md border border-white/12 bg-white/[0.035] p-7"
              >
                <div className="absolute inset-0 opacity-50 transition group-hover:opacity-80">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `repeating-linear-gradient(${35 + index * 28}deg, rgba(255,255,255,.08) 0 1px, transparent 1px 16px)`
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                </div>
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <p className="text-lg font-semibold uppercase tracking-[0.12em]">{company}</p>
                  <div>
                    <p className="font-display text-6xl font-medium">{metric}</p>
                    <p className="mt-4 text-sm leading-7 text-white/62">{copy}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section id="pricing" className="border-b hairline px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="05" label="Pricing" />
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl font-display text-[clamp(3.2rem,5.5vw,6.8rem)] font-medium leading-[0.92]">
            Simple pricing for every stage of growth.
          </h2>
          <p className="max-w-md text-base leading-8 text-white/58">
            Start with one department. Scale to a company-wide autonomous workforce.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {pricing.map(([name, price, copy, features], index) => (
            <article
              key={name as string}
              className={cn(
                "group relative min-h-[460px] overflow-hidden rounded-md border p-7 transition duration-500",
                index === 1
                  ? "border-amber/40 bg-amber/[0.08]"
                  : "border-white/12 bg-white/[0.025] hover:border-white/26"
              )}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/60 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-6">
                    <p className="text-[11px] uppercase tracking-[0.35em] text-white/45">{name}</p>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-amber/70">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-10 font-display text-7xl font-medium leading-none">{price}</p>
                  <p className="mt-6 min-h-16 text-sm leading-7 text-white/58">{copy}</p>
                </div>
                <div>
                  <div className="mt-10 space-y-4 border-t border-white/12 pt-7">
                    {(features as string[]).map((feature) => (
                      <p key={feature} className="flex items-center gap-3 text-sm text-white/68">
                        <Check className="h-4 w-4 text-amber" />
                        {feature}
                      </p>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="mt-10 inline-flex h-12 items-center justify-center gap-3 rounded-md border border-white/18 px-5 text-sm transition hover:border-amber hover:text-amber"
                  >
                    Talk to sales <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnterpriseSection() {
  return (
    <section id="enterprise" className="border-b hairline px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="06" label="Enterprise grade by design" />
        <div className="grid gap-12 lg:grid-cols-[0.43fr_1.57fr]">
          <div>
            <h2 className="font-display text-[clamp(3.2rem,5.7vw,6.6rem)] font-medium leading-[0.9]">
              Enterprise grade by design.
            </h2>
            <p className="mt-8 max-w-sm text-base leading-8 text-white/62">
              Security, compliance, and governance built for the world&apos;s most demanding organizations.
            </p>
          </div>
          <div className="relative overflow-hidden">
            <div className="grid gap-0 border-l border-t border-white/12 md:grid-cols-5">
            {trust.map(([title, copy, Icon]) => (
              <div key={title as string} className="min-h-[310px] border-b border-r border-white/12 p-6">
                <Icon className="h-6 w-6 text-amber" />
                <h3 className="mt-10 text-base">{title as string}</h3>
                <p className="mt-5 text-sm leading-7 text-white/54">{copy as string}</p>
              </div>
            ))}
            </div>
            <svg
              viewBox="0 0 900 130"
              className="pointer-events-none absolute bottom-0 left-0 h-32 w-full text-amber/30"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 95 C120 20 190 120 300 62 C430 -10 500 122 620 54 C740 -10 800 110 900 38"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 9"
                opacity="0.9"
              />
              <path
                d="M0 118 C160 66 238 146 354 92 C480 34 548 136 682 82 C778 42 830 92 900 64"
                fill="none"
                stroke="#4f66ff"
                strokeWidth="1"
                strokeDasharray="2 10"
                opacity="0.35"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1500px]">
        <SectionKicker number="07" label="Contact" />
        <div className="grid gap-12 border-b border-white/12 pb-16 lg:grid-cols-[1.15fr_0.85fr]">
          <h2 className="max-w-4xl font-display text-[clamp(4rem,8vw,9rem)] font-medium leading-[0.86]">
            Let&apos;s build the future together.
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-sm leading-7 text-white/62">
                Get in touch with our team to start your autonomous workforce journey.
              </p>
            </div>
            <div className="space-y-4 text-sm text-white/70">
              <p>hello@nexusagents.ai</p>
              <p>+1 (415) 856-0198</p>
              <a href="mailto:hello@nexusagents.ai" className="inline-flex items-center gap-3 text-amber">
                Book a briefing <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <footer className="flex flex-col gap-6 py-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold uppercase tracking-[0.28em] text-white">NEXUS AGENTS</p>
          <p>© 2026 Nexus Agents, Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy</a>
            <a href="#">Security</a>
            <a href="#">Terms</a>
          </div>
        </footer>
      </div>
    </section>
  );
}

function SectionKicker({ number, label }: { number: string; label: string }) {
  return (
    <div className="mb-12 flex items-center gap-8 border-t border-white/14 pt-5">
      <span className="text-xs text-white/70">{number}</span>
      <span className="text-[10px] uppercase tracking-[0.36em] text-white/45">{label}</span>
    </div>
  );
}
