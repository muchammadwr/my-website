import { useState } from "react";
import { ArrowDown, ArrowRight, Mail, User } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SITE_META, SOCIAL_LINKS } from "@/data/profile";

function SocialIcon({ icon }: { icon: "github" | "linkedin" | "mail" }) {
  if (icon === "github") return <GitHubIcon className="size-4" />;
  if (icon === "linkedin") return <LinkedInIcon className="size-4" />;
  return <Mail className="size-4" />;
}

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border py-16 md:py-24"
    >
      <div
        className="hero-bg-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[1160px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
        {/* Left Content */}
        <div className="order-2 lg:order-1">
          <div className="mb-4 inline-flex items-center gap-3 font-mono text-xs font-semibold tracking-wider text-primary">
            <span className="h-0.5 w-8 bg-primary" />
            <span>{SITE_META.eyebrow}</span>
          </div>

          <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            {SITE_META.fullName}
          </h1>

          <div className="mb-6">
            <Badge
              variant="outline"
              className="rounded-md bg-card px-3.5 py-1.5 font-mono text-xs font-medium text-brand-navy"
            >
              Data Scientist
              <span className="mx-1.5 text-primary">|</span>
              Data Analyst
            </Badge>
          </div>

          <h2 className="mb-4 text-2xl font-bold leading-snug text-brand-navy sm:text-3xl lg:text-4xl">
            {SITE_META.headlineStart}{" "}
            <span className="text-gradient">{SITE_META.headlineAccent}</span>
          </h2>

          <p className="mb-8 max-w-[60ch] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {SITE_META.heroDescription}
          </p>

          <div className="mb-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "h-11 px-6 text-sm font-semibold shadow-sm",
              )}
            >
              <span>Explore My Projects</span>
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 bg-card px-6 text-sm font-semibold text-brand-navy hover:border-primary hover:text-primary",
              )}
            >
              Get In Touch
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div
              className="flex flex-wrap items-center gap-5"
              aria-label="Social and Contact Links"
            >
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  <SocialIcon icon={link.icon} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
            <span className="font-mono text-xs font-semibold tracking-wider text-brand-cyan">
              {SITE_META.statusTag}
            </span>
          </div>
        </div>

        {/* Right Portrait Visual */}
        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-[270px] lg:max-w-[340px]">
            <div
              className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-xl border border-primary/60 bg-gradient-to-br from-primary/15 to-brand-cyan/15"
              aria-hidden="true"
            />
            <Card className="relative gap-0 overflow-hidden border border-border py-0 shadow-md ring-0">
              {!imgError ? (
                <img
                  src={SITE_META.heroPortraitSrc}
                  alt={`Portrait of ${SITE_META.fullName}`}
                  className="aspect-[4/4.4] w-full object-cover object-[center_15%]"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div
                  className="flex aspect-[4/4.4] w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-secondary to-background p-6 text-center text-muted-foreground"
                  role="img"
                  aria-label="Portrait Placeholder"
                >
                  <div className="flex size-20 items-center justify-center rounded-full border border-border bg-card text-primary shadow-xs">
                    <User className="size-10 stroke-[1.5]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-brand-navy">
                      Portrait Placeholder
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      public/assets/images/cartoon-wildan.png
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 border-t border-border bg-card px-4 py-3 font-mono text-xs font-medium text-brand-navy">
                <span className="size-2 rounded-full bg-brand-cyan" />
                <span>DATA SCIENTIST</span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="inline-flex flex-col items-center gap-1.5 font-mono text-xs text-muted-foreground transition-all hover:translate-y-0.5 hover:text-primary"
        >
          <span>SCROLL</span>
          <ArrowDown className="size-4" />
        </a>
      </div>
    </section>
  );
}
