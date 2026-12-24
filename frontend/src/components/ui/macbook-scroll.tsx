"use client";
import React, { useEffect, useRef, useState } from "react";
import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { projects as portfolio } from "@/data/portfolio";
import {
  IconBrightnessDown, IconBrightnessUp, IconCaretDownFilled, IconCaretLeftFilled,
  IconCaretRightFilled, IconCaretUpFilled, IconChevronUp, IconCommand, IconMicrophone,
  IconMoon, IconPlayerSkipForward, IconPlayerTrackNext, IconPlayerTrackPrev, IconSearch,
  IconTable, IconVolume, IconVolume2, IconVolume3, IconWorld,
} from "@tabler/icons-react";
import {
  SiCloudinary, SiDocker, SiExpress, SiFramer, SiGit, SiGithub, SiJavascript,
  SiJsonwebtokens, SiMongodb, SiNestjs, SiNextdotjs, SiNodedotjs, SiNpm, SiPostgresql,
  SiPrisma, SiReact, SiStripe, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiVite,
} from 'react-icons/si';

const ICONS = [
  ['React', SiReact], ['NestJS', SiNestjs], ['TypeScript', SiTypescript], ['Node.js', SiNodedotjs],
  ['JavaScript', SiJavascript], ['Express', SiExpress], ['Next.js', SiNextdotjs], ['PostgreSQL', SiPostgresql],
  ['Tailwind CSS', SiTailwindcss], ['Prisma', SiPrisma], ['Vite', SiVite], ['MongoDB', SiMongodb],
  ['Framer Motion', SiFramer], ['Supabase', SiSupabase], ['Git', SiGit], ['Docker', SiDocker],
  ['GitHub', SiGithub], ['Cloudinary', SiCloudinary], ['npm', SiNpm], ['Vercel', SiVercel],
  ['Stripe', SiStripe], ['JWT', SiJsonwebtokens],
] as const;

// Los pares van a la izquierda y los impares a la derecha, en dos columnas
// intercaladas por lado. El centro queda libre para la laptop.
const spot = (i: number) => {
  const row = Math.floor(i / 2);
  const inner = row % 2 === 1;
  const x = i % 2 === 0 ? (inner ? 17 : 6) : inner ? 77 : 88;
  return { left: `${x}%`, top: `${4 + row * 8.6}%` };
};

/** Tarjetas flotantes en blanco y negro. */
function FloatingTech() {
  const reduced = useReducedMotion();

  return (
    <ul aria-label="Tecnologías" className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
      {ICONS.map(([name, Icon], i) => (
        <motion.li
          key={name}
          aria-label={name}
          className="absolute"
          style={spot(i)}
          animate={reduced ? undefined : { y: i % 4 < 2 ? [0, -9, 0] : [0, 9, 0] }}
          transition={{ duration: 5 + (i % 3), repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            title={name}
            whileHover={{ scale: 1.14, rotate: 0 }}
            style={{ rotate: i % 3 === 0 ? -4 : i % 3 === 1 ? 4 : 0 }}
            className="pointer-events-auto flex size-16 items-center justify-center rounded-2xl border border-white/20 bg-[#121212] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_30px_-12px_rgba(0,0,0,0.45)]"
          >
            <Icon aria-hidden="true" size={30} />
          </motion.div>
        </motion.li>
      ))}
    </ul>
  );
}

export const MacbookScroll = ({
  src,
  screen,
  showGradient,
  title,
  badge,
  travel = 520,
  floatingIcons = true,
  containerClassName = "scale-[0.6] sm:scale-[0.85] md:scale-[1.25] md:pt-16 md:pb-24",
}: {
  src?: string;
  /** Contenido interactivo dentro de la pantalla. Reemplaza a `src`. */
  screen?: React.ReactNode;
  showGradient?: boolean;
  title?: string | React.ReactNode;
  badge?: React.ReactNode;
  /** Píxeles que baja la tapa al final del recorrido. */
  travel?: number;
  /** Iconos de tecnologías alrededor de la laptop. */
  floatingIcons?: boolean;
  containerClassName?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const scaleX = useTransform(scrollYProgress, [0, 0.3], [1.2, isMobile ? 1 : 1.45]);
  const scaleY = useTransform(scrollYProgress, [0, 0.3], [0.6, isMobile ? 1 : 1.45]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, travel]);
  const rotate = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="relative w-full">
      {floatingIcons && <FloatingTech />}
    <div
      ref={ref}
      className={cn(
        "flex min-h-[100vh] shrink-0 origin-top transform flex-col items-center justify-start py-0 [perspective:800px]",
        containerClassName,
      )}
    >
      <motion.h2
        style={{ translateY: textY, opacity: textOpacity }}
        className="t-h2 mb-10 max-w-3xl px-6 text-center text-[var(--color-paper)]"
      >
        {title || "Proyectos en producción."}
      </motion.h2>

      <Lid src={src} screen={screen} scaleX={scaleX} scaleY={scaleY} rotate={rotate} translate={translate} />

      {/* Base de aluminio oscuro */}
      <div className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl border-t border-white/15 bg-gradient-to-b from-[#2e2e31] to-[#1c1c1f] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="relative h-10 w-full">
          <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-gradient-to-b from-black to-[#111113]" />
        </div>
        <div className="relative flex">
          <div className="mx-auto h-full w-[10%] overflow-hidden"><SpeakerGrid /></div>
          <div className="mx-auto h-full w-[80%]"><Keypad /></div>
          <div className="mx-auto h-full w-[10%] overflow-hidden"><SpeakerGrid /></div>
        </div>
        <Trackpad />
        <div className="absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-gradient-to-t from-[#3a3a3e] to-[#111113]" />
        {showGradient && (
          <div className="absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-gradient-to-t from-[var(--color-ink)] to-transparent" />
        )}
        {badge && <div className="absolute bottom-4 left-4 z-50">{badge}</div>}
      </div>
    </div>
    </div>
  );
};

export const Lid = ({
  scaleX, scaleY, rotate, translate, src, screen,
}: {
  scaleX: MotionValue<number>;
  scaleY: MotionValue<number>;
  rotate: MotionValue<number>;
  translate: MotionValue<number>;
  src?: string;
  screen?: React.ReactNode;
}) => (
  <div className="relative [perspective:800px]">
    <div
      style={{ transform: "perspective(800px) rotateX(-25deg) translateZ(0px)", transformOrigin: "bottom", transformStyle: "preserve-3d" }}
      className="relative h-[12rem] w-[32rem] rounded-2xl bg-[#010101] p-2"
    >
      <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-gradient-to-b from-[#1b1b1e] to-[#050505] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
        <span className="font-display text-2xl font-bold tracking-tight text-white/30">EC</span>
      </div>
    </div>
    <motion.div
      style={{ scaleX, scaleY, rotateX: rotate, translateY: translate, transformStyle: "preserve-3d", transformOrigin: "top" }}
      className="absolute inset-0 h-[20rem] w-[32rem] rounded-2xl bg-[#010101] p-2"
    >
      <div className="absolute inset-0 rounded-lg bg-[#1d1d20]" />
      {screen ? (
        <div className="absolute inset-0 overflow-hidden rounded-lg bg-[var(--color-ink)]">{screen}</div>
      ) : (
        <img
          src={src || "https://assets.aceternity.com/macbook.png"}
          alt="Vista del proyecto en una MacBook"
          className="absolute inset-0 h-full w-full rounded-lg bg-[#010101] object-contain object-center"
        />
      )}
      {/* Reflejo de cristal: no bloquea los clics */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 rounded-lg bg-gradient-to-br from-white/[0.07] via-transparent to-transparent ring-1 ring-inset ring-white/10" />
    </motion.div>
  </div>
);

export const Trackpad = () => (
  <div className="mx-auto my-1 h-32 w-[40%] rounded-xl bg-white/[0.02] shadow-[inset_0_0_1px_1px_rgba(255,255,255,0.08)]" />
);

const ICON = "h-[6px] w-[6px]";
const LEFT = "items-end justify-start pb-[2px] pl-[4px]";
const RIGHT = "items-end justify-end pb-[2px] pr-[4px]";

const F_KEYS = [
  IconBrightnessDown, IconBrightnessUp, IconTable, IconSearch, IconMicrophone, IconMoon,
  IconPlayerTrackPrev, IconPlayerSkipForward, IconPlayerTrackNext, IconVolume3, IconVolume2, IconVolume,
];
// Cada par es [símbolo superior, símbolo inferior]
const NUMBERS = ["~`", "!1", "@2", "#3", "$4", "%5", "^6", "&7", "*8", "(9", ")0", "—_", "+="];

const letters = (text: string) => text.split("").map((l) => <KBtn key={l}><span>{l}</span></KBtn>);
const pairs = (list: string[]) =>
  list.map((p) => (
    <KBtn key={p}><span className="block">{p[0]}</span><span className="block">{p[1]}</span></KBtn>
  ));

const Wide = ({ label, className, align }: { label: string; className: string; align: "start" | "end" }) => (
  <KBtn className={cn(className, align === "start" ? LEFT : RIGHT)} childrenClassName={align === "start" ? "items-start" : "items-end"}>
    {label}
  </KBtn>
);

const Modifier = ({ icon, label, className, iconRight }: { icon: React.ReactNode; label: string; className?: string; iconRight?: boolean }) => (
  <KBtn className={className} childrenClassName="h-full justify-between py-[4px]">
    <div className={cn("flex w-full", iconRight ? "justify-end pr-1" : "justify-start pl-1")}>{icon}</div>
    <div className="flex w-full justify-start pl-1"><span>{label}</span></div>
  </KBtn>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">{children}</div>
);

export const Keypad = () => (
  <div className="mx-1 h-full rounded-md bg-[#050505] p-1 [transform:translateZ(0)] [will-change:transform]">
    <Row>
      <Wide label="esc" className="w-10" align="start" />
      {F_KEYS.map((Icon, i) => (
        <KBtn key={i}><Icon className={ICON} /><span className="mt-1 inline-block">F{i + 1}</span></KBtn>
      ))}
      <KBtn>
        <div className="h-4 w-4 rounded-full bg-gradient-to-b from-neutral-700 via-black to-neutral-900 p-px">
          <div className="h-full w-full rounded-full bg-black" />
        </div>
      </KBtn>
    </Row>
    <Row>
      {pairs(NUMBERS)}
      <Wide label="delete" className="w-10" align="end" />
    </Row>
    <Row>
      <Wide label="tab" className="w-10" align="start" />
      {letters("QWERTYUIOP")}
      {pairs(["{[", "}]", "|\\"])}
    </Row>
    <Row>
      <Wide label="caps lock" className="w-[2.8rem]" align="start" />
      {letters("ASDFGHJKL")}
      {pairs([":;", "\"'"])}
      <Wide label="return" className="w-[2.85rem]" align="end" />
    </Row>
    <Row>
      <Wide label="shift" className="w-[3.65rem]" align="start" />
      {letters("ZXCVBNM")}
      {pairs(["<,", ">.", "?/"])}
      <Wide label="shift" className="w-[3.65rem]" align="end" />
    </Row>
    <Row>
      <KBtn childrenClassName="h-full justify-between py-[4px]">
        <div className="flex w-full justify-end pr-1"><span>fn</span></div>
        <div className="flex w-full justify-start pl-1"><IconWorld className={ICON} /></div>
      </KBtn>
      <Modifier icon={<IconChevronUp className={ICON} />} label="control" iconRight />
      <Modifier icon={<OptionKey className={ICON} />} label="option" iconRight />
      <Modifier icon={<IconCommand className={ICON} />} label="command" className="w-8" iconRight />
      <KBtn className="w-[8.2rem]" />
      <Modifier icon={<IconCommand className={ICON} />} label="command" className="w-8" />
      <Modifier icon={<OptionKey className={ICON} />} label="option" />
      <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
        <KBtn className="h-3 w-6"><IconCaretUpFilled className={ICON} /></KBtn>
        <div className="flex">
          <KBtn className="h-3 w-6"><IconCaretLeftFilled className={ICON} /></KBtn>
          <KBtn className="h-3 w-6"><IconCaretDownFilled className={ICON} /></KBtn>
          <KBtn className="h-3 w-6"><IconCaretRightFilled className={ICON} /></KBtn>
        </div>
      </div>
    </Row>
  </div>
);

export const KBtn = ({
  className, children, childrenClassName, backlit = true,
}: {
  className?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  backlit?: boolean;
}) => (
  <div className={cn("rounded-[4px] p-[0.5px] [transform:translateZ(0)] [will-change:transform]", backlit && "bg-white/[0.08]")}>
    <div
      className={cn("flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]", className)}
      style={{ boxShadow: "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset" }}
    >
      <div className={cn("flex w-full flex-col items-center justify-center text-[5px] text-neutral-200", childrenClassName)}>
        {children}
      </div>
    </div>
  </div>
);

export const SpeakerGrid = () => (
  <div
    className="mt-2 flex h-40 gap-[2px] px-[0.5px]"
    style={{ backgroundImage: "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)", backgroundSize: "3px 3px" }}
  />
);

export const OptionKey = ({ className }: { className?: string }) => (
  <svg fill="none" viewBox="0 0 32 32" className={className}>
    <rect stroke="currentColor" strokeWidth={2} x="18" y="5" width="10" height="2" />
    <polygon stroke="currentColor" strokeWidth={2} points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 " />
  </svg>
);

type MacProject = {
  title: string;
  /** Captura del proyecto, idealmente 16:10. */
  src: string;
  /** Enlace al proyecto en vivo. */
  href?: string;
  /** Tu rol en el proyecto. */
  role?: string;
};

// PyFGroup y la tesis de catering, tomados de data/portfolio
const FEATURED: MacProject[] = [
  portfolio.find((p) => /pyf/i.test(`${p.id} ${p.title}`)),
  portfolio.find((p) => p.id === "tesis-catering"),
].flatMap((p) =>
  p?.coverImage ? [{ title: p.title, src: p.coverImage, href: p.repoUrl, role: p.myRole }] : [],
);

/** Una MacBook con la misma animación de `MacbookScroll`, ajustada para ir en pareja. */
function OpenMac({ project }: { project: MacProject }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const name = project.title.split('—')[0].trim();

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Primero se abre; después, al seguir bajando, la pantalla desciende
  const { scrollYProgress: opening } = useScroll({ target: ref, offset: ["start 0.8", "start 0.15"] });
  const { scrollYProgress: leaving } = useScroll({ target: ref, offset: ["start 0.15", "end start"] });

  // Con 1.5 (valor original) las dos pantallas se encimarían
  const open = isMobile ? 1 : 1.15;
  const scaleX = useTransform(opening, [0, 1], reduced ? [open, open] : [1.2, open]);
  const scaleY = useTransform(opening, [0, 1], reduced ? [open, open] : [0.6, open]);
  const rotate = useTransform(opening, [0, 0.4, 1], reduced ? [0, 0, 0] : [-28, -28, 0]);
  const translate = useTransform(leaving, [0, 1], [0, reduced ? 0 : 260]);

  return (
    <div ref={ref}>
      <figure className="flex w-[32rem] flex-col items-center [zoom:0.62] sm:[zoom:0.9] lg:[zoom:0.72] xl:[zoom:0.9] 2xl:[zoom:1.1]">
        <figcaption className="mb-10 text-center text-2xl font-semibold tracking-tight">
          {name}
          {project.role && (
            <span className="mt-2 block text-base font-normal opacity-60">{project.role}</span>
          )}
        </figcaption>

        <Lid
          scaleX={scaleX}
          scaleY={scaleY}
          rotate={rotate}
          translate={translate}
          screen={
            <a href={project.href} target="_blank" rel="noreferrer" aria-label={name} className="block h-full">
              <img src={project.src} alt={name} className="h-full w-full object-cover object-left-top" />
            </a>
          }
        />

        <div className="relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl border-t border-white/15 bg-gradient-to-b from-[#2e2e31] to-[#1c1c1f] shadow-[0_40px_70px_-25px_rgba(0,0,0,0.6)]">
          <div className="relative h-10 w-full">
            <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-black" />
          </div>
          <div className="flex">
            <div className="w-[10%] overflow-hidden"><SpeakerGrid /></div>
            <div className="w-[80%]"><Keypad /></div>
            <div className="w-[10%] overflow-hidden"><SpeakerGrid /></div>
          </div>
          <Trackpad />
        </div>
      </figure>
    </div>
  );
}

/** Dos proyectos, uno a cada lado. En pantallas pequeñas se apilan. */
export const DualMacbook = ({ projects = FEATURED }: { projects?: MacProject[] }) => (
  <div className="flex w-full flex-col items-center justify-center gap-16 px-4 py-24 lg:flex-row lg:items-start lg:gap-32">
    {projects.map((project) => (
      <OpenMac key={project.title} project={project} />
    ))}
  </div>
);