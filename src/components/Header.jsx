import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Brand } from './UI';

const links = [['Home', 'home'], ['Bags', 'collections'], ['Accessories', 'adventure'], ['Blog', 'journal'], ['Contact', 'contact']];

export default function Header({ count, onBag }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: .7, ease: [.22, 1, .36, 1] }}
      >
        <Brand onClick={() => setOpen(false)} />
        <nav aria-label="Main navigation">
          {links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: .92 }} className="icon-button bag-button" aria-label={`Open saved edit, ${count} items`} onClick={onBag}>
            <ShoppingBag size={18} />{count > 0 && <span>{count}</span>}
          </motion.button>
          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: .92 }} className="icon-button menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </motion.button>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35, ease: [.22, 1, .36, 1] }} className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">
            {links.map(([label, id], index) => (
              <motion.a key={id} href={`#${id}`} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .05 * index, duration: .35 }} onClick={() => setOpen(false)}>{label}</motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
