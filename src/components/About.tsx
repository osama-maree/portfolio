import { about, education, languages, links, skills, teaching } from "@/content/profile";
import { ArrowUpRight } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page py-24 lg:py-32">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <SectionHeading id="about" label="About me" title="I build it," accent="then I test it." />
          <Reveal className="mt-8 max-w-[36rem] space-y-4 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        <Reveal step={1}>
          <h3 className="text-lg font-bold">Skills</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {skills.map((group) => (
              <div key={group.group} className="grid gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
                <dt className="font-mono text-sm text-accent">{group.group}</dt>
                <dd className="leading-relaxed">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mt-14 grid gap-4 sm:grid-cols-3">
        <div className="card rounded-2xl p-5">
          <h3 className="font-mono text-xs text-accent">Education</h3>
          <p className="mt-3 font-semibold leading-snug">{education.degree}</p>
          <p className="mt-2 text-sm text-muted">{education.school}</p>
          <p className="mt-1 text-sm text-muted">
            {education.dates}, {education.grade}
          </p>
        </div>
        <div className="card rounded-2xl p-5">
          <h3 className="font-mono text-xs text-accent">Languages</h3>
          <ul className="mt-3 space-y-2">
            {languages.map((language) => (
              <li key={language.name}>
                <span className="font-semibold">{language.name}</span>
                <span className="block text-sm text-muted">{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card flex flex-col rounded-2xl p-5">
          <h3 className="font-mono text-xs text-accent">Teaching</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{teaching}</p>
          <a
            href={links.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
          >
            Watch on YouTube
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
