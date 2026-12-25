import { contactContent } from "@/data/content";
import { siteConfig } from "@/data/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

/** Contact details, at the bottom of every page */
export function SiteFooter() {
  const rows = [
    { label: "Email", text: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { label: "LinkedIn", text: "Connect on LinkedIn", href: siteConfig.linkedinUrl, ...external },
    { label: "GitHub", text: "View GitHub profile", href: siteConfig.githubUrl, ...external },
    { label: "Location", text: siteConfig.location },
  ];

  return (
    <footer id="contact" className="wrap">
      <div className="border-t border-line py-12 lg:py-16">
        <h2 className="display h-part">{contactContent.headline}</h2>
        <dl className="mt-7 grid gap-x-7 gap-y-5 min-[360px]:max-sm:grid-cols-[auto_auto] max-sm:justify-start sm:grid-cols-2 sm:gap-x-10 sm:gap-y-6 lg:grid-cols-[repeat(4,auto)] lg:justify-between">
          {rows.map(({ label, text, ...link }) => (
            <div key={label} className="min-[360px]:max-sm:first:col-span-2 min-[360px]:max-sm:last:col-span-2">
              <dt className="text-base text-paper-muted">{label}</dt>
              <dd className="mt-0.5">
                {link.href ? (
                  <a {...link} className="link inline-flex min-h-11 items-center whitespace-nowrap max-sm:text-base">
                    {text}
                  </a>
                ) : (
                  <span className="inline-flex min-h-11 items-center">{text}</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-base text-paper-muted">
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
