'use client';

import { useInView, useReducedMotion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { site } from '@/lib/site';

type Tone = 'default' | 'muted' | 'accent' | 'warn' | 'success';

interface Line {
  text: string;
  tone?: Tone;
  /** Milliseconds to wait before this line appears. */
  delay?: number;
}

/** The real client output (see src/client/cli.ts in the package), with an example name and times. */
const OUTPUT: Line[] = [
  { text: '' },
  { text: 'open-tunnel  sharing localhost:3000', delay: 500 },
  { text: '' },
  { text: '  https://swift-otter-4821.rogers-tunnel.duckdns.org', tone: 'accent', delay: 250 },
  { text: '' },
  { text: '  Anonymous link: expires at 17:42 (60 min). Visitors see a warning page first.', tone: 'muted' },
  { text: '  ⚠ Anyone with this link can open your app. Dev servers may expose source', tone: 'warn' },
  { text: '    files and any env values bundled into the page.', tone: 'warn' },
  { text: '  Press Ctrl+C to stop sharing.', tone: 'muted' },
  { text: '' },
  { text: '16:42:07  GET /', tone: 'success', delay: 900 },
  { text: '16:42:07  GET /assets/index.js', tone: 'success', delay: 600 },
  { text: '16:42:08  GET /ws', tone: 'success', delay: 600 },
];

const COMMAND = site.command;
const START_DELAY_MS = 300;
const TYPE_MS = 35;
const AFTER_TYPING_MS = 450;
const DEFAULT_LINE_MS = 60;

interface Frame {
  typed: number;
  shown: number;
}

const START: Frame = { typed: 0, shown: 0 };
const FINAL: Frame = { typed: COMMAND.length, shown: OUTPUT.length };

const toneClass: Record<Tone, string> = {
  default: 'text-fd-foreground',
  muted: 'text-fd-muted-foreground',
  accent: 'text-brand font-medium',
  warn: 'text-amber-600 dark:text-amber-300/90',
  success: 'text-fd-foreground/80',
};

function Screen({ frame, caret }: { frame: Frame; caret: boolean }) {
  const typing = frame.typed < COMMAND.length || frame.shown === 0;

  return (
    <div className="w-max min-w-full whitespace-pre">
      <div>
        <span className="text-success">~/my-app</span>
        <span className="text-fd-muted-foreground"> $ </span>
        <span>{COMMAND.slice(0, frame.typed)}</span>
        {caret && typing ? (
          <span className="terminal-caret ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-fd-foreground/80" />
        ) : null}
      </div>
      {OUTPUT.slice(0, frame.shown).map((line, index) => (
        <div key={index} className={toneClass[line.tone ?? 'default']}>
          {line.text || ' '}
        </div>
      ))}
    </div>
  );
}

/** A terminal window that types the hero command and prints the client's output once in view. */
export function TerminalDemo({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [frame, setFrame] = useState<Frame>(START);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    let at = START_DELAY_MS;
    for (let typed = 1; typed <= COMMAND.length; typed++) {
      at += TYPE_MS;
      timers.push(setTimeout(() => setFrame({ typed, shown: 0 }), at));
    }
    at += AFTER_TYPING_MS;
    OUTPUT.forEach((line, index) => {
      at += line.delay ?? DEFAULT_LINE_MS;
      timers.push(setTimeout(() => setFrame({ typed: COMMAND.length, shown: index + 1 }), at));
    });

    return () => timers.forEach(clearTimeout);
  }, [inView, reduceMotion, run]);

  const visible = reduceMotion ? FINAL : frame;

  function replay() {
    setFrame(START);
    setRun((value) => value + 1);
  }

  return (
    <figure
      ref={ref}
      className={cn(
        'overflow-hidden rounded-xl border border-fd-border bg-fd-card text-left shadow-2xl shadow-black/5 dark:shadow-black/40',
        className,
      )}
    >
      <figcaption className="sr-only">
        Terminal demo: running the command prints a public HTTPS link for localhost:3000, a reminder
        that anyone with the link can open the app, and then one log line per visitor request.
      </figcaption>
      <div className="flex h-11 items-center gap-2 border-b border-fd-border px-4">
        <span className="size-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="size-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="size-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 truncate font-mono text-xs text-fd-muted-foreground" aria-hidden="true">
          my-app: open-tunnel
        </span>
        <button
          type="button"
          onClick={replay}
          disabled={Boolean(reduceMotion)}
          className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground disabled:pointer-events-none disabled:opacity-0"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Replay
        </button>
      </div>
      {/* Lines never wrap: on narrow screens the terminal scrolls sideways, like a real one. */}
      <div
        className="grid overflow-x-auto p-4 font-mono text-[13px] leading-6 scrollbar-thin sm:p-6 sm:text-sm"
        aria-hidden="true"
      >
        {/* The invisible final frame reserves the height, so the animation causes no layout shift. */}
        <div className="invisible [grid-area:1/1]">
          <Screen frame={FINAL} caret={false} />
        </div>
        <div className="[grid-area:1/1]">
          <Screen frame={visible} caret={!reduceMotion} />
        </div>
      </div>
    </figure>
  );
}
