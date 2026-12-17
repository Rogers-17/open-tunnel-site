'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';

type CopyState = 'idle' | 'copied' | 'failed';

const RESET_MS = 2000;

/** A shell command with a copy button. Copies exactly `command`, without the prompt. */
export function CopyCommand({ command, className }: { command: string; className?: string }) {
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), RESET_MS);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setState('copied');
    } catch {
      setState('failed');
    }
  }

  return (
    <div
      className={cn(
        'group flex w-full items-center gap-3 rounded-[10px] border border-fd-border bg-fd-card py-2 pr-2 pl-4 font-mono text-sm shadow-sm',
        className,
      )}
    >
      <span className="select-none text-fd-muted-foreground" aria-hidden="true">
        $
      </span>
      <code className="min-w-0 flex-1 overflow-x-auto py-1.5 whitespace-nowrap scrollbar-none">
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={state === 'copied' ? 'Copied' : 'Copy command'}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground sm:size-9"
      >
        {state === 'copied' ? (
          <Check className="size-4 text-brand" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === 'copied' ? 'Copied to clipboard' : state === 'failed' ? 'Copy failed. Select the text instead.' : ''}
      </span>
    </div>
  );
}
