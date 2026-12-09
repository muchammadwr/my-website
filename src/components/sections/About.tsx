import { useState } from "react";
import { User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  EDUCATION_LIST,
  PORTFOLIO_STATS,
  PROFILE_METADATA,
  SITE_META,
} from "@/data/profile";

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-border bg-card py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1160px] px-6">
        <header className="mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold tracking-wider text-primary">
            // PROFILE
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            About Me.
          </h2>
        </header>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[320px_1fr] lg:gap-12">
          {/* Sidebar Card */}
          <aside className="mx-auto w-full max-w-[420px] lg:mx-0">
            <Card className="border border-border bg-secondary p-5 shadow-xs ring-0">
              <div className="overflow-hidden rounded-lg border border-border">
                {!imgError ? (
                  <img
                    src={SITE_META.aboutPortraitSrc}
                    alt={SITE_META.fullName}
                    className="aspect-square w-full object-cover object-[center_15%]"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col items-center justify-center gap-2.5 bg-background p-4 text-center text-muted-foreground">
                    <div className="flex size-16 items-center justify-center rounded-full border border-border bg-card text-primary">
                      <User className="size-8 stroke-[1.5]" />
                    </div>
                    <span className="font-mono text-xs">MW // PROFILE</span>
                    <span className="font-mono text-[11px] opacity-75">
                      professional-wildan.png
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-3.5">
                {PROFILE_METADATA.map((item, idx) => (
                  <div key={item.label}>
                    {idx > 0 && <Separator className="mb-3.5" />}
                    <span className="block font-mono text-[11px] font-semibold tracking-wider text-primary">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-brand-navy">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </aside>

          {/* Main Narrative + Stats + Education */}
          <div className="flex flex-col gap-8">
            <div className="space-y-4 text-base leading-relaxed text-foreground">
              <p>
                With an interdisciplinary foundation bridging{" "}
                <strong className="font-semibold text-brand-navy">
                  Management and Informatics
                </strong>
                , I approach data problems from both a technical and strategic
                business perspective. Rather than treating data analysis as
                isolated code execution, I focus on framing the right business
                questions first.
              </p>
              <p>
                My work spans end-to-end{" "}
                <strong className="font-semibold text-brand-navy">
                  exploratory data analysis, statistical hypothesis testing,
                  business intelligence reporting, and machine learning
                </strong>
                . Whether diagnosing customer complaint drivers, evaluating
                financial profitability scenarios, or segmenting customer
                behavior with unsupervised clustering, I build transparent
                analytical workflows that support confident, data-driven
                decision-making.
              </p>
            </div>

            {/* Stats Grid */}
            <div
              className="grid grid-cols-2 gap-3.5 sm:grid-cols-4"
              aria-label="Portfolio Metrics"
            >
              {PORTFOLIO_STATS.map((stat) => (
                <Card
                  key={stat.label}
                  className="border border-border bg-background py-5 shadow-none ring-0"
                >
                  <CardContent className="flex flex-col gap-1.5 px-4">
                    <span className="text-2xl font-extrabold leading-none text-primary sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="font-mono text-xs leading-snug text-muted-foreground">
                      {stat.label}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Education Card */}
            <Card className="border border-border bg-background p-6 shadow-none ring-0 transition-colors hover:border-primary">
              <div className="mb-4">
                <Badge
                  variant="secondary"
                  className="rounded-sm bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary"
                >
                  EDUCATION
                </Badge>
              </div>

              <div className="flex flex-col gap-5">
                {EDUCATION_LIST.map((edu, idx) => (
                  <div key={edu.degree}>
                    {idx > 0 && <Separator className="mb-5" />}
                    <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-brand-navy">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-semibold text-primary/85">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {edu.isThesis && (
                        <strong className="font-semibold text-foreground">
                          Thesis:{" "}
                        </strong>
                      )}
                      {edu.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
