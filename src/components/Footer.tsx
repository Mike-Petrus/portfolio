import type { MouseEvent } from 'react';
import { FileText, Mail } from 'lucide-react';
import type { SiteProfile } from '../types/project';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

interface FooterProps {
  readonly profile: SiteProfile;
  readonly onResumeClick: (event?: MouseEvent<HTMLElement>) => Promise<void>;
}

export function Footer({ profile, onResumeClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#262138] bg-[#0A090F]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-[#F4F3F8]">
            {profile.name}{' '}
            <span className="font-normal text-[#A19CB2]">• {profile.domain}</span>
          </p>
          <p className="mt-1 text-xs text-[#A19CB2]">
            &copy; {currentYear} {profile.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${profile.email}`}
            title={
              profile.emailIsPlaceholder
                ? 'Placeholder email — update in src/data/site.ts'
                : undefined
            }
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{profile.email}</span>
          </a>

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={(event) => {
              void onResumeClick(event);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#A19CB2] transition-colors hover:text-[#A78BFA]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
