import { useEffect, useId, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { LightboxItem } from '../types/project';

interface MermaidDiagramProps {
  readonly chart: string;
  readonly onExpand?: (item: LightboxItem) => void;
}

type RenderState =
  | { readonly status: 'loading' }
  | { readonly status: 'ready'; readonly svg: string }
  | { readonly status: 'error'; readonly message: string };

let isMermaidInitialized = false;

/**
 * Renders a Mermaid diagram via dynamic import so Mermaid is code-split out of the main bundle.
 */
export function MermaidDiagram({ chart, onExpand }: MermaidDiagramProps) {
  const rawId = useId();
  const renderId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [state, setState] = useState<RenderState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    const renderDiagram = async () => {
      try {
        const { default: mermaid } = await import('mermaid');

        if (!isMermaidInitialized) {
          mermaid.initialize({
            startOnLoad: false,
            theme: 'dark',
            securityLevel: 'strict',
          });
          isMermaidInitialized = true;
        }

        const { svg } = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setState({ status: 'ready', svg });
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Failed to render diagram.';
          setState({ status: 'error', message });
        }
      }
    };

    void renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [chart, renderId]);

  const handleExpand = () => {
    if (state.status !== 'ready' || !onExpand) {
      return;
    }

    onExpand({
      kind: 'svg',
      svgHtml: state.svg.replaceAll(renderId, `${renderId}-lightbox`),
      alt: 'Mermaid architecture diagram',
      caption: 'Architecture Diagram — click outside or press Esc to close',
    });
  };

  return (
    <div className="overflow-hidden rounded-lg border border-[#262138] bg-[#0A090F]">
      <div className="flex items-center justify-between border-b border-[#262138] px-3.5 py-1.5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#A78BFA]">
          Mermaid Diagram
        </span>

        {state.status === 'ready' && onExpand ? (
          <button
            type="button"
            onClick={handleExpand}
            aria-label="Expand Mermaid diagram in fullscreen lightbox"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#262138] bg-[#13111C] px-2 py-0.5 font-mono text-[11px] text-[#F4F3F8] transition-colors hover:border-[#6D28D9] hover:text-[#A78BFA]"
          >
            <Maximize2 className="h-3 w-3 text-[#A78BFA]" aria-hidden="true" />
            <span>Expand</span>
          </button>
        ) : null}
      </div>

      {state.status === 'loading' ? (
        <div className="flex items-center justify-center p-8 font-mono text-xs text-[#A19CB2]">
          Rendering architecture diagram...
        </div>
      ) : state.status === 'error' ? (
        <div className="space-y-3 p-4">
          <p className="font-mono text-xs text-red-400">
            Diagram render error: {state.message}
          </p>
          <pre className="overflow-x-auto rounded border border-[#262138] bg-[#13111C] p-3 font-mono text-xs text-[#A19CB2]">
            <code>{chart}</code>
          </pre>
        </div>
      ) : (
        <div
          role={onExpand ? 'button' : undefined}
          tabIndex={onExpand ? 0 : undefined}
          aria-label={onExpand ? 'Expand architecture diagram' : undefined}
          onClick={onExpand ? handleExpand : undefined}
          onKeyDown={
            onExpand
              ? (event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleExpand();
                  }
                }
              : undefined
          }
          className={`overflow-x-auto p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full ${
            onExpand
              ? 'cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A78BFA]'
              : ''
          }`}
          dangerouslySetInnerHTML={{ __html: state.svg }}
        />
      )}
    </div>
  );
}
