import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { profile } from '@/data/portfolio';
import Button from '@/components/ui/Button';
import { ease } from '@/lib/motion';

/**
 * Portada minimalista: dos protagonistas, el titular y el retrato.
 * Una sola entrada animada y un solo color de acento.
 */
const HEADLINE_LINES = ['Construyo APIs,', 'sistemas y UIs', 'que no se caen', 'a las 3 a.m.'];

export default function Hero() {
  const reduced = useReducedMotion();

  const fadeIn = (delay: number) => ({
    initial: reduced ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8, delay },
  });

  return (
    <section className="relative flex min-h-svh w-full flex-col overflow-hidden lg:justify-center">
      {/* Retrato: se funde con el fondo mediante una máscara, sin capas encima */}
      <motion.div
        {...fadeIn(0)}
        className="relative h-[58svh] w-full [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[60%] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]"
      >
        <motion.img
          src="/images/elias-profile.jpg"
          alt={profile.fullName}
          width={1400}
          height={1750}
          fetchPriority="high"
          initial={reduced ? false : { scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: ease.outExpo }}
          className="h-full w-full object-cover object-center [filter:saturate(0.7)_contrast(1.08)_brightness(0.9)]"
        />
      </motion.div>

      <div className="relative z-10 -mt-16 px-6 pb-16 sm:px-12 md:px-16 lg:mt-0 lg:py-32 xl:px-24">
        <motion.p {...fadeIn(0.1)} className="mb-6 text-base text-[var(--color-paper-dim)]">
          {profile.fullName}, {profile.role.toLowerCase()}
        </motion.p>

        <h1
          className="t-h1 text-[var(--color-paper)]"
          style={{
            fontSize: 'clamp(2.5rem, 6.2vw, 6.5rem)',
            lineHeight: 1,
            letterSpacing: '-0.035em',
          }}
        >
          <span className="sr-only">{HEADLINE_LINES.join(' ')}</span>
          {HEADLINE_LINES.map((text, i) => (
            <span key={text} aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className="relative inline-block"
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.08, ease: ease.outExpo }}
              >
                {text}
                {i === HEADLINE_LINES.length - 1 && (
                  <motion.span
                    initial={reduced ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 1, ease: ease.outExpo }}
                    className="absolute bottom-0 left-0 h-1 w-full origin-left bg-[var(--color-signal)]"
                  />
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          {...fadeIn(0.8)}
          className="mt-8 max-w-md text-base leading-relaxed text-[var(--color-paper-dim)]"
        >
          {profile.shortAbout}
        </motion.p>

        <motion.div {...fadeIn(0.95)} className="mt-10 flex flex-wrap items-center gap-8">
          <Button to="/contacto" variant="primary">
            Hablemos
            <FiArrowRight aria-hidden="true" />
          </Button>
          <a
            href="/cv-elias-cardenas.pdf"
            download
            className="text-sm text-[var(--color-paper)] underline decoration-[var(--color-border-strong)] underline-offset-8 transition-colors hover:decoration-[var(--color-signal)]"
          >
            Descargar CV
          </a>
        </motion.div>

        <motion.p
          {...fadeIn(1.1)}
          className="mt-12 flex items-center gap-3 text-sm text-[var(--color-muted)]"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--color-signal)]" />
          {profile.availability}
        </motion.p>
      </div>
    </section>
  );
}