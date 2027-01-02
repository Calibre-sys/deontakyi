import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Download, FileText, Mail, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { siX } from "simple-icons";
import BlurText from "@/components/bits/BlurText";
import GlitchText from "@/components/bits/GlitchText";
import Magnet from "@/components/bits/Magnet";
import PillNav from "@/components/bits/PillNav";
import RotatingText from "@/components/bits/RotatingText";
import ShinyText from "@/components/bits/ShinyText";
import TrueFocus from "@/components/bits/TrueFocus";
import SpotlightCard from "@/components/bits/SpotlightCard";
import Stack from "@/components/bits/Stack";
import Topography from "@/components/bits/Topography";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import {
  ACTIVITIES,
  BOOKS,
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
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d={siX.path} />
    </svg>
  );
}

/** The yellow dashed highlight on the "what's next" line. */
export function Highlight({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded-md border border-dashed border-amber-500 bg-amber-400/15 box-decoration-clone px-1.5 py-0.5 text-[0.95em] text-amber-700 dark:text-amber-300">
      {children}
    </mark>
  );
}

/* ───────── Header: React Bits PillNav, plus GitHub, theme and CV ───────── */

export function NavBar() {
  const { resolvedTheme } = useTheme();
  const openCv = useCv();
  const onBlog = window.location.pathname.replace(/\/+$/, "") === "/blog";
  const [active, setActive] = useState<string | undefined>(onBlog ? "/blog" : undefined);

  // Light up the section that's on screen.
  useEffect(() => {
    if (onBlog) return;
    const ids = NAV_ITEMS.filter((i) => i.href.includes("#")).map((i) => i.href.split("#")[1]);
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
  }, [onBlog]);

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
          <a
            href={PROFILE.x}
            target="_blank"
            rel="noopener"
            aria-label="X"
            className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-card-2 hover:text-foreground"
          >
            <XMark className="size-4" />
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

const HERO_INTRO = "I’m a subsurface engineer who spent too much time on my laptop and got into machine learning. So now I build machine learning stuff.";

export function HomeHero() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  // Plays once per page load: focus on "Hey,", then "I'm Deon.", then the intro streams in, then the rest.
  const [nameDone, setNameDone] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  // Safety net: never leave the buttons hidden if an animation doesn't report back.
  useEffect(() => {
    const t1 = window.setTimeout(() => setNameDone(true), 5000);
    const t2 = window.setTimeout(() => setIntroDone(true), 8000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);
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
        <h1 className="text-display leading-[0.92] tracking-[-0.045em]">
          <TrueFocus
            sentence="Hey,|I’m Deon."
            separator="|"
            focusStyle="brackets"
            borderColor={dark ? "#5eead4" : "#0f766e"}
            blurAmount={3}
            unfocusedOpacity={0.55}
            animationDuration={0.5}
            pauseBetweenAnimations={0.9}
            once
            onDone={() => setNameDone(true)}
            cornerSize={18}
            borderWidth={3}
          />
        </h1>
        <p className="mt-6 max-w-[34ch] text-[clamp(1.375rem,1rem+1.4vw,2.125rem)] leading-[1.25] tracking-[-0.02em] text-ink-2">
          {nameDone ? (
            <BlurText
              text={HERO_INTRO}
              animateBy="words"
              trigger="load"
              delay={45}
              stepDuration={0.22}
              direction="bottom"
              distance={6}
              blur={6}
              onAnimationComplete={() => setIntroDone(true)}
            />
          ) : (
            <span className="invisible">{HERO_INTRO}</span>
          )}
        </p>

        <motion.div
          initial={false}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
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
        </motion.div>
      </div>
    </section>
  );
}

/* ───────── Section shell: a plain title, one line under it ───────── */

function Block({ id, title, intro, children, className }: { id: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("container-x scroll-mt-24 py-20 sm:py-28", className)}>
      <div className="mb-12 max-w-[46rem]">
        <h2 className="section-title">
          <BlurText text={title} animateBy="words" trigger="view" delay={60} stepDuration={0.28} direction="bottom" distance={14} blur={8} threshold={0.4} />
        </h2>
        {intro && <p className="mt-4 text-lead leading-relaxed text-ink-2">{intro}</p>}
      </div>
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
      title="Stuff I’ve built"
    >
      <Reveal as="article" id={`case-${lead.id}`} className="grid scroll-mt-24 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-7">
          <CaseVisual project={lead} />
        </div>
        <div className="min-w-0 lg:col-span-5 lg:pl-6">
          <h3 className="text-display-s leading-[1] tracking-[-0.03em]">{lead.name}</h3>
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
                <h3 className="text-title tracking-[-0.02em]">{p.name}</h3>
                <p className="mt-1.5 text-[1.0625rem] font-medium text-foreground">{p.tagline}</p>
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
    <Block id="research" title="Papers">
      <ol className="divide-y divide-border border-y border-border">
        {PAPERS.map((paper) => (
          <Reveal as="li" key={paper.id} id={`paper-${paper.id}`} className="scroll-mt-24 py-8">
            <h3 className="max-w-[60rem] text-[1.25rem] leading-[1.35] tracking-[-0.015em] sm:text-[1.375rem]">
              <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener" className="decoration-border-strong underline-offset-4 hover:underline">
                {paper.title}
              </a>
            </h3>
            <p className="mt-3 max-w-[60rem] text-[0.9375rem] leading-relaxed text-muted-foreground">
              {paper.authors.map((a, j) => (
                <Fragment key={a}>
                  <span className={a === ME_AS_AUTHOR ? "font-semibold text-foreground" : undefined}>{a}</span>
                  {j < paper.authors.length - 1 ? ", " : ""}
                </Fragment>
              ))}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener" className="link inline-flex items-center gap-1 font-medium">
                Read the paper <ArrowUpRight className="size-4" />
              </a>
              <CiteButton paper={paper} />
            </div>
          </Reveal>
        ))}
      </ol>
    </Block>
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
      <img src={m.src} alt={m.alt ?? m.caption} draggable={false} className="size-full object-cover" />
      {m.caption && (
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-3 text-[0.875rem] font-medium text-white">
        {m.caption}
      </figcaption>
      )}
    </figure>
  ));

  return (
    <Block id="about" title="The short version">
      <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 space-y-5 text-[1.125rem] leading-relaxed text-ink-2 lg:col-span-7">
          <p>
            <span className="text-foreground">I grew up in Ghana and studied petroleum engineering at KNUST.</span> The machine learning came later, one laptop session
            at a time, and it stuck.
          </p>
          <p>
            These days I lead the reservoir characterization work at the iDPRS lab, where we teach models to read core and well data.
          </p>
          <p>
            What I want to dig into next:{" "}
            <Highlight>
              scientific machine learning and multiscale modelling, aimed at AI for energy and toward cleaner energy like geothermal and carbon storage.
            </Highlight>
          </p>
          <p>
            Away from the laptop I volunteer with SPE Energy4me, visiting schools to talk about where energy comes from, and I like watching football. Football, not soccer.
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
    <Block id="experience" title="Professional experience">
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

/* ───────── On my desk: the books ───────── */

export function DeskSection() {
  return (
    <Block id="desk" title="On my desk">
      <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
        {BOOKS.map((book) => (
          <li key={book.id} className="min-w-0">
            <BookCover book={book} className="overflow-hidden rounded-md shadow-book" />
            <p className="mt-3 text-[0.9375rem] leading-snug font-semibold text-foreground">{book.title}</p>
            <p className="text-[0.8125rem] text-muted-foreground">{book.author}</p>
          </li>
        ))}
      </ul>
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
            <h2 className="text-display-s leading-[1] tracking-[-0.03em]">
              <BlurText text="Say hi." animateBy="words" trigger="view" delay={60} stepDuration={0.28} direction="bottom" distance={14} blur={8} threshold={0.4} />
            </h2>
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
              <a href={PROFILE.x} target="_blank" rel="noopener" className="btn btn-ghost">
                <XMark className="size-3.5" /> X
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

/* ───────── Blog: nothing yet ───────── */

export function BlogPage() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <section className="container-x flex min-h-[70svh] flex-col justify-center pt-32 pb-20">
      <h1 className="text-display-s leading-[1] tracking-[-0.03em]">
        <GlitchText mode="rgb" intensity={0.35} speed={0.6} offset={6} shadowColors={["#ff3b5c", "#2dd4bf"]}>
          Blog
        </GlitchText>
      </h1>
      <p className="mt-6 text-lead">
        <ShinyText text="First post coming soon." color={dark ? "#a0a0a8" : "#6b6b73"} shineColor={dark ? "#fafafa" : "#0a0a0a"} speed={3} delay={1.2} />
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="/" className="btn btn-ghost">
          <ArrowRight className="size-4 rotate-180" /> Back home
        </a>
        <a href={PROFILE.x} target="_blank" rel="noopener" className="btn btn-ghost">
          <XMark className="size-3.5" /> Follow on X for updates
        </a>
      </div>
    </section>
  );
}
