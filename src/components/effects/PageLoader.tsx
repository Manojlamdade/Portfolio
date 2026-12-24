import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioConfig } from '../../config/portfolioConfig';

interface PageLoaderProps {
  visible: boolean;
}

export function PageLoader({ visible }: PageLoaderProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070710]"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="h-20 w-20 rounded-2xl border border-[#367BFF]/45 bg-gradient-to-br from-[#367BFF]/20 to-[#9747FF]/20 shadow-[0_0_45px_rgba(54,123,255,0.35)]"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-['Space_Grotesk'] text-xl font-bold tracking-wider text-white">
                {portfolioConfig.personal.initials}
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 flex flex-col items-center gap-2"
          >
            <p className="font-['JetBrains_Mono'] text-xs tracking-[0.26em] text-slate-300 uppercase">
              {portfolioConfig.personal.name}
            </p>
            <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#367BFF] to-[#9747FF]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
