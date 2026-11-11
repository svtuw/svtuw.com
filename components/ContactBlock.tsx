import { contact } from "@/lib/data";
import { external, links } from "@/lib/site";
import { Arrow, Container } from "./ui";

const CHANNELS = [
  { label: "Email", value: links.email, href: `mailto:${links.email}`, ext: false },
  { label: "Instagram", value: "@solarvehicleteamuw", href: links.instagram, ext: true },
  { label: "LinkedIn", value: "Company page", href: links.linkedin, ext: true },
];

export default function ContactBlock() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <Container>
        <ul className="border-t-2 border-ink">
          {CHANNELS.map((c) => (
            <li key={c.label} className="border-b border-line">
              <a
                href={c.href}
                {...(c.ext ? external : {})}
                className="group grid min-h-24 items-center gap-2 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <span className="label text-ink/55 sm:col-span-3">{c.label}</span>
                <span className="display break-all text-[clamp(1.5rem,3.4vw,2.75rem)] transition-colors group-hover:text-purple sm:col-span-8">
                  {c.value}
                </span>
                <Arrow className="hidden h-6 w-6 justify-self-end text-purple transition-transform duration-300 group-hover:translate-x-1 sm:col-span-1 sm:block" />
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-6 sm:grid-cols-12">
          <p className="label text-ink/55 sm:col-span-3">Find us</p>
          <div className="sm:col-span-9">
            <p className="display text-2xl">{contact.location}</p>
            <p className="mt-3 text-lg text-ink/70">{contact.eventLine}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
