export interface SiteProfile {
  readonly name: string;
  readonly domain: string;
  readonly roleTitle: string;
  readonly heroSubtitle: string;
  readonly heroDescription: string;
  readonly resumePath: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly email: string;
  readonly emailIsPlaceholder: boolean;
  readonly locationOrFocus: string;
}

export interface TechGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface ProjectVideo {
  readonly title: string;
  readonly youtubeId?: string;
  readonly localSrc?: string;
  readonly posterSrc?: string;
  readonly placeholderNote: string;
  readonly aspectRatio?: '16/9';
}

export interface ProjectImage {
  readonly id: string;
  readonly alt: string;
  readonly caption: string;
  readonly src?: string;
  readonly localSrc?: string;
  readonly placeholderLabel: string;
  readonly suggestedPath: string;
}

export type LightboxItem =
  | {
      readonly kind?: 'image';
      readonly src: string;
      readonly alt: string;
      readonly caption?: string;
    }
  | {
      readonly kind: 'svg';
      readonly svgHtml: string;
      readonly alt: string;
      readonly caption?: string;
    };

export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly kind: 'github' | 'demo' | 'docs';
}

export type SpotlightRank = 'primary' | 'secondary';

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly tagline: string;
  readonly category: string;
  readonly featured: boolean;
  readonly spotlightRank?: SpotlightRank;
  readonly summary: string;
  readonly overviewParagraphs: readonly string[];
  readonly highlights: readonly string[];
  readonly techTags: readonly string[];
  readonly techBreakdown: readonly TechGroup[];
  readonly repoUrl?: string;
  readonly links?: readonly ProjectLink[];
  readonly video?: ProjectVideo;
  readonly gallery: readonly ProjectImage[];
  readonly readmeMarkdown: string;
  readonly status?: string;
}
