import { useCallback, useState } from 'react';
import type { MouseEvent } from 'react';

export type ResumeStatus = 'idle' | 'checking' | 'missing';

interface UseResumeDownloadResult {
  readonly status: ResumeStatus;
  readonly handleResumeClick: (event?: MouseEvent<HTMLElement>) => Promise<void>;
  readonly dismissNotice: () => void;
}

export function useResumeDownload(resumePath: string): UseResumeDownloadResult {
  const [status, setStatus] = useState<ResumeStatus>('idle');

  const dismissNotice = useCallback(() => {
    setStatus('idle');
  }, []);

  const handleResumeClick = useCallback(
    async (event?: MouseEvent<HTMLElement>) => {
      event?.preventDefault();
      if (status === 'checking') {
        return;
      }

      setStatus('checking');

      try {
        const response = await fetch(resumePath, {
          method: 'HEAD',
          cache: 'no-store',
        });

        const contentType = (response.headers.get('content-type') ?? '').toLowerCase();
        const isPdf = response.ok && contentType.includes('application/pdf');

        if (!isPdf) {
          setStatus('missing');
          return;
        }

        const anchor = document.createElement('a');
        anchor.href = resumePath;
        anchor.download = 'Mike_Petrus_Resume.pdf';
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        setStatus('idle');
      } catch {
        setStatus('missing');
      }
    },
    [resumePath, status]
  );

  return {
    status,
    handleResumeClick,
    dismissNotice,
  };
}
