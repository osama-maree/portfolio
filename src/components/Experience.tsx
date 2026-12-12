import { experience } from "@/content/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-line bg-surface/40">
      <div className="container-page py-24 lg:py-32">
        <SectionHeading id="experience" label="Experience" title="Where I've worked," accent="since 2023." />

        <ol className="relative mt-16">
          <span aria-hidden className="absolute bottom-3 left-[5px] top-3 w-px bg-line" />
          {experience.map((job, i) => (
            <li key={`${job.role}-${job.dates}`} className="relative pb-14 pl-10 last:pb-0 md:pl-14">
              <span
                aria-hidden
                className={`absolute left-0 top-2 size-[11px] rounded-full ring-4 ring-bg ${
                  job.current ? "bg-accent" : "border-2 border-muted bg-bg"
                }`}
              />
              <Reveal step={i}>
                <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[17rem_1fr]">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">{job.role}</h3>
                    {job.company && <p className="mt-1 font-medium text-accent">{job.company}</p>}
                    {job.current && (
                      <p className="chip mt-3 border-accent/40 bg-accent/10 text-accent">Current role</p>
                    )}
                  </div>
                  <div className="max-w-[40rem]">
                    <p className="font-mono text-sm text-muted">{job.dates}</p>
                    <p className="mt-3 leading-relaxed">{job.summary}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {job.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
