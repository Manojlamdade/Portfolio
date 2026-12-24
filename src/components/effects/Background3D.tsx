import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function Background3D() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const prismRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070710]"
    >
      {/* Subtle deep-navy radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(16, 16, 32, 0.9) 0%, rgba(7, 7, 16, 1) 70%)',
        }}
      />

      {/* 3D perspective cybernetic grid */}
      <div className="perspective-grid absolute inset-x-0 top-0 h-[56vh] opacity-55" />

      {/* Electric Blue Parallax Orb */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbOneY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.32, 0.45, 0.32],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 -left-32 h-[30rem] w-[30rem] rounded-full bg-[#367BFF]/25 blur-[130px]"
      />

      {/* Neon Purple Parallax Orb */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbTwoY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1.05, 0.95, 1.05],
                opacity: [0.28, 0.42, 0.28],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[28%] -right-36 h-[32rem] w-[32rem] rounded-full bg-[#9747FF]/22 blur-[140px]"
      />

      {/* Bottom ambient glow */}
      <div className="absolute -bottom-48 left-1/3 h-[26rem] w-[36rem] rounded-full bg-gradient-to-r from-[#367BFF]/15 to-[#9747FF]/15 blur-[140px]" />

      {/* Floating 3D Geometric Glass Rings */}
      <motion.div
        style={prefersReducedMotion ? undefined : { rotate: prismRotate }}
        className="absolute top-[22%] left-[7%] hidden h-28 w-28 rounded-3xl border border-[#367BFF]/20 bg-[#101020]/20 shadow-[0_0_40px_rgba(54,123,255,0.12)] backdrop-blur-sm lg:block"
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                y: [0, -16, 0],
                rotate: [12, 24, 12],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[9%] bottom-[18%] hidden h-24 w-24 rounded-full border border-[#9747FF]/25 bg-gradient-to-br from-[#9747FF]/10 to-transparent backdrop-blur-sm lg:block"
      />
    </div>
  );
}
