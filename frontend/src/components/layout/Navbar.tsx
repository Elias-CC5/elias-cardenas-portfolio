import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, MotionConfig, useScroll } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { NAV_LINKS } from '@/lib/nav';
import { useScrolled } from '@/hooks/useScrolled';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';

// "Contacto" ya está representado por el botón "Hablemos"
const LINKS = NAV_LINKS.filter((link) => link.to !== '/contacto');
const SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const;

export default function Navbar() {
  const { pathname } = useLocation();
  const scrolled = useScrolled(16);
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(open);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab' || !navRef.current) return;
      const items = Array.from(
        navRef.current.querySelectorAll<HTMLElement>('a[href], button'),
      ).filter((el) => el.offsetParent !== null);
      const current = items.indexOf(document.activeElement as HTMLElement);
      event.preventDefault();
      items[(current + (event.shiftKey ? -1 : 1) + items.length) % items.length]?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.nav
          ref={navRef}
          aria-label="Principal"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ ...SPRING, delay: 0.2 }}
          className={`pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-[28px] border p-1.5 backdrop-blur-xl transition-colors duration-300 lg:w-auto lg:max-w-none ${
            scrolled || open
              ? 'border-white/15 bg-[var(--color-ink)]/85 shadow-2xl shadow-black/40'
              : 'border-white/10 bg-[var(--color-ink)]/55'
          }`}
        >
          <div className="flex items-center justify-between gap-6">
            <Link to="/" aria-label="Elías Cárdenas, inicio" className="group flex items-center">
              <motion.span
                whileHover={{ rotate: -10, scale: 1.08 }}
                transition={SPRING}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-paper)] font-display text-sm font-bold text-[var(--color-ink)]"
              >
                E
              </motion.span>
              {/* El nombre se pliega al hacer scroll: la píldora se compacta */}
              <motion.span
                initial={false}
                animate={{ width: scrolled ? 0 : 'auto', opacity: scrolled ? 0 : 1 }}
                transition={SPRING}
                className="overflow-hidden whitespace-nowrap text-sm font-semibold text-[var(--color-paper)]"
              >
                <span className="pl-2.5">Elías</span>
              </motion.span>
            </Link>

            <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
              {LINKS.map((link) => {
                const active = pathname === link.to;
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={() => setHovered(link.to)}
                      className={`relative block rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                        active ? 'text-[var(--color-ink)]' : 'text-[var(--color-paper-dim)] hover:text-[var(--color-paper)]'
                      }`}
                    >
                      {hovered === link.to && !active && (
                        <motion.span layoutId="nav-hover" transition={SPRING} className="absolute inset-0 rounded-full bg-white/10" />
                      )}
                      {active && (
                        <motion.span layoutId="nav-active" transition={SPRING} className="absolute inset-0 rounded-full bg-[var(--color-paper)]" />
                      )}
                      <span className="relative">{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/contacto"
              className="group hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] font-medium text-[var(--color-paper)] transition-colors hover:border-[var(--color-signal)] lg:flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
              Hablemos
              <FiArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="flex h-9 w-9 items-center justify-center rounded-full lg:hidden"
            >
              <span className="relative block h-2.5 w-5" aria-hidden="true">
                <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} className="absolute inset-x-0 top-0 h-0.5 bg-[var(--color-paper)]" />
                <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }} className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--color-paper)]" />
              </span>
            </button>
          </div>

          {/* Menú móvil: la misma píldora se expande */}
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={SPRING}
                className="overflow-hidden lg:hidden"
              >
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className={`block rounded-2xl px-4 py-3 text-base font-medium ${
                        pathname === link.to ? 'bg-white/10 text-[var(--color-paper)]' : 'text-[var(--color-paper-dim)]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>

          {/* Progreso de lectura */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-x-6 bottom-0 h-px origin-left bg-[var(--color-signal)]"
          />
        </motion.nav>
      </header>
    </MotionConfig>
  );
}