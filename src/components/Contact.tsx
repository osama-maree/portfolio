import { links, person } from "@/content/profile";
import { ArrowUp, Code, Download, GitHub, LinkedIn, Mail, Play, Send } from "./icons";
import { Reveal } from "./Reveal";

const profiles = [
  { label: "GitHub", href: links.github, icon: GitHub },
  { label: "LinkedIn", href: links.linkedin, icon: LinkedIn },
  { label: "LeetCode", href: links.leetcode, icon: Code },
  { label: "YouTube", href: links.youtube, icon: Play },
];

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Contact() {
  return (
    <footer>
      <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line">
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
        />
        <Reveal className="container-page py-28 text-center lg:py-36">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-surface text-accent">
            <Send className="size-6" />
          </span>
          <p className="mt-6 font-mono text-sm text-accent">Contact</p>
          <h2
            id="contact-title"
            className="mx-auto mt-4 max-w-[16ch] text-[clamp(2.75rem,1.4rem+5vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            Have a role or a project in mind? <br />
            <span className="whitespace-nowrap text-accent">Let&apos;s talk.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[32rem] text-lg text-muted">Email is the quickest way to reach me.</p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${person.email}`} className="btn btn-primary">
              <Mail className="size-4" />
              Email me
            </a>
            {profiles.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn">
                <Icon className="size-4" />
                {label}
              </a>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            {person.email}
            <span aria-hidden className="mx-3 text-line">
              |
            </span>
            <a href={person.cv} download className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-accent">
              Download CV
              <Download className="size-4" />
            </a>
          </p>
        </Reveal>
      </section>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-6 py-8 text-sm text-muted lg:flex-row">
          <div className="text-center lg:text-left">
            <a href="#home" className="flex items-center justify-center gap-2.5 font-bold tracking-tight text-ink lg:justify-start">
              <span className="grid size-7 place-items-center rounded-lg bg-accent text-[0.8rem] font-extrabold text-on-accent">
                om
              </span>
              {person.name}
            </a>
            <p className="mt-2">
              {person.role}, {person.location}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#home"
            aria-label="Back to top"
            className="grid size-10 place-items-center rounded-full border border-line hover:text-ink"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
