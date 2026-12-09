import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { cn } from "cn";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROJECTS_DATA } from "@/data/projects";
import type { Project } from "@/types/portfolio";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto w-full max-w-[1160px] px-6">
        <header className="mb-12 max-w-2xl">
          <span className="mb-2.5 inline-block font-mono text-xs font-semibold tracking-wider text-primary">
            // PORTFOLIO
          </span>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Selected Works.
          </h2>
          <p className="text-base text-muted-foreground">
            Data-driven projects exploring business problems, analytical
            methods, and predictive solutions.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_DATA.map((project) => (
            <Card
              key={project.id}
              className="group flex flex-col gap-0 border border-border bg-card p-4.5 shadow-xs ring-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
            >
              {/* Preview Media */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`View details for ${project.title}`}
                className="mb-4 aspect-video w-full overflow-hidden rounded-lg border border-border bg-secondary text-left focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="size-full transition-transform duration-300 group-hover:scale-[1.03]">
                  <ProjectVisual
                    image={project.image}
                    title={project.title}
                    visualType={project.visualType}
                  />
                </div>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col">
                <span className="mb-1.5 font-mono text-[11px] font-semibold tracking-wider text-primary">
                  {project.number} // {project.category.toUpperCase()}
                </span>

                <h3 className="mb-2 text-base font-bold leading-snug text-brand-navy">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left transition-colors hover:text-primary"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mb-4 line-clamp-4 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-[11px] font-normal text-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge
                      variant="outline"
                      className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-[11px] font-normal text-muted-foreground"
                    >
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy transition-colors hover:text-primary"
                  >
                    <GitHubIcon className="size-3.5" />
                    <span>GitHub Repository</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-colors hover:underline"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Project Detail Dialog */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto border border-border bg-card p-0 sm:max-w-2xl">
          {selectedProject && (
            <>
              <DialogHeader className="border-b border-border bg-secondary px-6 py-5 pr-12">
                <span className="font-mono text-xs font-bold tracking-wider text-primary">
                  PROJECT {selectedProject.number} //{" "}
                  {selectedProject.category.toUpperCase()}
                </span>
                <DialogTitle className="text-xl font-bold leading-snug text-brand-navy">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Detailed overview and links for {selectedProject.title}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-5 p-6">
                <div className="aspect-[16/8.5] w-full overflow-hidden rounded-lg border border-border bg-secondary">
                  <ProjectVisual
                    image={selectedProject.image}
                    title={selectedProject.title}
                    visualType={selectedProject.visualType}
                  />
                </div>

                <div className="rounded-lg border border-border bg-secondary p-4 sm:p-5">
                  <h4 className="mb-2 font-mono text-xs font-semibold tracking-wider text-primary">
                    PROJECT SUMMARY
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground">
                    {selectedProject.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="rounded-sm bg-card px-2.5 py-1 font-mono text-xs text-brand-navy"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "gap-2 px-5",
                    )}
                  >
                    <GitHubIcon className="size-4" />
                    <span>GitHub Repository</span>
                  </a>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "gap-1.5 bg-card px-5",
                      )}
                    >
                      <span>Live Page</span>
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
