import { Mail, Phone } from "lucide-react";

import { references } from "@/lib/portfolio-data";

export function ReferencesSection() {
  return (
    <section
      id="references"
      aria-labelledby="references-heading"
      className="section-shell border-b bg-background/75"
    >
      <div className="container-shell">
        <h2 id="references-heading" className="display-heading">
          References
        </h2>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {references.map((reference) => (
            <li key={reference.email} className="paper-surface flex flex-col rounded-lg border p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold text-foreground">{reference.name}</h3>
              <p className="mt-2 text-sm font-semibold text-brand">{reference.role}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{reference.organization}</p>

              <div className="mt-auto grid justify-items-start gap-3 pt-5 text-sm">
                <a
                  href={`mailto:${reference.email}`}
                  className="focus-ring flex min-w-0 items-center gap-2 rounded-sm hover:underline"
                >
                  <Mail className="size-4 shrink-0 text-brand" strokeWidth={1.6} aria-hidden="true" />
                  <span className="wrap-anywhere">{reference.email}</span>
                </a>
                <a
                  href={reference.phoneHref}
                  className="focus-ring flex items-center gap-2 rounded-sm hover:underline"
                >
                  <Phone className="size-4 shrink-0 text-brand" strokeWidth={1.6} aria-hidden="true" />
                  {reference.phone}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
