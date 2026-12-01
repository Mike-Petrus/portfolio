import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import type { Project } from '../types/project';
import { GitHubIcon } from './SocialIcons';

interface FeaturedSpotlightProps {
  readonly projects: readonly Project[];
  readonly onSelectProject: (project: Project) => void;
}

export function FeaturedSpotlight({
  projects,
  onSelectProject,
}: FeaturedSpotlightProps) {
  return (
    <section
      id="projects"
      aria-labelledby="featured-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#A78BFA]">
            Selected Work
          </p>
          <h2
            id="featured-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-[#F4F3F8] sm:text-3xl"
          >
            Featured Projects Spotlight
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#A19CB2]">
          Select either showcase to inspect its architecture breakdown, media gallery, and README excerpt.
        </p>
      </div>

      <div className="space-y-8">
        {projects.map((project) => {
          const isPrimary = project.spotlightRank === 'primary';

          return (
            <article
              key={project.id}
              className={`group relative rounded-xl border bg-[#13111C] p-6 transition-colors sm:p-8 ${
                isPrimary
                  ? 'border-[#5B21B6]/70 hover:border-[#A78BFA]/80'
                  : 'border-[#262138] hover:border-[#6D28D9]'
              }`}
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Main Info */}
                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${
                          isPrimary
                            ? 'bg-[#5B21B6] text-[#F4F3F8]'
                            : 'border border-[#262138] bg-[#0A090F] text-[#A78BFA]'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {isPrimary ? 'Primary Spotlight' : 'Secondary Spotlight'}
                        </span>
                      </span>

                      <span className="font-mono text-xs text-[#A19CB2]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#F4F3F8] sm:text-3xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="cursor-pointer text-left transition-colors hover:text-[#A78BFA] focus-visible:rounded"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#A78BFA]">
                      {project.tagline}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#A19CB2] sm:text-base">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {project.highlights.slice(0, 3).map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-[#F4F3F8]/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#262138] pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isPrimary
                          ? 'bg-[#5B21B6] text-[#F4F3F8] hover:bg-[#6D28D9]'
                          : 'border border-[#5B21B6] bg-[#5B21B6]/20 text-[#F4F3F8] hover:bg-[#5B21B6]'
                      }`}
                    >
                      <span>Open Project Breakdown</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#262138] bg-[#0A090F] px-4 py-2.5 text-sm font-medium text-[#A19CB2] transition-colors hover:border-[#6D28D9] hover:text-[#F4F3F8]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Right Column: Tech Stack & Interactive Preview Card */}
                <div className="flex flex-col justify-between gap-5 rounded-lg border border-[#262138] bg-[#0A090F] p-5 lg:col-span-4">
                  <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#A19CB2]">
                      Stack &amp; Focus
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.techTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#262138] bg-[#13111C] px-2.5 py-1 font-mono text-xs text-[#F4F3F8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group/preview flex cursor-pointer flex-col items-start justify-between rounded-lg border border-dashed border-[#262138] bg-[#13111C]/70 p-4 text-left transition-colors hover:border-[#A78BFA]/70 hover:bg-[#13111C]"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
                      Interactive Modal
                    </span>
                    <span className="mt-1.5 text-sm font-medium text-[#F4F3F8]">
                      Overview, Media &amp; README
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#A19CB2] transition-colors group-hover/preview:text-[#A78BFA]">
                      <span>
                        {project.gallery.length} gallery slots &amp; technical notes
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
