import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types/project';
import { GitHubIcon } from './SocialIcons';

interface AdditionalProjectsProps {
  readonly projects: readonly Project[];
  readonly onSelectProject: (project: Project) => void;
}

export function AdditionalProjects({
  projects,
  onSelectProject,
}: AdditionalProjectsProps) {
  return (
    <section
      aria-labelledby="additional-projects-heading"
      className="mx-auto max-w-6xl border-t border-[#262138] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#A78BFA]">
            Engineering &amp; Tooling
          </p>
          <h2
            id="additional-projects-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#F4F3F8] sm:text-3xl"
          >
            Additional Projects
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#A19CB2]">
          Distributed systems and full-stack software engineering projects spanning consensus protocols, networking, and web services.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-[#262138] bg-[#13111C] p-6 transition-colors hover:border-[#6D28D9]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-md border border-[#262138] bg-[#0A090F] px-2.5 py-1 font-mono text-xs text-[#A78BFA]">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#F4F3F8]">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="cursor-pointer text-left transition-colors hover:text-[#A78BFA]"
                >
                  {project.title}
                </button>
              </h3>

              <p className="mt-1 text-xs font-medium text-[#A19CB2]">{project.tagline}</p>

              <p className="mt-3 text-sm leading-relaxed text-[#A19CB2]">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-[#262138] bg-[#0A090F] px-2 py-0.5 font-mono text-xs text-[#F4F3F8]/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#262138] pt-4">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#A78BFA] transition-colors hover:text-[#F4F3F8]"
              >
                <span>Quick Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A19CB2] transition-colors hover:text-[#F4F3F8]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
