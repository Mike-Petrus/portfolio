import type { MouseEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  Code2,
  Cpu,
  Download,
  Layers,
  X,
} from 'lucide-react';
import type { ResumeStatus } from '../hooks/useResumeDownload';
import type { SiteProfile } from '../types/project';

interface HeroProps {
  readonly profile: SiteProfile;
  readonly resumeStatus: ResumeStatus;
  readonly onResumeClick: (event?: MouseEvent<HTMLElement>) => Promise<void>;
  readonly onDismissResumeNotice: () => void;
}

export function Hero({
  profile,
  resumeStatus,
  onResumeClick,
  onDismissResumeNotice,
}: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-[#262138] bg-[#0A090F]"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core Intro & Actions */}
          <div className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#262138] bg-[#13111C] px-3.5 py-1.5 font-mono text-xs font-medium text-[#A78BFA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6D28D9]" aria-hidden="true" />
              <span>{profile.locationOrFocus}</span>
            </p>

            <h1
              id="hero-heading"
              className="text-4xl font-bold tracking-tight text-[#F4F3F8] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              {profile.name}
              <span className="mt-2 block text-2xl font-semibold text-[#A19CB2] sm:text-3xl">
                {profile.roleTitle}
              </span>
            </h1>

            <p className="mt-5 font-mono text-sm text-[#A78BFA]">{profile.heroSubtitle}</p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A19CB2] sm:text-lg">
              {profile.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={profile.resumePath}
                onClick={(event) => {
                  void onResumeClick(event);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-3 text-sm font-semibold text-[#F4F3F8] transition-colors hover:bg-[#6D28D9] focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A090F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {resumeStatus === 'checking' ? 'Checking Resume...' : 'Download Resume'}
                </span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-[#262138] bg-[#13111C] px-5 py-3 text-sm font-semibold text-[#F4F3F8] transition-colors hover:border-[#6D28D9] hover:text-[#A78BFA]"
              >
                <span>View Projects</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {resumeStatus === 'missing' ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex items-start justify-between gap-3 rounded-lg border border-[#5B21B6]/60 bg-[#13111C] px-4 py-3 text-sm text-[#F4F3F8]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F4F3F8]">
                      Resume PDF not uploaded yet
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#A19CB2]">
                      Placeholder notice: add <code className="font-mono text-[#A78BFA]">resume.pdf</code> inside{' '}
                      <code className="font-mono text-[#A78BFA]">public/</code> to enable direct downloads from{' '}
                      <code className="font-mono text-[#A78BFA]">/resume.pdf</code>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDismissResumeNotice}
                  aria-label="Dismiss resume notice"
                  className="cursor-pointer rounded p-1 text-[#A19CB2] transition-colors hover:bg-[#1A1726] hover:text-[#F4F3F8]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>

          {/*
            Right Column: Modular Architecture Summary Panel
            V2 Extension Slot: Replace or hydrate this container with an interactive
            3D canvas (e.g., Three.js / React Three Fiber) in a future phase without
            restructuring surrounding sections.
          */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#262138] bg-[#13111C] p-6">
              <div className="flex items-center justify-between border-b border-[#262138] pb-4">
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#A78BFA]">
                  Core Engineering Focus
                </span>
                <span className="font-mono text-xs text-[#A19CB2]">{profile.domain}</span>
              </div>

              <ul className="mt-5 space-y-4">
                <li className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#262138] bg-[#0A090F] text-[#A78BFA]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#F4F3F8]">
                      Gameplay &amp; Systems Architecture
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#A19CB2]">
                      Decoupled C# simulation layers, deterministic command queues, and testable state machines.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#262138] bg-[#0A090F] text-[#A78BFA]">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#F4F3F8]">
                      Graphics &amp; Low-Level C++
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#A19CB2]">
                      Custom 3D math, software rasterization, depth buffering, and SDL3 rendering pipelines.
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#262138] bg-[#0A090F] text-[#A78BFA]">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[#F4F3F8]">
                      Full-Stack &amp; Developer Tooling
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#A19CB2]">
                      Strict TypeScript web apps, CI data validators, and clean telemetry pipelines.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
