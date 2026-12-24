import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[#367BFF]/35 bg-[#367BFF]/10 px-3.5 py-1 text-xs font-medium tracking-wider text-[#8ab4ff] uppercase ${
          align === 'center' ? '' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#367BFF] to-[#9747FF]" />
        {eyebrow}
      </div>
      <h2 className="font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
        {title}{' '}
        <span className="bg-gradient-to-r from-[#367BFF] via-[#7c9aff] to-[#9747FF] bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-base">{description}</p>
      )}
    </motion.div>
  );
}
