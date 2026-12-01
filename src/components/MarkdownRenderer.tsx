import type { ReactNode } from 'react';
import { Maximize2 } from 'lucide-react';
import type { LightboxItem } from '../types/project';
import { MermaidDiagram } from './MermaidDiagram';

interface MarkdownRendererProps {
  readonly content: string;
  readonly onImageClick?: (image: LightboxItem) => void;
}

type MarkdownBlock =
  | { readonly type: 'heading'; readonly level: 1 | 2 | 3; readonly text: string }
  | { readonly type: 'paragraph'; readonly text: string }
  | { readonly type: 'unordered-list'; readonly items: readonly string[] }
  | { readonly type: 'ordered-list'; readonly items: readonly string[] }
  | { readonly type: 'blockquote'; readonly text: string }
  | { readonly type: 'code'; readonly language: string; readonly code: string }
  | { readonly type: 'image'; readonly alt: string; readonly src: string }
  | { readonly type: 'hr' };

function isSafeUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

function renderMarkdownImage(
  src: string,
  alt: string,
  key: string,
  onImageClick?: (image: LightboxItem) => void,
  isBlock = false
): ReactNode {
  const trimmedSrc = src.trim();
  if (!isSafeUrl(trimmedSrc)) {
    return alt;
  }

  const label = alt.trim() || 'Project image';

  const button = (
    <button
      key={isBlock ? undefined : key}
      type="button"
      onClick={() =>
        onImageClick?.({
          src: trimmedSrc,
          alt: label,
          caption: alt.trim() || undefined,
        })
      }
      aria-label={`Expand ${label} in fullscreen lightbox`}
      className={`group relative block overflow-hidden rounded-lg border border-[#262138] bg-[#0A090F] transition-colors hover:border-[#6D28D9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
        onImageClick ? 'cursor-zoom-in' : 'cursor-default'
      } ${isBlock ? 'w-full' : 'my-2 inline-block max-w-full align-middle'}`}
    >
      <img
        src={trimmedSrc}
        alt={label}
        loading="lazy"
        className="mx-auto max-h-[420px] w-full object-contain"
      />
      {onImageClick ? (
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#262138] bg-[#13111C]/90 px-2 py-1 font-mono text-[11px] font-medium text-[#F4F3F8] opacity-80 shadow-md transition-opacity group-hover:border-[#6D28D9] group-hover:opacity-100">
          <Maximize2 className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
          <span>Expand</span>
        </span>
      ) : null}
    </button>
  );

  if (!isBlock) {
    return button;
  }

  return (
    <figure key={key} className="space-y-2">
      {button}
      {alt.trim() ? (
        <figcaption className="text-center text-xs text-[#A19CB2]">
          {alt.trim()}
        </figcaption>
      ) : null}
    </figure>
  );
}

function renderInlineMarkdown(
  text: string,
  keyPrefix: string,
  onImageClick?: (image: LightboxItem) => void
): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenPattern =
    /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = tokenPattern.exec(text);
  let tokenIndex = 0;

  while (match !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${tokenIndex}`;
    tokenIndex += 1;

    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={key}
          className="rounded border border-[#262138] bg-[#0A090F] px-1.5 py-0.5 font-mono text-[0.85em] text-[#A78BFA]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key} className="font-semibold text-[#F4F3F8]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key} className="italic text-[#F4F3F8]/90">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('![')) {
      const closeBracket = token.indexOf('](');
      if (closeBracket !== -1) {
        const alt = token.slice(2, closeBracket);
        const src = token.slice(closeBracket + 2, -1);
        nodes.push(renderMarkdownImage(src, alt, key, onImageClick, false));
      } else {
        nodes.push(token);
      }
    } else if (token.startsWith('[')) {
      const closeBracket = token.indexOf('](');
      if (closeBracket !== -1) {
        const label = token.slice(1, closeBracket);
        const url = token.slice(closeBracket + 2, -1);
        if (isSafeUrl(url)) {
          nodes.push(
            <a
              key={key}
              href={url}
              target={url.startsWith('/') ? undefined : '_blank'}
              rel={url.startsWith('/') ? undefined : 'noopener noreferrer'}
              className="text-[#A78BFA] underline decoration-[#5B21B6] underline-offset-4 transition-colors hover:text-[#F4F3F8]"
            >
              {label}
            </a>
          );
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    }

    lastIndex = match.index + token.length;
    match = tokenPattern.exec(text);
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function parseMarkdownBlocks(markdown: string): readonly MarkdownBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: MarkdownBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? '';
    const trimmed = line.trim();

    if (trimmed === '') {
      index += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length) {
        const current = lines[index] ?? '';
        if (current.trim().startsWith('```')) {
          index += 1;
          break;
        }
        codeLines.push(current);
        index += 1;
      }
      blocks.push({
        type: 'code',
        language,
        code: codeLines.join('\n'),
      });
      continue;
    }

    if (trimmed === '---' || trimmed === '***') {
      blocks.push({ type: 'hr' });
      index += 1;
      continue;
    }

    const standaloneImageMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (standaloneImageMatch) {
      blocks.push({
        type: 'image',
        alt: standaloneImageMatch[1] ?? '',
        src: standaloneImageMatch[2] ?? '',
      });
      index += 1;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      blocks.push({ type: 'heading', level: 3, text: trimmed.slice(4).trim() });
      index += 1;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      blocks.push({ type: 'heading', level: 2, text: trimmed.slice(3).trim() });
      index += 1;
      continue;
    }

    if (trimmed.startsWith('# ')) {
      blocks.push({ type: 'heading', level: 1, text: trimmed.slice(2).trim() });
      index += 1;
      continue;
    }

    if (trimmed.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (index < lines.length) {
        const current = (lines[index] ?? '').trim();
        if (!current.startsWith('> ')) {
          break;
        }
        quoteLines.push(current.slice(2));
        index += 1;
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ') });
      continue;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const items: string[] = [];
      while (index < lines.length) {
        const current = (lines[index] ?? '').trim();
        if (!current.startsWith('- ') && !current.startsWith('* ')) {
          break;
        }
        items.push(current.slice(2).trim());
        index += 1;
      }
      blocks.push({ type: 'unordered-list', items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length) {
        const current = (lines[index] ?? '').trim();
        const orderedMatch = /^\d+\.\s+(.*)$/.exec(current);
        if (!orderedMatch) {
          break;
        }
        items.push((orderedMatch[1] ?? '').trim());
        index += 1;
      }
      blocks.push({ type: 'ordered-list', items });
      continue;
    }

    const paragraphLines: string[] = [];
    while (index < lines.length) {
      const current = (lines[index] ?? '').trim();
      if (
        current === '' ||
        current.startsWith('#') ||
        current.startsWith('```') ||
        current.startsWith('> ') ||
        current.startsWith('- ') ||
        current.startsWith('* ') ||
        /^\d+\.\s+/.test(current) ||
        /^!\[[^\]]*\]\([^)]+\)$/.test(current) ||
        current === '---'
      ) {
        break;
      }
      paragraphLines.push(current);
      index += 1;
    }
    blocks.push({ type: 'paragraph', text: paragraphLines.join(' ') });
  }

  return blocks;
}

export function MarkdownRenderer({
  content,
  onImageClick,
}: MarkdownRendererProps) {
  const blocks = parseMarkdownBlocks(content);

  return (
    <div className="space-y-4 text-sm leading-relaxed text-[#A19CB2]">
      {blocks.map((block, index) => {
        const key = `md-block-${index}`;

        switch (block.type) {
          case 'heading': {
            if (block.level === 1) {
              return (
                <h3
                  key={key}
                  className="border-b border-[#262138] pb-2 text-xl font-bold text-[#F4F3F8]"
                >
                  {renderInlineMarkdown(block.text, key, onImageClick)}
                </h3>
              );
            }
            if (block.level === 2) {
              return (
                <h4
                  key={key}
                  className="pt-2 text-base font-semibold text-[#F4F3F8]"
                >
                  {renderInlineMarkdown(block.text, key, onImageClick)}
                </h4>
              );
            }
            return (
              <h5
                key={key}
                className="pt-1 text-sm font-semibold uppercase tracking-wide text-[#A78BFA]"
              >
                {renderInlineMarkdown(block.text, key, onImageClick)}
              </h5>
            );
          }

          case 'paragraph':
            return (
              <p key={key} className="leading-relaxed text-[#A19CB2]">
                {renderInlineMarkdown(block.text, key, onImageClick)}
              </p>
            );

          case 'unordered-list':
            return (
              <ul key={key} className="list-disc space-y-1.5 pl-5 text-[#A19CB2]">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-li-${itemIdx}`}>
                    {renderInlineMarkdown(
                      item,
                      `${key}-li-${itemIdx}`,
                      onImageClick
                    )}
                  </li>
                ))}
              </ul>
            );

          case 'ordered-list':
            return (
              <ol key={key} className="list-decimal space-y-1.5 pl-5 text-[#A19CB2]">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-ol-${itemIdx}`}>
                    {renderInlineMarkdown(
                      item,
                      `${key}-ol-${itemIdx}`,
                      onImageClick
                    )}
                  </li>
                ))}
              </ol>
            );

          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="rounded-r-lg border-l-2 border-[#6D28D9] bg-[#0A090F] px-4 py-3 text-sm text-[#F4F3F8]/90"
              >
                {renderInlineMarkdown(block.text, key, onImageClick)}
              </blockquote>
            );

          case 'code': {
            const normalizedLang = block.language.trim().toLowerCase();
            if (
              normalizedLang === 'mermaid' ||
              normalizedLang === 'language-mermaid'
            ) {
              return (
                <MermaidDiagram
                  key={key}
                  chart={block.code}
                  onExpand={onImageClick}
                />
              );
            }

            return (
              <div
                key={key}
                className="overflow-hidden rounded-lg border border-[#262138] bg-[#0A090F]"
              >
                {block.language ? (
                  <div className="border-b border-[#262138] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
                    {block.language}
                  </div>
                ) : null}
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#F4F3F8]">
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          }

          case 'image':
            return renderMarkdownImage(
              block.src,
              block.alt,
              key,
              onImageClick,
              true
            );

          case 'hr':
            return <hr key={key} className="border-[#262138]" />;
        }
      })}
    </div>
  );
}
