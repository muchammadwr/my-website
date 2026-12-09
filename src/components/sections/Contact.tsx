import { Mail } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="bg-card py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-6">
        <div className="contact-banner-bg rounded-2xl px-6 py-12 text-center text-white shadow-md sm:px-12 sm:py-16">
          <div className="mx-auto max-w-2xl">
            <span className="mb-3.5 inline-block font-mono text-xs font-semibold tracking-wider text-cyan-200">
              // COLLABORATE
            </span>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s Turn Data Into Impact.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-white/90 sm:text-lg">
              Interested in data science, analytics, machine learning, or
              meaningful business challenges? Let&apos;s connect and explore
              opportunities to create value through data.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="mailto:muchammadwr@gmail.com"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "h-11 gap-2 bg-white px-6 font-semibold text-[#0B2545] hover:bg-[#EAF3FF]",
                )}
              >
                <Mail className="size-4" />
                <span>Email Me</span>
              </a>

              <a
                href="https://linkedin.com/in/muchammadwr"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-white/45 bg-white/10 px-6 font-semibold text-white hover:border-white hover:bg-white/20 hover:text-white",
                )}
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/muchammadwr"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-white/45 bg-white/10 px-6 font-semibold text-white hover:border-white hover:bg-white/20 hover:text-white",
                )}
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
