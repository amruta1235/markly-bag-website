import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button } from './UI';
import useProductMotion from '../hooks/useProductMotion';

const slides = [
  {
    title: 'Markly Bags',
    eyebrow: 'Thoughtfully made. Beautifully carried.',
    description: <>Made for your everyday. Designed to go beyond.<br />Discover a world of considered style.</>,
    image: '/assets/terracotta-bag.jpg',
    alt: 'Terracotta pleated leather crescent bag with a sculptural round handle',
    theme: 'terracotta',
  },
  {
    title: 'Everyday Icons',
    eyebrow: 'Timeless shapes. Endless possibilities.',
    description: <>A modern classic for wherever life takes you.<br />Meet your new everyday companion.</>,
    image: '/assets/black-bag.jpg',
    alt: 'Black pleated crescent handbag with a rounded handle',
    theme: 'charcoal',
  },
  {
    title: 'The Rose Edit',
    eyebrow: 'A little color. A lasting impression.',
    description: <>Sculptural details with a softer side.<br />Find the piece that feels like you.</>,
    image: '/assets/terracotta-bag.jpg',
    alt: 'The sculptural crescent bag styled in rose tones',
    theme: 'rose',
  },
];
const copyMotion = {
  enter: { opacity: 0, y: 20 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const SLIDE_MOVE_MS = 700;
const SLIDE_WAIT_MS = 2000;
const SLIDE_INTERVAL_MS = SLIDE_WAIT_MS + SLIDE_MOVE_MS;
const slideMotion = {
  enter: direction => ({ x: direction > 0 ? '100%' : '-100%' }),
  center: { x: '0%' },
  exit: direction => ({ x: direction > 0 ? '-100%' : '100%' }),
};

export default function Hero({ onShop }) {
  const [[index, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const reducedMotion = useReducedMotion();
  const pointerStart = useRef(null);
  const remainingTime = useRef(SLIDE_INTERVAL_MS);
  const heroRef = useRef(null);
  const [inView, setInView] = useState(true);
  const product = useProductMotion(heroRef, { tilt: 2, travel: 7, parallax: 28 });
  const isPlaying = !paused && !focused && !hidden && inView && !reducedMotion;

  function move(step) {
    setSlide(([current]) => [(current + step + slides.length) % slides.length, step]);
  }

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(heroRef.current);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => { remainingTime.current = SLIDE_INTERVAL_MS; }, [index]);

  useEffect(() => {
    if (!isPlaying) return;
    const started = performance.now();
    const timer = setTimeout(() => move(1), remainingTime.current);
    return () => {
      clearTimeout(timer);
      remainingTime.current = Math.max(0, remainingTime.current - (performance.now() - started));
    };
  }, [index, isPlaying]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero hero-carousel"
      aria-label="Rotating Markly product showcase"
      aria-roledescription="carousel"
      onPointerMove={product.onPointerMove}
      onPointerLeave={product.onPointerLeave}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onPointerDown={event => {
        if (event.target.closest('button, a')) return;
        pointerStart.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerCancel={() => { pointerStart.current = null; product.onPointerCancel(); }}
      onPointerUp={event => {
        const start = pointerStart.current;
        pointerStart.current = null;
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
      }}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slideMotion}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: reducedMotion ? 0 : SLIDE_MOVE_MS / 1000, ease: [.22, 1, .36, 1] }}
          className={`hero-slide hero-slide-${slides[index].theme}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${slides.length}: ${slides[index].title}`}
        >
          <div className={`hero-art ${isPlaying ? 'is-animating' : ''}`}>
            <motion.div className="hero-product-pointer" style={product.style}>
              <div className="hero-float">
                <img className="hero-image hero-kenburns" src={slides[index].image} alt={slides[index].alt} fetchPriority={index === 0 ? 'high' : 'auto'} draggable="false" />
              </div>
            </motion.div>
          </div>
          <div className="hero-wash" />
          <motion.div className="hero-copy" initial={reducedMotion ? false : 'enter'} animate="center" exit="exit" transition={{ staggerChildren: reducedMotion ? 0 : .12, delayChildren: reducedMotion ? 0 : .18 }}>
            <motion.span className="eyebrow" variants={copyMotion} transition={{ duration: reducedMotion ? 0 : .65 }}>{slides[index].eyebrow}</motion.span>
            <motion.h1 variants={copyMotion} transition={{ duration: reducedMotion ? 0 : .8, ease: [.22, 1, .36, 1] }}>{slides[index].title}</motion.h1>
            <motion.p variants={copyMotion} transition={{ duration: reducedMotion ? 0 : .65 }}>{slides[index].description}</motion.p>
            <motion.div variants={copyMotion} transition={{ duration: reducedMotion ? 0 : .65 }}><Button onClick={onShop}>Shop Now</Button></motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="hero-slider-controls" aria-label="Product showcase controls">
        <button aria-label="Previous hero slide" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
        <button aria-label="Next hero slide" onClick={() => move(1)}><ChevronRight size={18} /></button>
        {!reducedMotion && <button aria-label={paused ? 'Start automatic slideshow' : 'Pause automatic slideshow'} aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>}
      </div>
      <div className="hero-bottom"><span>Elevate Your Style with Exceptional Bags!</span><a href="#purpose">SCROLL <span className="scroll-line" /></a></div>
    </section>
  );
}
