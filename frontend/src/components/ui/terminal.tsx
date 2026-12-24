import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { FiCheck, FiCopy, FiRotateCcw, FiSkipForward } from 'react-icons/fi';
import { cn } from '@/lib/utils';

export interface TerminalProps {
  commands: string[];
  outputs?: Record<number, string[]>;
  username?: string;
  className?: string;
  typingSpeed?: number;
  delayBetweenCommands?: number;
  initialDelay?: number;
}

const NO_OUTPUTS: Record<number, string[]> = {};
const START = { i: 0, chars: 0, outs: 0, ran: false };

/** Resaltado sobrio: comando, textos entre comillas y banderas. */
function Highlighted({ text }: { text: string }) {
  // Las comillas se capturan completas, aunque tengan espacios dentro
  const parts = text.match(/"[^"]*"?|'[^']*'?|\s+|[^\s"']+/g) ?? [];
  let first = true;
  return (
    <>
      {parts.map((part, i) => {
        let color = 'text-[var(--color-paper-dim)]';
        if (/^["']/.test(part)) color = 'text-emerald-300';
        else if (part.startsWith('-')) color = 'text-[var(--color-muted)]';
        else if (/^(&&|\|\|?|;)$/.test(part)) {
          color = 'text-[var(--color-muted)]';
          first = true;
        } else if (first && part.trim()) {
          color = 'font-semibold text-[var(--color-paper)]';
          first = false;
        }
        return (
          <span key={i} className={color}>
            {part}
          </span>
        );
      })}
    </>
  );
}

export function Terminal({
  commands,
  outputs = NO_OUTPUTS,
  username = 'elias',
  className,
  typingSpeed = 45,
  delayBetweenCommands = 900,
  initialDelay = 400,
}: TerminalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(START);
  const [copied, setCopied] = useState(false);

  // Brillo que sigue al cursor, sin volver a renderizar
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const glow = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(52,211,153,0.08), transparent 70%)`;

  const last = commands.length - 1;
  const command = commands[pos.i] ?? '';
  const total = outputs[pos.i]?.length ?? 0;
  const done = Boolean(reduced) || last < 0 || (pos.i >= last && pos.ran && pos.outs >= total);
  const shown = reduced ? last : pos.i;

  useEffect(() => {
    if (!inView || done) return;
    let next = pos;
    let delay = typingSpeed;

    if (pos.chars < command.length) {
      next = { ...pos, chars: pos.chars + 1 };
      if (pos.chars === 0) delay = pos.i === 0 ? initialDelay : delayBetweenCommands;
      else delay += Math.random() * 30;
    } else if (!pos.ran) {
      next = { ...pos, ran: true };
      delay = 220;
    } else if (pos.outs < total) {
      next = { ...pos, outs: pos.outs + 1 };
      delay = 130;
    } else {
      next = { ...START, i: pos.i + 1 };
      delay = 100;
    }

    const timer = setTimeout(() => setPos(next), delay);
    return () => clearTimeout(timer);
  }, [inView, done, pos, command, total, typingSpeed, initialDelay, delayBetweenCommands]);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [pos]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(commands.join('\n'));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const skip = () => setPos({ i: last, chars: commands[last]?.length ?? 0, outs: outputs[last]?.length ?? 0, ran: true });

  const prompt = (
    <span className="select-none text-emerald-400">
      <span className="sr-only">{username}: </span>➜ <span className="text-[var(--color-muted)]">~ </span>
    </span>
  );
  const cursor = (
    <span aria-hidden="true" className={cn('ml-0.5 inline-block h-4 w-2 bg-emerald-400 align-middle', done && !reduced && 'animate-pulse')} />
  );
  const button = 'flex h-8 w-8 items-center justify-center rounded-full text-[var(--color-muted)] transition-colors hover:bg-white/10 hover:text-[var(--color-paper)]';

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
      onPointerLeave={() => {
        mouseX.set(-400);
        mouseY.set(-400);
      }}
      className={cn('relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[var(--color-ink-2)] font-mono text-[13px] shadow-2xl shadow-black/40', className)}
    >
      <motion.div aria-hidden="true" style={{ background: glow }} className="pointer-events-none absolute inset-0" />

      <div className="relative flex items-center justify-between border-b border-white/10 py-2 pl-5 pr-3">
        <span className="text-xs text-[var(--color-muted)]">
          {username}@macbook: ~
        </span>
        <div className="flex gap-1">
          {!done && (
            <button type="button" onClick={skip} aria-label="Saltar animación" title="Saltar" className={button}>
              <FiSkipForward />
            </button>
          )}
          {done && !reduced && (
            <button type="button" onClick={() => setPos(START)} aria-label="Repetir" title="Repetir" className={button}>
              <FiRotateCcw />
            </button>
          )}
          <button type="button" onClick={copy} aria-label={copied ? 'Comandos copiados' : 'Copiar comandos'} title="Copiar" className={button}>
            {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
          </button>
        </div>
      </div>

      <div ref={bodyRef} className="hide-scrollbar relative h-80 overflow-y-auto p-5 leading-7">
        {commands.slice(0, shown + 1).map((line, i) => {
          const active = !reduced && i === pos.i;
          const lines = outputs[i] ?? [];
          return (
            <div key={i} className="mb-2 whitespace-pre-wrap break-words">
              <div>
                {prompt}
                <Highlighted text={active ? line.slice(0, pos.chars) : line} />
                {active && !pos.ran && cursor}
              </div>
              {lines.slice(0, active ? pos.outs : lines.length).map((out, j) => (
                <motion.div
                  key={j}
                  initial={reduced ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={/^\s*✓/.test(out) ? 'text-emerald-400' : 'text-[var(--color-paper-dim)]'}
                >
                  {out}
                </motion.div>
              ))}
            </div>
          );
        })}
        {done && (
          <div>
            {prompt}
            {cursor}
          </div>
        )}
      </div>
    </motion.div>
  );
}