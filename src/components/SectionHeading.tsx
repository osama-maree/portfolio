import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id: string;
  // The small label above the title.
  label: string;
  title: string;
  // The title's second line, in the accent colour.
  accent?: string;
  intro?: string;
  center?: boolean;
};

export function SectionHeading({ id, label, title, accent, intro, center = false }: SectionHeadingProps) {
  return (
    <Reveal className={center ? "mx-auto max-w-[48rem] text-center" : "max-w-[48rem]"}>
      <p className="font-mono text-sm text-accent">{label}</p>
      <h2 id={`${id}-title`} className="title-section mt-4">
        {title}
        {accent && (
          <>
            {" "}
            <br />
            <span className="text-accent">{accent}</span>
          </>
        )}
      </h2>
      {intro && <p className={`mt-6 max-w-[38rem] text-lg text-muted ${center ? "mx-auto" : ""}`}>{intro}</p>}
    </Reveal>
  );
}
