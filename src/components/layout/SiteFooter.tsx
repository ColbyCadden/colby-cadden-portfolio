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
        <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-[repeat(4,auto)] lg:justify-between">
          {rows.map(({ label, text, ...link }) => (
            <div key={label}>
              <dt className="text-base text-paper-muted">{label}</dt>
              <dd className="mt-0.5">
                {link.href ? (
                  <a {...link} className="link inline-block py-1">
                    {text}
                  </a>
                ) : (
                  <span className="inline-block py-1">{text}</span>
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
