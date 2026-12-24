import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Hero from '@/components/sections/Hero';
import SEO from '@/components/layout/SEO';
import Button from '@/components/ui/Button';
import ScrollStack, { PanelBody, TONE_LIGHT } from '@/components/ui/ScrollStack';
import { profile, projects } from '@/data/portfolio';
import { DualMacbook } from '@/components/ui/macbook-scroll';
import TerminalSection from '@/components/sections/TerminalSection';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

export default function Home() {
  const featured = projects.slice(0, 3);
  const realClients = projects.filter((p) => p.realClient).length;

  return (
    <>
      <SEO title={`${profile.fullName} — ${profile.role}`} description={profile.tagline} />

      <Hero />

      {/* Proyectos destacados en dos MacBooks */}
      <section
        style={TONE_LIGHT as unknown as CSSProperties}
        className="relative z-0 w-full overflow-hidden bg-[var(--bg)] pt-20 pb-48 text-[var(--fg)] md:pt-28 md:pb-72"
      >
        <h2 className="t-h2 px-6 text-center">
          Proyectos reales
          <span className="block text-[var(--fg-mute)]">en acción</span>
        </h2>
        <DualMacbook />
      </section>

      <div className="relative z-10 pb-32 md:pb-40">
        <ScrollStack>
          {/* ── 1. Ficha técnica ─────────────────────────────────── */}
          <PanelBody>
            <TerminalSection />
          </PanelBody>

          {/* ── 2. Proyectos ─────────────────────────────────────── */}
          <PanelBody>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={staggerContainer(0.07)}
            >
              <motion.div variants={fadeUp} className="flex items-end justify-between gap-6">
                <h2 className="t-h2 max-w-xl text-[var(--fg)]">
                  {projects.length} proyectos,
                  <span className="block text-[var(--fg-mute)]">
                    {realClients} para empresas reales.
                  </span>
                </h2>
              </motion.div>

              <ul className="mt-10 border-t border-[var(--line)]">
                {featured.map((project) => {
                  const cover = project.coverImage ?? project.gallery?.[0]?.src;
                  return (
                    <motion.li key={project.id} variants={fadeUp}>
                      <Link
                        to={`/proyectos/${project.slug}`}
                        className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-[var(--line)] py-5 transition-colors hover:bg-[var(--surf)] sm:gap-7"
                      >
                        <span className="block h-16 w-24 overflow-hidden rounded-lg border border-[var(--line)] bg-[#09090a] sm:h-[4.5rem] sm:w-28">
                          {cover && (
                            <img
                              src={cover}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                            />
                          )}
                        </span>

                        <span className="min-w-0">
                          <span className="t-h3 block truncate text-[var(--fg)]">
                            {project.title.split('—')[0].trim()}
                          </span>
                          <span className="t-body mt-2 block truncate text-[var(--fg-mute)]">
                            {project.tech.slice(0, 4).join(', ')}
                          </span>
                        </span>

                        <span className="flex items-center gap-4">
                          {project.realClient && (
                            <span className="t-body hidden text-[var(--fg-dim)] lg:block">
                              Cliente real
                            </span>
                          )}
                          <FiArrowUpRight
                            aria-hidden="true"
                            className="size-5 text-[var(--fg-mute)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.p variants={fadeUp} className="mt-6">
                <Link
                  to="/proyectos"
                  className="t-body inline-flex items-center gap-1.5 text-[var(--fg-mute)] hover:text-[var(--fg)]"
                >
                  Ver los {projects.length} proyectos
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </motion.p>
            </motion.div>
          </PanelBody>

          {/* ── 3. Contacto ──────────────────────────────────────── */}
          <PanelBody>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={staggerContainer(0.08)}
            >
              <motion.h2 variants={fadeUp} className="t-h1 max-w-2xl text-[var(--fg)]">
                Estoy disponible.
                <span className="block text-[var(--fg-mute)]">Escríbeme y lo vemos.</span>
              </motion.h2>

              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
                <Button to="/contacto" variant="primary">
                  Hablemos
                  <FiArrowRight aria-hidden="true" />
                </Button>
                <Button href="/cv-elias-cardenas.pdf" download external variant="secondary">
                  Descargar CV <FiDownload aria-hidden="true" />
                </Button>
              </motion.div>

              <motion.dl
                variants={fadeUp}
                className="mt-14 grid grid-cols-2 border-t border-[var(--line)] md:grid-cols-4"
              >
                {[
                  { label: 'Base', value: 'Lima, Perú' },
                  { label: 'Email', value: profile.email },
                  { label: 'Estado', value: 'Disponible' },
                  { label: 'Respuesta', value: 'Mismo día' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-[var(--line)] py-5 pr-6 md:border-b-0"
                  >
                    <dt className="t-body text-[var(--fg-mute)]">{item.label}</dt>
                    <dd className="t-body mt-2 truncate text-[var(--fg)]">{item.value}</dd>
                  </div>
                ))}
              </motion.dl>
            </motion.div>
          </PanelBody>
        </ScrollStack>
      </div>
    </>
  );
}