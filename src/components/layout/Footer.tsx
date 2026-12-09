import { BrandLogo } from "@/components/layout/BrandLogo";
import { Separator } from "@/components/ui/separator";
import { NAV_ITEMS, SITE_META, SOCIAL_LINKS } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary pt-14 pb-8">
      <div className="mx-auto w-full max-w-[1160px] px-6">
        <div className="grid grid-cols-2 gap-8 pb-9 md:grid-cols-[1.6fr_1fr_1fr] md:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 border-b border-border pb-6 md:col-span-1 md:border-b-0 md:pb-0">
            <BrandLogo name={SITE_META.fullName} />
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
              {SITE_META.footerTagline}
            </p>
          </div>

          {/* Navigation Column */}
          <nav aria-label="Footer Navigation">
            <span className="mb-3.5 block font-mono text-xs font-bold tracking-wider text-primary">
              NAVIGATION
            </span>
            <ul className="flex flex-col gap-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex text-sm text-muted-foreground transition-all hover:translate-x-0.5 hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect Column */}
          <div>
            <span className="mb-3.5 block font-mono text-xs font-bold tracking-wider text-primary">
              CONNECT
            </span>
            <ul className="flex flex-col gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="inline-flex text-sm text-muted-foreground transition-all hover:translate-x-0.5 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col justify-between gap-2 pt-6 pr-14 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_META.fullName}. All rights reserved.
          </p>
          <p>{SITE_META.fullName} &mdash; Data Scientist</p>
        </div>
      </div>
    </footer>
  );
}
