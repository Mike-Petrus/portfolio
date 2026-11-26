import { useState } from 'react';
import type { MouseEvent } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import type { SiteProfile } from '../types/project';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface HeaderProps {
  readonly profile: SiteProfile;
  readonly onResumeClick: (event?: MouseEvent<HTMLElement>) => Promise<void>;
}

export function Header({ profile, onResumeClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileResumeClick = async (event: MouseEvent<HTMLButtonElement>) => {
    setMobileMenuOpen(false);
    await onResumeClick(event);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#262138] bg-[#0A090F]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-base font-semibold tracking-tight text-[#F4F3F8] transition-colors hover:text-[#A78BFA]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#262138] bg-[#13111C] font-mono text-xs font-semibold text-[#A78BFA] transition-colors group-hover:border-[#6D28D9]">
            MP
          </span>
          <span>{profile.name}</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <a
            href="#projects"
            className="text-sm font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            Projects
          </a>

          <button
            type="button"
            onClick={(event) => {
              void onResumeClick(event);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <span className="h-4 w-px bg-[#262138]" aria-hidden="true" />

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#262138] bg-[#13111C] p-2 text-[#F4F3F8] transition-colors hover:border-[#6D28D9] hover:text-[#A78BFA] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-[#262138] bg-[#13111C] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#F4F3F8] transition-colors hover:bg-[#1A1726] hover:text-[#A78BFA]"
            >
              Projects
            </a>

            <button
              type="button"
              onClick={(event) => {
                void handleMobileResumeClick(event);
              }}
              className="flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-[#F4F3F8] transition-colors hover:bg-[#1A1726] hover:text-[#A78BFA]"
            >
              <FileText className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#A19CB2] transition-colors hover:bg-[#1A1726] hover:text-[#A78BFA]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#A19CB2] transition-colors hover:bg-[#1A1726] hover:text-[#A78BFA]"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
