import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import { Brand } from './UI';
import { useStaggeredGroup } from '../hooks/useProductMotion';

const groups = [['Company', ['Bags', 'Blog', 'Community', 'Contact']], ['Services', ['Repairs', 'Modifications', 'Bag Care', 'Warranty']], ['Resources', ['News', 'Newsletter', 'Careers', 'FAQs']], ['Legal', ['Privacy Policy', 'Terms of Use', 'Cookies', 'Sitemap']]];

export default function Footer({ onInfo }) {
  const brand = useStaggeredGroup({ amount: .2, stagger: .08 });
  const columns = useStaggeredGroup({ amount: .15, stagger: .1 });
  const bottom = useStaggeredGroup({ amount: .4, stagger: .08 });

  function navigate(label) {
    const target = { Bags: 'collections', Blog: 'journal', Community: 'contact', Contact: 'contact', Newsletter: 'contact' }[label];
    if (target) document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    else onInfo(label);
  }

  return (
    <footer className="footer section-wrap">
      <div className="footer-main">
        <motion.div className="footer-brand" ref={brand.ref} initial={brand.initial} animate={brand.animate} variants={brand.variants}>
          <motion.div variants={brand.child}><Brand /></motion.div>
          <motion.p variants={brand.child}>We believe in the power of a well-crafted bag to enhance your lifestyle. Explore our curated collection of premium bags that seamlessly blend style, functionality, and durability.</motion.p>
        </motion.div>
        <motion.div className="footer-links" ref={columns.ref} initial={columns.initial} animate={columns.animate} variants={columns.variants}>
          {groups.map(([name, links]) => (
            <motion.div key={name} variants={columns.child}>
              <h3>{name}</h3>
              {links.map(label => <button key={label} onClick={() => navigate(label)}>{label}</button>)}
            </motion.div>
          ))}
        </motion.div>
      </div>
      <motion.div className="footer-bottom" ref={bottom.ref} initial={bottom.initial} animate={bottom.animate} variants={bottom.variants}>
        <motion.small variants={bottom.child}>© {new Date().getFullYear()} Markly. All rights reserved.<span className="concept-note"> Design concept.</span></motion.small>
        <motion.div className="socials" variants={bottom.child}>
          {[[Facebook, 'Facebook'], [Instagram, 'Instagram'], [Youtube, 'YouTube'], [Linkedin, 'LinkedIn']].map(([Icon, name]) => (
            <button key={name} onClick={() => onInfo(name)} aria-label={name}><Icon size={14} /></button>
          ))}
        </motion.div>
      </motion.div>
    </footer>
  );
}
