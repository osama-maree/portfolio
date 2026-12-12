import type { CSSProperties } from "react";
import Image from "next/image";
import photo from "@/assets/osama.jpg";
import { hero, person } from "@/content/profile";
import { ArrowRight, Download } from "./icons";

const delay = (d: number) => ({ "--d": d }) as CSSProperties;

// Where each tag sits beside the photo, clear of the face. On phones they stay inside its edges.
const chipPlaces = [
  "right-3 top-[56%] sm:-right-6 sm:top-[30%]",
  "left-3 top-[62%] sm:-left-8 sm:top-[52%]",
  "right-3 top-[72%] sm:-right-4 sm:top-[68%]",
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-32 md:pt-36 lg:pb-24 short:pb-10 short:pt-24 shorter:pt-[5.25rem]">
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] -z-10 size-[42rem] rounded-full bg-accent/10 blur-[120px]"
      />

      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <p className="rise font-mono text-sm text-accent" style={delay(0)}>
            Hi, I&apos;m
          </p>
          <h1 className="rise title-name mt-4 short:mt-3 short:text-[length:min(5rem,12svh)]" style={delay(1)}>
            {person.firstName}{" "}
            <br />
            <span className="text-olive-gradient">{person.lastName}</span>
          </h1>
          <p className="rise mt-7 text-xl font-semibold tracking-tight short:mt-5 shorter:mt-4" style={delay(2)}>
            {person.role}
          </p>
          <p className="rise mt-3 max-w-[34rem] text-xl leading-snug tracking-tight md:text-2xl short:text-xl" style={delay(3)}>
            {hero.headline}
          </p>
          <p className="rise mt-4 max-w-[34rem] text-muted short:mt-3" style={delay(4)}>
            {hero.intro}
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-3 short:mt-6 shorter:mt-5" style={delay(5)}>
            <a href="#work" className="btn btn-primary">
              See my work
              <ArrowRight className="size-4" />
            </a>
            <a href={person.cv} download className="btn border-transparent bg-transparent hover:border-line">
              Download CV
              <Download className="size-4" />
            </a>
          </div>
          <dl className="rise mt-12 grid max-w-[34rem] grid-cols-3 gap-6 border-t border-line pt-6 short:mt-7 short:pt-4 shorter:mt-5" style={delay(6)}>
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="flex-1 text-sm text-muted">{stat.label}</dt>
                <dd className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl short:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="rise relative mx-auto w-full max-w-[27rem] pt-16 lg:mr-0 short:max-w-[min(27rem,calc((100svh-11rem)*0.8))] short:pt-12"
          style={delay(3)}
        >
          <div aria-hidden className="absolute -inset-6 top-10 rounded-[3rem] bg-linear-to-br from-accent/20 via-transparent to-gold/15 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface">
            <Image
              src={photo}
              alt="Osama Maree smiling, in a dark three-piece suit and burgundy tie"
              priority
              placeholder="blur"
              sizes="(min-width: 64rem) 27rem, 90vw"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-bg via-bg/70 to-transparent p-5 pt-20">
              <p>
                <span className="block font-mono text-xs text-accent">Based in</span>
                <span className="font-semibold">{person.location}</span>
              </p>
              {person.openToWork && (
                <p className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-bg/80 px-3 py-1.5 text-xs font-medium backdrop-blur">
                  <span className="size-2 rounded-full bg-accent" />
                  Open to new roles
                </p>
              )}
            </div>
          </div>

          <CodeWindow />

          {hero.chips.map((chip, i) => (
            <p
              key={chip.label}
              className={`drift absolute ${chipPlaces[i]} flex items-center gap-2.5 rounded-xl border border-line bg-surface/90 py-1.5 pl-1.5 pr-3.5 text-sm font-semibold shadow-lg shadow-black/20 backdrop-blur`}
              style={delay(i)}
            >
              <span className="grid size-7 place-items-center rounded-lg bg-accent/15 font-mono text-[0.7rem] font-bold text-accent">
                {chip.mark}
              </span>
              {chip.label}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

// A small editor window over the photo's top edge, showing the kind of code I write: an MCP tool.
function CodeWindow() {
  return (
    <figure
      aria-hidden
      className="absolute left-3 top-0 w-[19rem] max-w-[calc(100%-1.5rem)] rounded-2xl border border-line bg-bg/90 shadow-xl shadow-black/30 backdrop-blur sm:-left-10"
    >
      <figcaption className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span className="size-2.5 rounded-full bg-danger/80" />
        <span className="size-2.5 rounded-full bg-gold/80" />
        <span className="size-2.5 rounded-full bg-accent/80" />
        <span className="ml-2 font-mono text-[0.7rem] text-muted">mcp-server.ts</span>
      </figcaption>
      <pre className="overflow-hidden p-3.5 font-mono text-[0.72rem] leading-relaxed">
        <code>
          <span className="text-muted">server.</span>tool(<span className="text-accent">&quot;list_repos&quot;</span>,{" "}
          <span className="text-gold">async</span> () =&gt; {"{"}
          {"\n  "}
          <span className="text-gold">const</span> repos = <span className="text-gold">await</span> github.repos();
          {"\n  "}
          <span className="text-gold">return</span> {"{"} content: json(repos) {"}"};
          {"\n"}
          {"});"}
        </code>
      </pre>
    </figure>
  );
}
