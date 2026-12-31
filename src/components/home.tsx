import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Download, FileText, Mail, MapPin } from "lucide-react";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import CountUp from "@/components/bits/CountUp";
import LogoLoop from "@/components/bits/LogoLoop";
import Magnet from "@/components/bits/Magnet";
import PillNav from "@/components/bits/PillNav";
import RotatingText from "@/components/bits/RotatingText";
import SpotlightCard from "@/components/bits/SpotlightCard";
import Stack from "@/components/bits/Stack";
import Topography from "@/components/bits/Topography";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { useViewer } from "@/components/viewer";
import {
  ACTIVITIES,
  BOOKS,
  CERTS,
  COLLECTIONS,
  EDUCATION,
  ENTRIES,
  EXPERIENCE,
  ME_AS_AUTHOR,
  MOMENTS,
  NOW,
  PAPERS,
  PROFILE,
  PROJECTS,
  STATS,
  type Paper,
  type Project,
} from "@/data";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { BookCover } from "./book-cover";
import { Reveal } from "./kit";
import { LiveDemo } from "./live-demo";
import { CaseVisual, ContactCard, GithubMark, Logo, useCv } from "./site";
import { TOOLS, type ToolKey } from "./tools";

/*
 * The home page. Pieces marked "React Bits" come from github.com/DavidHDev/react-bits
 * (copied into src/components/bits, licence alongside them).
 */

const NAV_ITEMS = [
  { label: "Work", href: "/#work" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

/** Text Deon still needs to fill in. Shows up loud on purpose so it can't ship by accident. */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-md border border-dashed border-amber-500 bg-amber-400/15 px-1.5 py-0.5 text-[0.95em] text-amber-700 dark:text-amber-300">
      [fill in: {children}]
    </mark>
  );
}

/* ───────── Header: React Bits PillNav, plus GitHub, theme and CV ───────── */

export function NavBar() {
  const { resolvedTheme } = useTheme();
  const openCv = useCv();
  const [active, setActive] = useState<string | undefined>(undefined);

  // Light up the section that's on screen.
  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.href.split("#")[1]);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(`/#${hit.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-4">
      <div className="container-x flex items-center gap-3">
        <div className="pointer-events-auto mr-auto min-w-0">
          <PillNav
            logo={
              <span className="flex size-full items-center justify-center rounded-full bg-foreground text-[0.625rem] font-semibold text-background" data-no-scramble>
                DT
              </span>
            }
            logoAlt="Deon Takyi-Amponsem, home"
            logoHref="/"
            items={NAV_ITEMS}
            activeHref={active}
            theme={resolvedTheme === "dark" ? "dark" : "light"}
            barColor={resolvedTheme === "dark" ? "rgba(24, 24, 27, 0.72)" : "rgba(244, 244, 245, 0.82)"}
            size="md"
            surface="glass"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="dot"
            intro={false}
          />
        </div>
        <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-border bg-background/80 p-1 backdrop-blur">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card-2 hover:text-foreground"
          >
            <GithubMark className="size-[1.125rem]" />
          </a>
          <ThemeToggle variant="circle-blur" start="top-right" className="size-9 rounded-full text-muted-foreground hover:bg-card-2 hover:text-foreground" iconClassName="size-4" />
          <button type="button" onClick={openCv} className="h-9 rounded-full bg-foreground px-4 text-[0.875rem] font-medium text-background transition-opacity hover:opacity-85">
            CV
          </button>
        </div>
      </div>
    </header>
  );
}

/* ───────── Hero: React Bits Topography (contour lines, like a geology map) + RotatingText ───────── */

export function HomeHero() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Topography
          key={dark ? "dark" : "light"}
          color={dark ? "#5eead4" : "#0f766e"}
          lightMode={!dark}
          lineCount={26}
          lineWidth={1}
          opacity={dark ? 0.55 : 0.5}
          speed={0.12}
          glow={0.35}
          fog={0.5}
          tilt={38}
          clickEffect="none"
          hoverEffect="lift"
          intro
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="container-x pt-32 pb-14 sm:pb-20">
        <p className="mb-6 inline-flex items-center gap-2 text-[0.9375rem] text-muted-foreground">
          <MapPin className="size-4" /> {PROFILE.location}
        </p>
        <h1 className="text-display leading-[0.92] tracking-[-0.045em]">Hi, I’m Deon.</h1>
        <p className="mt-6 max-w-[34ch] text-[clamp(1.375rem,1rem+1.4vw,2.125rem)] leading-[1.25] tracking-[-0.02em] text-ink-2">
          I studied petroleum engineering, got way too curious about machine learning, and now I build tools that make sense of rocks, wells and reservoirs.
        </p>

        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-[1.0625rem]">
          <span className="text-muted-foreground">Right now I’m</span>
          <RotatingText
            texts={NOW}
            effect="slide"
            rotationInterval={2600}
            staggerDuration={0.012}
            splitBy="words"
            mainClassName="overflow-hidden rounded-full border border-border bg-card px-3 py-1 font-medium text-foreground"
            elementLevelClassName="pb-0.5"
          />
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="btn">
            See what I’ve built <ArrowDown className="size-4" />
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Mail className="size-4" /> Say hi
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── The quick numbers: React Bits CountUp ───────── */

export function Stats() {
  return (
    <section aria-label="Some numbers" className="container-x">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-background p-6 sm:p-8">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <p className="num text-[clamp(2.25rem,1.6rem+2vw,3.25rem)] leading-none font-medium tracking-[-0.04em] text-foreground">
                <CountUp to={s.value} duration={1.6} suffix={s.suffix} trigger="view" />
              </p>
              <p className="mt-3 max-w-[24ch] text-[0.9375rem] leading-snug text-muted-foreground">{s.label}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ───────── Section shell: a small kicker, a plain title, one line under it ───────── */

function Block({ id, kicker, title, intro, children, className }: { id: string; kicker: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("container-x scroll-mt-24 py-20 sm:py-28", className)}>
      <Reveal className="mb-12 max-w-[46rem]">
        <p className="kicker">{kicker}</p>
        <h2 className="mt-3 section-title">{title}</h2>
        {intro && <p className="mt-4 text-lead leading-relaxed text-ink-2">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}

/** Brand colour for a logo, unless it's so dark it would vanish on the dark theme. */
function brandFill(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255);
  return lum < 60 ? "currentColor" : `#${hex}`;
}

/** Small tool tags with their logos. */
export function ToolChips({ tools, className }: { tools: ToolKey[]; className?: string }) {
  if (!tools.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label={`Tools used: ${tools.map((t) => TOOLS[t].name).join(", ")}`}>
      {tools.map((t) => (
        <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[0.8125rem] text-muted-foreground">
          <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill={brandFill(TOOLS[t].icon.hex)}>
            <path d={TOOLS[t].icon.path} />
          </svg>
          {TOOLS[t].name}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.links) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
      {project.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 font-medium">
          {l.label} <ArrowUpRight className="size-4" />
        </a>
      ))}
    </div>
  );
}

/* ───────── Work: one lead project, then React Bits SpotlightCards ───────── */

export function BuiltSection() {
  const { resolvedTheme } = useTheme();
  const lead = PROJECTS.find((p) => p.id === "reschar")!;
  const rest = PROJECTS.filter((p) => p.id !== "reschar");
  return (
    <Block
      id="work"
      kicker="Work"
      title="Stuff I’ve built"
      intro="Some of it is research software, some of it is me automating office work so nobody has to do it by hand."
    >
      <Reveal as="article" id={`case-${lead.id}`} className="grid scroll-mt-24 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-7">
          <CaseVisual project={lead} />
        </div>
        <div className="min-w-0 lg:col-span-5 lg:pl-6">
          <p className="kicker">The big one · {lead.year}</p>
          <h3 className="mt-2 text-display-s leading-[1] tracking-[-0.03em]">{lead.name}</h3>
          <p className="mt-3 text-lead text-foreground">{lead.tagline}</p>
          <p className="mt-4 max-w-[52ch] text-ink-2">{lead.built}</p>
          <ProjectLinks project={lead} />
          <ToolChips tools={lead.tools} className="mt-6" />
        </div>
      </Reveal>

      <Reveal id="demo" className="mt-16">
        <LiveDemo />
      </Reveal>

      <div className="mt-20 grid gap-5 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06} className="min-w-0">
            <SpotlightCard
              id={`case-${p.id}`}
              theme={resolvedTheme === "dark" ? "dark" : "light"}
              spotlightSize={320}
              intensity={0.12}
              className="flex h-full scroll-mt-24 flex-col rounded-2xl! border border-border p-5! sm:p-6!"
            >
              <CaseVisual project={p} />
              <div className="mt-6 flex flex-1 flex-col px-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-title tracking-[-0.02em]">{p.name}</h3>
                  <span className="kicker shrink-0">
                    {p.year}
                    {p.private ? " · private" : ""}
                  </span>
                </div>
                <p className="mt-1.5 text-[1.0625rem] font-medium text-foreground">{p.tagline}</p>
                {p.outcome && (
                  <p className="mt-4 flex items-baseline gap-3">
                    <span className="num text-[2rem] leading-none font-medium tracking-[-0.03em] text-foreground">{p.outcome.value}</span>
                    <span className="text-[0.9375rem] text-muted-foreground">{p.outcome.label}</span>
                  </p>
                )}
                <p className="mt-4 text-[0.975rem] text-ink-2">{p.built}</p>
                <ProjectLinks project={p} />
                <ToolChips tools={p.tools} className="mt-auto pt-6" />
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {COLLECTIONS.map((c) => {
          const n = ENTRIES.filter((e) => e.collection === c.id).length;
          return (
            <a key={c.id} href={c.path} className="group flex items-center justify-between gap-6 rounded-2xl border border-border p-6 transition-colors hover:border-border-strong hover:bg-card">
              <span>
                <span className="block font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-foreground">{c.title}</span>
                <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                  {n} projects · {c.note}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-[transform,color] group-hover:translate-x-1 group-hover:text-foreground" />
            </a>
          );
        })}
      </div>
    </Block>
  );
}

/* ───────── Research: plain words first, the real title under it ───────── */

export function ResearchSection() {
  return (
    <Block id="research" kicker="Research" title="Papers" intro="Two so far, both from the lab at KNUST. Here’s what they’re about in normal words.">
      <ol className="grid gap-5 lg:grid-cols-2">
        {PAPERS.map((paper, i) => (
          <Reveal as="li" key={paper.id} delay={i * 0.06} className="min-w-0">
            <PaperCard paper={paper} />
          </Reveal>
        ))}
      </ol>
    </Block>
  );
}

function PaperCard({ paper }: { paper: Paper }) {
  const view = useViewer();
  return (
    <article id={`paper-${paper.id}`} className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
      <p className="kicker">
        {paper.year} · {paper.venue}
      </p>
      <h3 className="mt-3 text-[1.5rem] leading-[1.2] tracking-[-0.02em] sm:text-[1.75rem]">{paper.plainTitle}</h3>
      <p className="mt-4 text-ink-2">{paper.summary}</p>

      <button
        type="button"
        onClick={() => view({ title: paper.title, items: [{ src: paper.screenshot, caption: `${paper.venue}, ${paper.detail}` }] })}
        className="mt-6 block overflow-hidden rounded-xl border border-border bg-white"
        aria-label={`See the publisher page for ${paper.title}`}
      >
        <img src={paper.screenshot} alt="" loading="lazy" className="aspect-[16/8] w-full object-cover object-left-top" />
      </button>

      <details className="group mt-6 border-t border-border pt-4">
        <summary className="cursor-pointer list-none text-[0.9375rem] font-medium text-foreground marker:hidden">
          <span className="inline-flex items-center gap-1.5">
            Full title and authors <ArrowDown className="size-3.5 transition-transform group-open:rotate-180" />
          </span>
        </summary>
        <p className="mt-3 text-[0.9375rem] font-medium text-foreground">{paper.title}</p>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-muted-foreground">
          {paper.authors.map((a, j) => (
            <Fragment key={a}>
              <span className={a === ME_AS_AUTHOR ? "font-semibold text-foreground" : undefined}>{a}</span>
              {j < paper.authors.length - 1 ? ", " : ""}
            </Fragment>
          ))}
        </p>
        <p className="mt-2 text-[0.875rem] text-muted-foreground">
          {paper.venue}, {paper.detail}
        </p>
      </details>

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
        <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 font-medium">
          Read the paper <ArrowUpRight className="size-4" />
        </a>
        <CiteButton paper={paper} />
      </div>
    </article>
  );
}

function CiteButton({ paper }: { paper: Paper }) {
  const [copied, setCopied] = useState(false);
  const text = `${paper.authors.join(", ")} (${paper.year}). ${paper.title}. ${paper.venue}. https://doi.org/${paper.doi}`;
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable */
        }
      }}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {copied ? "Copied" : "Copy citation"}
    </button>
  );
}

/* ───────── About: the short version, with a React Bits Stack of photos to drag ───────── */

export function AboutSection() {
  const photos = MOMENTS.map((m) => (
    <figure key={m.src} className="relative size-full">
      <img src={m.src} alt={m.caption} draggable={false} className="size-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-3 text-[0.875rem] font-medium text-white">
        {m.caption}
      </figcaption>
    </figure>
  ));

  return (
    <Block id="about" kicker="About" title="The short version">
      <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 space-y-5 text-[1.125rem] leading-relaxed text-ink-2 lg:col-span-7">
          <p>
            <span className="text-foreground">I grew up in Ghana and studied petroleum engineering at KNUST.</span> Somewhere in the middle of that I spent way too much time
            on my PC trying to figure out how machine learning actually works. It stuck.
          </p>
          <p>
            These days I lead the reservoir characterization work at an ML research lab at KNUST, where we teach models to read core and well data. I’m also doing my national
            service at SOH Energy, which mostly means I end up automating things.
          </p>
          <p>
            What I want to dig into next: <Placeholder>the kind of problems you want to work on next, e.g. geothermal, carbon storage, models that keep checking themselves against new data</Placeholder>
          </p>
          <p>
            Away from the laptop I volunteer with SPE Energy4me, visiting schools to talk about where energy comes from, and I play defense in soccer.
          </p>

          <div className="grid gap-8 pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-[1rem] font-semibold text-foreground">School</h3>
              <ul className="mt-3 divide-y divide-border border-t border-border">
                {EDUCATION.map((e) => (
                  <li key={e.org} className="flex gap-3 py-3">
                    <Logo src={e.logo} name={e.org} />
                    <div className="min-w-0 text-[0.9375rem] leading-snug">
                      <p className="font-medium text-foreground">{e.org}</p>
                      <p>{e.role}</p>
                      <p className="text-[0.875rem] text-muted-foreground">{e.when}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[1rem] font-semibold text-foreground">Outside class</h3>
              <ul className="mt-3 divide-y divide-border border-t border-border">
                {ACTIVITIES.map((a) => (
                  <li key={a.name} className="py-3 text-[0.9375rem] leading-snug">
                    <p className="font-medium text-foreground">{a.name}</p>
                    <p className="text-[0.875rem] text-muted-foreground">{a.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <div className="aspect-[4/5] w-full">
            <Stack cards={photos} layout="pile" visible={4} radius={18} frame={8} frameColor="#f7f6f2" tilt={14} sendToBackOnClick />
          </div>
          <p className="mt-5 text-center text-[0.875rem] text-muted-foreground">Drag a photo, or tap to see the next one</p>
        </div>
      </div>
    </Block>
  );
}

/* ───────── Where I've worked ───────── */

export function JobsSection() {
  return (
    <Block id="experience" kicker="Experience" title="Where I’ve worked">
      <ol className="divide-y divide-border border-y border-border">
        {EXPERIENCE.map((job) => (
          <Reveal as="li" key={job.org} className="grid gap-5 py-8 lg:grid-cols-12">
            <div className="flex items-center gap-4 lg:col-span-3 lg:block">
              <Logo src={job.logo} name={job.org} />
              <p className="kicker lg:mt-4">{job.when}</p>
            </div>
            <div className="min-w-0 lg:col-span-9">
              <h3 className="text-title tracking-[-0.02em]">{job.org}</h3>
              <p className="mt-1 text-muted-foreground">{job.role}</p>
              <ul className="mt-4 grid max-w-[68ch] list-disc gap-1.5 pl-5 text-ink-2 marker:text-border-strong">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ToolChips tools={job.tools} className="mt-5" />
            </div>
          </Reveal>
        ))}
      </ol>
    </Block>
  );
}

/* ───────── Learning: React Bits LogoLoop of tools, then courses and books ───────── */

const LOOP_TOOLS: ToolKey[] = ["python", "pytorch", "tensorflow", "sklearn", "pandas", "numpy", "jupyter", "fastapi", "langchain", "react", "node", "javascript", "appsscript", "sheets", "git"];

export function LearningSection() {
  const view = useViewer();
  const logos = LOOP_TOOLS.map((t) => ({
    node: (
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <svg viewBox="0 0 24 24" aria-hidden className="size-6" fill="currentColor">
          <path d={TOOLS[t].icon.path} />
        </svg>
        <span className="text-[0.9375rem] font-medium">{TOOLS[t].name}</span>
      </span>
    ),
    title: TOOLS[t].name,
    ariaLabel: TOOLS[t].name,
  }));

  return (
    <Block id="learning" kicker="Learning" title="Stuff I use and stuff I’m learning" intro="I mostly learn by building something, breaking it and reading up on why. Courses fill in the gaps.">
      <div className="mb-14">
        <LogoLoop logos={logos} speed={40} gap={44} logoHeight={28} pauseOnHover fadeOut fadeOutColor="var(--background)" ariaLabel="Tools I use" intro={false} />
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c, i) => (
          <li key={c.id} className="min-w-0">
            <button
              type="button"
              onClick={() =>
                view({ title: "Certificates", items: CERTS.map((x) => ({ src: x.preview, file: x.pdf, caption: `${x.title}, ${x.issuer}, ${x.date}` })), start: i })
              }
              className="flex w-full items-center gap-4 rounded-xl border border-border p-4 text-left transition-colors hover:border-border-strong hover:bg-card"
            >
              <Logo src={c.issuer === "DataCamp" ? "/logos/datacamp.png" : "/logos/365-data-science.png"} name={c.issuer} />
              <span className="min-w-0">
                <span className="block truncate font-medium text-foreground">{c.title}</span>
                <span className="block text-[0.875rem] text-muted-foreground">
                  {c.issuer}, {c.date}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-16">
        <h3 className="text-title tracking-[-0.02em]">On my desk</h3>
        <ul className="mt-6 grid grid-cols-3 gap-4 sm:max-w-[36rem] sm:gap-6">
          {BOOKS.map((book) => (
            <li key={book.id} className="min-w-0">
              <BookCover book={book} className="overflow-hidden rounded-md shadow-book" />
              <p className="mt-3 text-[0.9375rem] leading-snug font-semibold text-foreground">{book.title}</p>
              <p className="text-[0.8125rem] text-muted-foreground">{book.author}</p>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  );
}

/* ───────── Footer: say hi, with a React Bits Magnet on the email button ───────── */

export function HomeFooter() {
  const openCv = useCv();
  return (
    <footer className="border-t border-border">
      <div className="container-x">
        <div id="contact" className="grid scroll-mt-24 gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="kicker">Contact</p>
            <h2 className="mt-3 text-display-s leading-[1] tracking-[-0.03em]">Say hi.</h2>
            <p className="mt-5 max-w-[40ch] text-lead text-ink-2">
              Want to work on something together, or just talk rocks and ML? Email is the quickest way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnet padding={60} magnetStrength={3}>
                <a href={`mailto:${PROFILE.email}`} className="btn">
                  <Mail className="size-4" /> Email me
                </a>
              </Magnet>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener" className="btn btn-ghost">
                LinkedIn <ArrowUpRight className="size-4" />
              </a>
              <button type="button" onClick={openCv} className="btn btn-ghost">
                <FileText className="size-4" /> CV
              </button>
            </div>
          </div>
          <div className="flex min-w-0 flex-col items-center gap-3 lg:col-span-5 lg:col-start-8 lg:items-end">
            <ContactCard />
            <p className="text-[0.875rem] font-medium text-muted-foreground">Tap the card for my details</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border py-8 text-[0.9375rem] text-muted-foreground">
          <span>
            © <span className="num">{new Date().getFullYear()}</span> {PROFILE.name}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" /> {PROFILE.location}
          </span>
          <a href={PROFILE.cv} download className="inline-flex min-h-11 items-center gap-1.5 hover:text-foreground">
            <Download className="size-3.5" /> Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}
