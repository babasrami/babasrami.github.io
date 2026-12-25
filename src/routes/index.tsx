import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { Helix } from "@/components/Helix";
import type { ReactNode } from "react";
import { profile, metrics, projects, experience, education, skills, certs } from "@/data/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rami Babas — Computational Biologist & ML Researcher" },
      { name: "description", content: "Rami Babas: computational oncology, survival modelling, multi-omics and reproducible NGS pipelines." },
      { property: "og:title", content: "Rami Babas — Computational Biologist" },
      { property: "og:description", content: "Survival modelling, multi-omics and NGS pipelines. First-author in Cancers (2026)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const EU_STAR_POINTS = "0,-3 0.67,-0.93 2.85,-0.93 1.09,0.35 1.76,2.43 0,1.15 -1.76,2.43 -1.09,0.35 -2.85,-0.93 -0.67,-0.93";
const EU_STARS: [number, number][] = Array.from({ length: 12 }, (_, i) => {
  const angle = ((i * 30 - 90) * Math.PI) / 180;
  return [40.5 + 18 * Math.cos(angle), 27 + 18 * Math.sin(angle)];
});

function EuFlag() {
  return (
    <svg
      viewBox="0 0 81 54"
      aria-hidden="true"
      className="ml-1 inline-block h-[0.95em] w-[1.425em] rounded-[1px] align-[-0.12em]"
    >
      <rect width="81" height="54" fill="#003399" />
      {EU_STARS.map(([x, y], i) => (
        <polygon key={i} points={EU_STAR_POINTS} fill="#FFCC00" transform={`translate(${x.toFixed(2)},${y.toFixed(2)})`} />
      ))}
    </svg>
  );
}

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="mb-10 flex items-center gap-4 font-sans text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span className="text-primary">{n}</span>
      {children}
    </div>
  );
}

function Index() {
  const reduced = useReducedMotion();
  const nav = ["Publication", "Projects", "Experience", "Education", "Skills", "Contact"];

  return (
    <main className="relative overflow-x-hidden">
      <header className="sticky inset-x-0 top-0 z-40 border-b border-border bg-background/95">
        <div className="mx-auto flex w-[min(1200px,90%)] items-center justify-between gap-6 py-4">
          <a href="#top" className="font-display text-xl uppercase tracking-[0.08em]">Rami Babas</a>
          <nav aria-label="Main navigation" className="hidden gap-6 text-[10px] uppercase tracking-[0.16em] text-muted-foreground lg:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="transition-colors hover:text-foreground">{n}</a>)}
          </nav>
          <a href={`mailto:${profile.email}`} className="editorial-button shrink-0">Get in touch</a>
        </div>
      </header>

      <section id="top" className="mx-auto w-[min(1100px,90%)] pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="grid items-center gap-6 md:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="eyebrow">Computational biology · Machine learning</p>
            <h1 className="mt-8 font-display text-[clamp(64px,9vw,120px)] uppercase leading-[0.95] tracking-[0.02em]">
              {["Rami", "Babas"].map((word, i) => <span key={word} className="block overflow-hidden"><motion.span className="block" initial={reduced ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: i * 0.15, ease }}>{word}</motion.span></span>)}
            </h1>
            <p className="mt-6 font-display text-2xl italic text-muted-foreground md:text-3xl">Biology, understood through data.</p>
            <a href="#publication" className="mt-8 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.15em]">Explore my research <motion.span aria-hidden animate={reduced ? {} : { y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>↓</motion.span></a>
          </Reveal>
          <Helix />
        </div>
        <div className="mt-20 grid items-start gap-12 md:mt-24 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <Reveal className="bg-secondary px-8 py-12 md:px-12 md:py-16">
            <p className="eyebrow">Research &amp; practice</p>
            <h2 className="mt-5 font-display text-4xl uppercase leading-[1.1] md:text-5xl">Complex biology.<br />Clearer insights.</h2>
            <p className="mt-6 text-sm leading-[1.9] text-muted-foreground">Survival modelling, multi-omics integration and reproducible NGS pipelines.</p>
            <a href="#publication" className="editorial-button mt-8">Read my paper →</a>
          </Reveal>
          <Reveal className="md:pt-10">
            <p className="eyebrow">A little about me</p>
            <p className="mt-5 font-display text-3xl leading-[1.25] md:text-4xl">Computational biologist decoding cancer survival through machine learning.</p>
            <p className="mt-6 max-w-lg text-sm leading-[1.9] text-muted-foreground">{profile.summary}</p>
            <div className="mt-8 flex gap-8 text-xs uppercase tracking-[0.12em]">
              <a href={profile.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">GitHub ↗</a>
              <a href={profile.orcid} target="_blank" rel="noreferrer" className="underline underline-offset-4">ORCID ↗</a>
            </div>
            <p className="eyebrow mt-10">Available for collaborations · {profile.location} <EuFlag /></p>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto w-[min(1100px,92%)]">
        {/* PUBLICATION */}
        <section id="publication" className="py-20 md:py-24">
          <Label n="01">Publication</Label>
          <Reveal className="border border-border bg-card p-8 md:p-12">
            <div className="font-sans text-xs text-primary">Published · 7 May 2026 · Cancers (MDPI) · Vol. 18, Issue 10, 1497</div>
            <h2 className="mt-6 font-display text-3xl leading-tight md:text-5xl">
              Integrative Survival Prediction in Breast Cancer Using ECM Protease Transcript Signatures and Clinical Variables: <em className="text-foreground">A Machine Learning Approach.</em>
            </h2>
            <p className="mt-6 text-sm text-muted-foreground"><span className="text-foreground">Babas R.</span>, Vynios D.H.*, Kompothrekas A., Boutsinas B., Karamanos N.* — University of Patras</p>
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden bg-border md:grid-cols-4">
              {metrics.map((m, i) => (
                <Reveal key={m.l} delay={i * 0.08} className="bg-card p-6">
                  <div className="font-display text-5xl text-primary">{m.v}</div>
                  <div className="mt-2 text-sm">{m.l}</div>
                  <div className="font-sans text-xs text-muted-foreground">{m.s}</div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://doi.org/10.3390/cancers18101497" target="_blank" rel="noreferrer" className="editorial-button">Read on MDPI ↗</a>
              <a href="https://www.mdpi.com/2072-6694/18/10/1497/pdf" target="_blank" rel="noreferrer" className="editorial-button editorial-button-outline">Download PDF ↓</a>
            </div>
          </Reveal>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20">
          <Label n="02">Selected Projects</Label>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.1}>
                <motion.a whileHover={reduced ? {} : { y: -6, rotateX: 3, rotateY: -3 }} whileFocus={reduced ? {} : { y: -6 }} transition={{ type: "spring", stiffness: 220, damping: 22 }} style={{ transformPerspective: 900 }} href={p.url} target="_blank" rel="noreferrer" className="group flex h-full flex-col border border-border bg-card p-7 transition-colors duration-300 hover:bg-secondary">
                  <div className="flex items-center justify-between font-sans text-xs">
                    <span className="text-primary">{p.tag}</span>
                    <span className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                  </div>
                  <h3 className="mt-8 font-display text-3xl">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mt-6 border-t border-border pt-4 font-sans text-xs text-muted-foreground">{p.stack}</div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-20 md:py-24">
          <Label n="03">Experience</Label>
          <ol className="relative">
            {experience.map((e, i) => (
              <Reveal key={e.title} delay={0.05 * i}>
                <li className="relative grid gap-4 pb-14 md:grid-cols-[200px_1fr] md:gap-10">
                  <div className="font-sans text-xs text-muted-foreground">{e.date}<br />{e.place}</div>
                  <div>
                    <h3 className="font-display text-3xl">{e.title}</h3>
                    <div className="mt-1 text-sm text-primary">{e.org}</div>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {e.points.map((p) => <li key={p} className="flex gap-3"><span className="text-primary">—</span>{p}</li>)}
                    </ul>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* EDUCATION */}
        <section id="education" className="py-20">
          <Label n="04">Education</Label>
          <div className="divide-y divide-border border-y border-border">
            {education.map((e, i) => (
              <Reveal key={e.deg} delay={i * 0.06}>
                <div className="group grid gap-2 py-7 transition-colors md:grid-cols-[160px_1fr_auto] md:items-baseline md:gap-8">
                  <span className="font-sans text-xs text-muted-foreground">{e.years}</span>
                  <span className="font-display text-2xl md:text-3xl">{e.deg}</span>
                  <span className="text-sm text-muted-foreground">{e.inst}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-20 md:py-24">
          <Label n="05">Toolkit</Label>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([k, v], i) => (
              <Reveal key={k} delay={(i % 3) * 0.08} className="border border-border bg-card p-7">
                <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-primary">{k}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {v.map((s) => <span key={s} className="text-sm leading-relaxed text-muted-foreground after:ml-2 after:content-['·'] last:after:content-none">{s}</span>)}
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <Reveal>
              <h3 className="mb-5 font-display text-3xl">Certifications</h3>
              {certs.map((c) => (
                <div key={c.n} className="flex gap-5 border-t border-border py-4 text-sm">
                  <span className="font-sans text-xs text-primary">{c.y}</span>
                  <span className="flex-1">{c.n}</span>
                  <span className="text-muted-foreground">{c.o}</span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="mb-5 font-display text-3xl">Languages</h3>
              {[["Arabic", "Native"], ["English", "Advanced"], ["French", "Advanced"]].map(([l, v]) => (
                <div key={l} className="flex justify-between border-t border-border py-4 text-sm">
                  <span>{l}</span><span className="font-sans text-xs text-muted-foreground">{v}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 text-center">
          <Label n="06">Contact</Label>
          <Reveal>
            <h2 className="font-display text-5xl leading-none md:text-8xl">Let's model <em className="text-foreground">something</em> together.</h2>
            <a href={`mailto:${profile.email}`} className="editorial-button mt-12 break-all">{profile.email}</a>
            <div className="mt-8 flex flex-wrap justify-center gap-6 font-sans text-xs text-muted-foreground">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary">GitHub ↗</a>
              <a href={profile.orcid} target="_blank" rel="noreferrer" className="hover:text-primary">ORCID ↗</a>
            </div>
          </Reveal>
        </section>
      </div>

      <footer className="border-t border-border py-8 text-center font-sans text-xs text-muted-foreground">
        © 2026 Rami Babas · {profile.location} <EuFlag />
      </footer>
    </main>
  );
}
