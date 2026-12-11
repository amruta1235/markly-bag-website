import { useCallback, useState } from 'react';
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import Header from './components/Header';
import { Hero, Story, Feature, Values, Collections, Journal } from './components/Sections';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { Modal } from './components/UI';
const info = {
    'Bag Care': ['A little care goes a long way. Wipe your bag gently with a soft, dry cloth. Keep it away from prolonged sunlight, direct heat, and moisture.', 'Store your bag in a breathable dust bag, lightly filled with tissue to help preserve its shape. Always test leather care products on a discreet area first.'],
    Repairs: ['Well-loved pieces deserve a little attention. Repair and restoration services will be announced when the Markly store launches.'],
    Modifications: ['Thoughtful details make a piece personal. Customization options are being considered for the future collection. No modification service is currently offered.'],
    Warranty: ['This is a design concept store. Products are available to preview and save; orders, payments, and warranty coverage are not currently offered.'],
    News: ['Welcome to the Markly concept. Explore the journal for styling ideas, thoughtful travel tips, and the stories behind our considered aesthetic.'],
    Careers: ['There are no open roles listed at this time. Check back for future updates.'],
    FAQs: ['Can I purchase a bag? This website is a design concept. You can explore the collections and save favorites, but checkout is not enabled.', 'Where are my favorites saved? Your edit is saved in this browser only. Clearing browser data removes your saved items.', 'Can I subscribe? The form will accept subscriptions once a newsletter service is configured. Until then it displays a preview message.'],
    'Privacy Policy': ['This concept website does not collect payments or create user accounts. Saved favorites remain in your browser’s local storage.', 'In preview mode, email addresses are not sent or stored. When a newsletter endpoint is configured, your email will be sent to that provider after you submit the form. A final privacy policy must be supplied by the store owner before launch.'],
    'Terms of Use': ['This website is a demonstration of the Markly design. Product imagery and descriptions are illustrative. No purchase contract is formed through this site.', 'Final commercial terms, prices, delivery policies, and business contact details must be provided by the store owner before opening the store.'],
    Cookies: ['This website does not use advertising or analytics cookies. Your saved edit uses local storage in your browser.'],
    Sitemap: ['Explore Home, Our Purpose, Adventure, Why Markly, Collections, The Journal, and Newsletter using the navigation links on this page.']
};
function ScrollProgress() { const reduced = useReducedMotion(); const { scrollYProgress } = useScroll(); const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: .2 }); if (reduced) return null; return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />; }
export default function App() {
    const [modal, setModal] = useState(null), [toast, setToast] = useState(''); const [saved, setSaved] = useState(() => { try { const v = JSON.parse(localStorage.getItem('markly-edit') || '[]'); return Array.isArray(v) ? v.filter(x => typeof x.title === 'string' && Number.isFinite(x.quantity)) : []; } catch { return []; } }); const close = useCallback(() => setModal(null), []);
    function shop(collection) { setModal({ type: 'product', label: 'The considered collection', title: collection?.name || 'The Signature Crescent', image: collection?.image || '/assets/black-bag.jpg', imageClass: collection?.className, text: ['A sculptural silhouette. A beautiful everyday companion. Our signature crescent pairs a rounded handle with expressive, sunray-inspired pleats.', 'Explore the concept collection and save your favorite pieces to your personal edit.'] }); }
    function add(title, quantity) { const next = [...saved]; const found = next.find(x => x.title === title); if (found) found.quantity += quantity; else next.push({ title, quantity }); setSaved(next); try { localStorage.setItem('markly-edit', JSON.stringify(next)); } catch { } setToast('Added to your personal edit'); setTimeout(() => setToast(''), 3500); }
    function showSaved() { setModal({ label: 'Your personal edit', title: 'Beautiful things, saved.', text: saved.length ? saved.map(x => `${x.title} · ${x.quantity} saved`) : ['Your edit is waiting. Explore the collections and save the pieces you love.', 'Your saved edit stays in this browser. This concept store does not offer checkout.'] }); }
    function showInfo(title) { setModal({ title, label: 'Markly information', text: info[title] || [`Our ${title} community is coming soon. Official social profiles will be linked when the store launches.`] }); }
    return <MotionConfig reducedMotion="user"><ScrollProgress /><a className="skip-link" href="#main">Skip to content</a><Header count={saved.reduce((n, x) => n + x.quantity, 0)} onBag={showSaved} /><main id="main"><Hero onShop={() => document.getElementById('collections').scrollIntoView({ behavior: 'smooth' })} /><Story onShop={() => shop()} /><Feature onShop={() => shop({ name: 'The Rose Edit', image: '/assets/terracotta-bag.jpg', className: 'rose-bag' })} /><Values /><Collections onShop={shop} /><Journal onRead={a => setModal(a)} /><Newsletter /></main><Footer onInfo={showInfo} />{modal && <Modal key={modal.title} content={modal} onClose={close} onAdd={add} />}<div className={`toast ${toast ? 'visible' : ''}`} role="status">{toast}</div></MotionConfig>;
}
