import { useRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

export const motionPresets = {
  fadeUp: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22, 1, .36, 1] } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: .6, ease: [.22, 1, .36, 1] } },
  },
};

export function useScrollReveal({ once = true, amount = .18, margin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once, amount, margin });
  return {
    ref,
    inView: reduced || inView,
    initial: reduced ? false : 'hidden',
    animate: reduced || inView ? 'visible' : 'hidden',
    variants: motionPresets.fadeUp,
  };
}

export function useStaggeredGroup({ once = true, amount = .12, stagger = .12 } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once, amount, margin: '0px 0px -6% 0px' });
  return {
    ref,
    initial: reduced ? false : 'hidden',
    animate: reduced || inView ? 'visible' : 'hidden',
    variants: {
      hidden: {},
      visible: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren: reduced ? 0 : .04 } },
    },
    child: motionPresets.fadeUp,
  };
}

// Spring-backed motion values keep pointer animation outside React's render loop.
export default function useProductMotion(targetRef, { tilt = 5, travel = 12, parallax = 24 } = {}) {
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24, mass: .7 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24, mass: .7 });
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ['start end', 'end start'] });
  const rotateX = useTransform(smoothY, [-1, 1], [tilt, -tilt]);
  const rotateY = useTransform(smoothX, [-1, 1], [-tilt, tilt]);
  const x = useTransform(smoothX, [-1, 1], [-travel, travel]);
  const y = useTransform([smoothY, scrollYProgress], ([pointer, progress]) => pointer * travel + (progress - .5) * -parallax);

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }
  function onPointerMove(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1)));
    pointerY.set(Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1)));
  }

  return {
    style: reduced ? {} : { rotateX, rotateY, x, y, transformPerspective: 1200 },
    onPointerMove,
    onPointerLeave: reset,
    onPointerCancel: reset,
  };
}
