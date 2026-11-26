import type { ReactNode } from 'react';

interface MarkdownRendererProps {
  readonly content: string;
}

type MarkdownBlock =
  | { readonly type: 'heading'; readonly level: 1 | 2 | 3; readonly text: string }
  | { readonly type: 'paragraph'; readonly text: string }
  | { readonly type: 'unordered-list'; readonly items: readonly string[] }
  | { readonly type: 'ordered-list'; readonly items: readonly string[] }
  | { readonly type: 'blockquote'; readonly text: string }
  | { readonly type: 'code'; readonly language: string; readonly code: string }
  | { readonly type: 'hr' };

function isSafeUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

function renderInlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenPattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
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

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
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
                  {renderInlineMarkdown(block.text, key)}
                </h3>
              );
            }
            if (block.level === 2) {
              return (
                <h4
                  key={key}
                  className="pt-2 text-base font-semibold text-[#F4F3F8]"
                >
                  {renderInlineMarkdown(block.text, key)}
                </h4>
              );
            }
            return (
              <h5
                key={key}
                className="pt-1 text-sm font-semibold uppercase tracking-wide text-[#A78BFA]"
              >
                {renderInlineMarkdown(block.text, key)}
              </h5>
            );
          }

          case 'paragraph':
            return (
              <p key={key} className="leading-relaxed text-[#A19CB2]">
                {renderInlineMarkdown(block.text, key)}
              </p>
            );

          case 'unordered-list':
            return (
              <ul key={key} className="list-disc space-y-1.5 pl-5 text-[#A19CB2]">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-li-${itemIdx}`}>
                    {renderInlineMarkdown(item, `${key}-li-${itemIdx}`)}
                  </li>
                ))}
              </ul>
            );

          case 'ordered-list':
            return (
              <ol key={key} className="list-decimal space-y-1.5 pl-5 text-[#A19CB2]">
                {block.items.map((item, itemIdx) => (
                  <li key={`${key}-ol-${itemIdx}`}>
                    {renderInlineMarkdown(item, `${key}-ol-${itemIdx}`)}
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
                {renderInlineMarkdown(block.text, key)}
              </blockquote>
            );

          case 'code':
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

          case 'hr':
            return <hr key={key} className="border-[#262138]" />;
        }
      })}
    </div>
  );
}
