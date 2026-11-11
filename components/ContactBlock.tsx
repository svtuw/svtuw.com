import { contact } from "@/lib/data";
import { external, links } from "@/lib/site";
import { Arrow } from "./ui";

const CHANNELS = [
  { label: "Email", value: links.email, href: `mailto:${links.email}`, ext: false },
  { label: "Instagram", value: "@solarvehicleteamuw", href: links.instagram, ext: true },
  { label: "LinkedIn", value: "Company page", href: links.linkedin, ext: true },
];

export default function ContactBlock() {
  return (
    <section id="contact" className="bg-paper py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {CHANNELS.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.ext ? external : {})}
                className="group flex h-full min-h-32 flex-col justify-between rounded-sm border border-line bg-surface p-6 transition-colors hover:border-purple"
              >
                <span className="eyebrow text-purple">{c.label}</span>
                <span className="mt-6 flex items-center justify-between gap-3 break-all text-lg font-medium text-ink">
                  {c.value}
                  <Arrow className="text-purple transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow text-ink/65">Find us</p>
            <p className="display mt-2 text-3xl text-ink">{contact.location}</p>
          </div>
          <p className="text-lg text-ink/70 sm:self-end">{contact.eventLine}</p>
        </div>
      </div>
    </section>
  );
}
