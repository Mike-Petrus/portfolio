import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Image as ImageIcon,
  Layers,
  X,
} from 'lucide-react';
import type { LightboxItem, Project } from '../types/project';
import { MarkdownRenderer } from './MarkdownRenderer';
import { MediaGallery } from './MediaGallery';
import { MediaLightbox } from './MediaLightbox';
import { GitHubIcon } from './SocialIcons';

type ModalTab = 'overview' | 'media' | 'readme';

interface ProjectModalProps {
  readonly project: Project | null;
  readonly onClose: () => void;
}

const TABS: readonly {
  readonly id: ModalTab;
  readonly label: string;
  readonly shortLabel: string;
}[] = [
  { id: 'overview', label: 'Overview & Tech Breakdown', shortLabel: 'Overview' },
  { id: 'media', label: 'Media', shortLabel: 'Media' },
  { id: 'readme', label: 'README Excerpt', shortLabel: 'README' },
];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [lightbox, setLightbox] = useState<{
    readonly items: readonly LightboxItem[];
    readonly index: number;
  } | null>(null);

  const isLightboxOpen = lightbox !== null;

  useEffect(() => {
    setActiveTab('overview');
    setLightbox(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isLightboxOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, isLightboxOpen]);

  if (!project) {
    return null;
  }

  const hasMedia = Boolean(project.video) || project.gallery.length > 0;
  const visibleTabs = hasMedia
    ? TABS
    : TABS.filter((tab) => tab.id !== 'media');

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A090F]/80 p-3 backdrop-blur-sm sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={onClose}
      >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#262138] bg-[#13111C] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#262138] px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {project.featured ? (
                <span className="rounded-full bg-[#5B21B6] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#F4F3F8]">
                  {project.spotlightRank === 'primary'
                    ? 'Primary Spotlight'
                    : 'Secondary Spotlight'}
                </span>
              ) : null}
              <span className="font-mono text-xs text-[#A78BFA]">
                {project.category}
              </span>
              {project.status ? (
                <span className="font-mono text-xs text-[#A19CB2]">
                  • {project.status}
                </span>
              ) : null}
            </div>

            <h3
              id="project-modal-title"
              className="mt-2 text-xl font-bold tracking-tight text-[#F4F3F8] sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-[#A19CB2]">{project.tagline}</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-lg border border-[#262138] bg-[#0A090F] px-3 py-2 text-xs font-medium text-[#F4F3F8] transition-colors hover:border-[#6D28D9] hover:text-[#A78BFA] sm:inline-flex"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Repository</span>
                <ExternalLink className="h-3 w-3 text-[#A19CB2]" aria-hidden="true" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="cursor-pointer rounded-lg border border-[#262138] bg-[#0A090F] p-2 text-[#A19CB2] transition-colors hover:border-[#6D28D9] hover:text-[#F4F3F8]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="Project detail sections"
          className="flex shrink-0 overflow-x-auto border-b border-[#262138] bg-[#0A090F]/60 px-3 sm:px-6"
        >
          {visibleTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`tabpanel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 border-b-2 px-3 py-3 text-xs font-semibold transition-colors sm:flex-initial sm:justify-start sm:gap-2 sm:px-4 sm:text-sm ${
                  isActive
                    ? 'border-[#A78BFA] text-[#F4F3F8]'
                    : 'border-transparent text-[#A19CB2] hover:text-[#F4F3F8]'
                }`}
              >
                {tab.id === 'overview' ? (
                  <Layers className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                ) : null}
                {tab.id === 'media' ? (
                  <ImageIcon className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                ) : null}
                {tab.id === 'readme' ? (
                  <FileCode2 className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                ) : null}
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6">
          {activeTab === 'overview' ? (
            <div
              id="tabpanel-overview"
              role="tabpanel"
              aria-labelledby="tab-overview"
              className="space-y-8"
            >
              <div className="space-y-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
                  Architecture Overview
                </h4>
                <div className="space-y-3 text-sm leading-relaxed text-[#A19CB2] sm:text-base">
                  {project.overviewParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-[#F4F3F8]"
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

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#A78BFA]">
                  Tech Breakdown
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {project.techBreakdown.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-lg border border-[#262138] bg-[#0A090F] p-4"
                    >
                      <h5 className="font-mono text-xs font-semibold text-[#F4F3F8]">
                        {group.category}
                      </h5>
                      <ul className="mt-2.5 space-y-1.5">
                        {group.items.map((item) => (
                          <li key={item} className="text-xs text-[#A19CB2]">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {hasMedia && activeTab === 'media' ? (
            <div id="tabpanel-media" role="tabpanel" aria-labelledby="tab-media">
              <MediaGallery
                projectTitle={project.title}
                video={project.video}
                gallery={project.gallery}
                onOpenLightbox={(items, index) => setLightbox({ items, index })}
              />
            </div>
          ) : null}

          {activeTab === 'readme' ? (
            <div
              id="tabpanel-readme"
              role="tabpanel"
              aria-labelledby="tab-readme"
              className="space-y-4"
            >
              <div className="flex items-center justify-between rounded-lg border border-[#262138] bg-[#0A090F] px-4 py-2.5">
                <span className="font-mono text-xs text-[#A19CB2]">
                  Project README Excerpt
                </span>
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#A78BFA] hover:text-[#F4F3F8]"
                  >
                    <span>Full Repo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <div className="rounded-lg border border-[#262138] bg-[#13111C] p-5 sm:p-6">
                <MarkdownRenderer
                  content={project.readmeMarkdown}
                  onImageClick={(image) =>
                    setLightbox({ items: [image], index: 0 })
                  }
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>

      {lightbox ? (
        <MediaLightbox
          items={lightbox.items}
          currentIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          onNavigate={(nextIndex) =>
            setLightbox((current) =>
              current ? { ...current, index: nextIndex } : null
            )
          }
        />
      ) : null}
    </>
  );
}
