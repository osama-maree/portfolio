import Image from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { featured, hero, links, projects, type Project, type ProjectIcon } from "@/content/profile";
import { GatewayDemo } from "./GatewayDemo";
import { ArrowUpRight, Bed, Chat, Check, GitHub, Landmark, Layers, Search, Server } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const projectIcons: Record<ProjectIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  registry: Landmark,
  booking: Bed,
  api: Server,
  search: Search,
  chat: Chat,
  pattern: Layers,
};

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="container-page py-24 lg:py-32">
      <SectionHeading
        id="work"
        label="Projects"
        title="Things I've built,"
        accent="from agent security to hotel booking."
        intro="My latest open-source project first, then the booking platform from my internship and work from university."
      />

      <Reveal className="mt-14">
        <article className="card overflow-hidden">
          <div className="border-b border-line bg-raised/40 p-3 sm:p-6 lg:p-8">
            <BrowserFrame>
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                sizes="(min-width: 72rem) 64rem, 94vw"
                placeholder="blur"
                className="h-auto w-full"
              />
            </BrowserFrame>
          </div>

          <div className="grid gap-10 p-6 md:p-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip border-accent/40 bg-accent/10 text-accent">Featured</span>
                <span className="chip">{featured.kind}</span>
                <span className="chip">Open source</span>
              </div>
              <h3 className="mt-5 break-words text-3xl font-extrabold tracking-tight md:text-4xl">{featured.name}</h3>
              <p className="mt-3 text-xl leading-snug tracking-tight">{featured.tagline}</p>
              <p className="mt-4 leading-relaxed text-muted">{featured.summary}</p>
              <ul className="mt-6 space-y-3">
                {featured.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-accent" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-wrap gap-1.5">
                {featured.stack.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
              <a href={featured.url} target="_blank" rel="noopener noreferrer" className="btn mt-8">
                <GitHub className="size-4" />
                View the code
              </a>
            </div>
            <GatewayDemo />
          </div>
        </article>
      </Reveal>

      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <li key={project.url} className={`flex ${project.image ? "md:col-span-2 lg:col-span-3" : ""}`}>
            <Reveal step={i % 3} className="flex w-full">
              {project.image ? <WideProjectCard project={project} /> : <ProjectCard project={project} />}
            </Reveal>
          </li>
        ))}
        <li className="flex">
          <Reveal step={1} className="flex w-full">
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex w-full flex-col justify-between gap-8 border-dashed bg-transparent p-6 transition-colors hover:border-accent/50 md:p-8"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-line bg-raised">
                <GitHub className="size-5" />
              </span>
              <span>
                <span className="block text-2xl font-bold tracking-tight">See all {hero.stats[1].value} repos on GitHub</span>
                <span className="mt-2 block max-w-[30rem] text-muted">The rest of my public code lives there.</span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  github.com/osama-maree
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </span>
            </a>
          </Reveal>
        </li>
      </ul>
    </section>
  );
}

// A plain browser window around a screenshot.
function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg shadow-2xl shadow-black/30">
      <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>
      {children}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = projectIcons[project.icon];
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card group flex w-full flex-col overflow-hidden transition-colors hover:border-accent/50"
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-11 place-items-center rounded-xl border border-line bg-raised text-accent">
            <Icon className="size-5" />
          </span>
          <span className="chip">{project.kind}</span>
          <span className="ml-auto font-mono text-sm text-muted">{project.year}</span>
        </div>
        <ProjectText project={project} />
      </div>
    </a>
  );
}

// A project with a real screenshot: the image beside the text on wide screens, above it on smaller ones.
function WideProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card group grid w-full overflow-hidden transition-colors hover:border-accent/50 lg:grid-cols-[1.15fr_1fr]"
    >
      <div className="relative aspect-[2/1] border-b border-line bg-raised/40 lg:aspect-auto lg:border-b-0 lg:border-r">
        <div className="absolute inset-3 overflow-hidden rounded-lg border border-line md:inset-5">
          {project.image && (
            <Image
              src={project.image}
              alt={project.imageAlt ?? ""}
              fill
              sizes="(min-width: 64rem) 36rem, 92vw"
              placeholder="blur"
              className="object-cover"
            />
          )}
        </div>
      </div>
      <div className="flex flex-col p-6">
        <div className="flex items-start gap-4">
          <span className="chip">{project.kind}</span>
          <span className="ml-auto font-mono text-sm text-muted">{project.year}</span>
        </div>
        <ProjectText project={project} />
      </div>
    </a>
  );
}

function ProjectText({ project }: { project: Project }) {
  return (
    <>
      <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight">{project.name}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        View the code
        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </>
  );
}
