import { EXPERIENCE_LIST } from "@/data/profile";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-border bg-card py-20 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1160px] px-6">
        <header className="mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold tracking-wider text-primary">
            03 // BACKGROUND
          </span>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Experience.
          </h2>
          <p className="text-base text-muted-foreground">
            Applied data science training, quantitative research, and business
            intelligence experience.
          </p>
        </header>

        <div className="relative flex max-w-[820px] flex-col gap-8 border-l border-border pl-7">
          {EXPERIENCE_LIST.map((exp, idx) => (
            <article
              key={`${exp.title}-${exp.organization}`}
              className={
                idx < EXPERIENCE_LIST.length - 1
                  ? "relative border-b border-border pb-8"
                  : "relative"
              }
            >
              <span
                className="absolute top-1.5 -left-[34px] size-3 rounded-full border-2 border-primary bg-card"
                aria-hidden="true"
              />
              <div className="mb-2.5 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">
                    {exp.title}
                  </h3>
                  <p className="text-sm font-semibold text-primary">
                    {exp.organization}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {exp.period}
                </span>
              </div>
              <p className="max-w-[72ch] text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                {exp.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
