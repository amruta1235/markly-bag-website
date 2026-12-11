import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal, Button, AnimatedHeading } from './UI';
import { useStaggeredGroup } from '../hooks/useProductMotion';

function DriftImage({ className, src, alt }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <motion.div ref={ref} className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }}>
      <motion.div className="parallax-layer" style={reduced ? undefined : { y }}>
        <img src={src} alt={alt} loading="lazy" />
      </motion.div>
    </motion.div>
  );
}

export { default as Hero } from './Hero';
export function Story({ onShop }) {
  return (
    <section className="story section-wrap" id="purpose">
      <div className="story-row">
        <div className="story-copy">
          <Reveal><span className="eyebrow">Your perfect fit</span></Reveal>
          <AnimatedHeading>We believe in fashion that cares for the planet. Our commitment to sustainability goes beyond creating stylish bags — it's about making a positive impact.</AnimatedHeading>
          <Reveal transition={{ duration: .75, delay: .25 }}><p>Choosing the right bag is a small act with a lasting impact. We see extraordinary style in thoughtful details, considered materials, and pieces you'll reach for again and again.</p></Reveal>
        </div>
        <DriftImage className="image-frame black-bag" src="/assets/black-bag.jpg" alt="Black pleated Markly handbag with a round handle" />
      </div>
      <div className="story-row adventure" id="adventure">
        <DriftImage className="image-frame stone-frame" src="/assets/stones.jpg" alt="Polished natural stones in warm, earthy colors — our material inspiration" />
        <div className="story-copy">
          <AnimatedHeading>Adventure collection is designed to keep up with your dynamic lifestyle, offering durability without compromising on style.</AnimatedHeading>
          <Reveal transition={{ duration: .75, delay: .25 }}>
            <p>At Markly, we believe in the power of a well-crafted bag to enhance your everyday. Explore our curated collection of essentials that seamlessly blend style, function, and versatility.</p>
            <Button dark onClick={onShop}>Shop Now</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
export function Feature({onShop}){return <section className="feature"><div className="feature-image"><img src="/assets/terracotta-bag.jpg" alt="The signature sculptural handbag, reimagined in rose" loading="lazy"/></div><Reveal className="feature-copy"><h2>Whether you're seeking classic sophistication, urban chic, or a companion for you, Markly has the perfect bag for every occasion.</h2><div><p>Discover our timeless silhouettes and considered details. Each piece is a celebration of modern, understated style, designed to accompany you beautifully.</p><Button onClick={onShop}>Shop Now</Button></div></Reveal></section>;}
const values=[{image:'/assets/value-craft.jpg',alt:'Black-and-white line illustration of a carefully packaged box',title:'Quality Craftsmanship',text:'Meticulously crafted with thoughtful attention to every detail. Considered shapes, precise stitching, and a lasting love for the little things.'},{image:'/assets/value-versatility.jpg',alt:'Black-and-white illustration of a woman holding a handbag',title:'Versatility',text:'From the office to weekend getaways, discover bags that adapt to your day and effortlessly complement your personal style.'},{image:'/assets/value-sustainability.jpg',alt:'Black-and-white illustration of a woman holding a leafy sprig',title:'Sustainability',text:'We’re committed to a more thoughtful approach to fashion — choosing enduring design and encouraging a buy-better mindset.'}];
export function Values(){const[index,setIndex]=useState(0);const cards=useStaggeredGroup({stagger:.14});return <section className="values" id="about"><div className="section-wrap"><Reveal><span className="tiny-mark">✦</span><h2>Why Choose Markly?</h2><div className="values-intro"><p>Discover our considered details and enduring favorites. Each piece is a testament to<br className="desktop-break"/> Markly's commitment to combining style, quality, and functionality.</p><div className="carousel-controls"><button aria-label="Previous brand value" onClick={()=>setIndex((index+2)%3)}><ArrowLeft size={17}/></button><button aria-label="Next brand value" onClick={()=>setIndex((index+1)%3)}><ArrowRight size={17}/></button></div></div></Reveal><motion.div className="value-grid" ref={cards.ref} initial={cards.initial} animate={cards.animate} variants={cards.variants}>{[0,1,2].map(i=>{const v=values[(i+index)%3];return <motion.article className="value-card" key={i} variants={cards.child} whileHover={{ y: -8 }}><img className="value-illustration" src={v.image} alt={v.alt} width="150" height="150" loading="lazy"/><h3>{v.title}</h3><p>{v.text}</p></motion.article>;})}</motion.div></div></section>;}
const collections=[{name:'The Everyday Muse',text:'Explore our collections, embrace quality craftsmanship, and make a statement with Markly. Your perfect bag is just a click away.',image:'/assets/black-bag.jpg',className:'violet-bag'},{name:'The Modern Classic',text:'A sculptural silhouette with a place in every wardrobe. Meet the black crescent — an effortless companion for day and night.',image:'/assets/black-bag.jpg',className:''},{name:'The Terracotta Edit',text:'Warm tones, expressive details, and an unmistakable silhouette. A little everyday luxury, made to go wherever you do.',image:'/assets/terracotta-bag.jpg',className:'terracotta-collection'}];
export function Collections({onShop}){const[index,setIndex]=useState(0),[direction,setDirection]=useState(1),c=collections[index];function go(next,step){setDirection(step);setIndex(next);}return <section id="collections" className="collections section-wrap"><Reveal><div className="section-heading"><span className="eyebrow">Urban Explorer & Adventure Seeker</span><h2>Explore our carefully<br/>curated collections</h2></div><div className="collection-stage-slot"><AnimatePresence mode="wait" custom={direction} initial={false}><motion.div key={c.name} className="collection-stage" custom={direction} initial={{opacity:0,x:direction*28}} animate={{opacity:1,x:0}} exit={{opacity:0,x:direction*-28}} transition={{duration:.45,ease:[.22,1,.36,1]}}><div className="collection-caption"><span className="eyebrow">{c.name}</span><p>{c.text}</p><button className="text-link" onClick={()=>onShop(c)}>Discover the collection</button></div><button className={`collection-image ${c.className}`} aria-label={`Explore ${c.name}`} onClick={()=>onShop(c)}><img src={c.image} alt={c.name} loading="lazy"/></button><div className="carousel-controls"><button aria-label="Previous collection" onClick={()=>go((index+2)%3,-1)}><ArrowLeft size={17}/></button><button aria-label="Next collection" onClick={()=>go((index+1)%3,1)}><ArrowRight size={17}/></button></div></motion.div></AnimatePresence></div><div className="collection-dots" aria-label="Collection slides">{collections.map((v,i)=><button key={v.name} aria-label={`Show ${v.name}`} aria-pressed={index===i} onClick={()=>go(i,i>=index?1:-1)}/>)}</div><span className="sr-only" aria-live="polite">{c.name}</span></Reveal></section>;}
export const articles=[{title:'Styling Your Markly Bag',image:'/assets/black-bag.jpg',imageClass:'journal-still',excerpt:'Explore the beauty of simplicity and learn how to make a statement with minimalist styling featuring Markly bags.',text:['The best everyday pieces make getting dressed feel effortless. Start with a simple foundation: your favorite tailoring, a crisp cotton shirt, or a soft knit. Let the sculptural shape of your bag add the finishing touch.','Try a tonal palette for a quietly confident look. Black leather brings definition to soft neutrals, while terracotta adds warmth to indigo denim and cream. Keep accessories considered and let beautiful textures do the talking.']},{title:'Must-Have Bags for the Season',image:'/assets/black-bag.jpg',imageClass:'journal-texture',excerpt:'From sculptural shapes to beautifully tactile details, discover the pieces to carry through this season and beyond.',text:['A great seasonal wardrobe begins with pieces you’ll love long after the season ends. Look for thoughtful proportions, tactile materials, and colors that feel naturally at home in your wardrobe.','A compact crescent brings personality to evening looks, while a generous everyday silhouette keeps the essentials close. Choose what works for your rhythm — the most stylish bag is one you genuinely enjoy carrying.']},{title:'Travel Essentials for Jet-Setters',image:'/assets/terracotta-bag.jpg',imageClass:'journal-travel',excerpt:'Embark on a journey with us as we explore travel bags and essential accessories for the modern jet-setter.',text:['Pack with intention. A versatile handbag, a compact pouch for small essentials, and a little room for unexpected discoveries can take you from a slow morning coffee to a new city at dusk.','Keep your travel documents within easy reach, protect delicate pieces in a soft dust bag, and choose a color that works with everything you’ve packed. Good travel style leaves you free to enjoy the journey.']}];
export function Journal({onRead}){return <section id="journal" className="journal section-wrap"><Reveal><span className="eyebrow">Blog</span><h2>The Latest Trends</h2></Reveal><div className="journal-grid">{articles.map((a,i)=><Reveal key={a.title} transition={{duration:.65,delay:i*.12}}><article><button className={`journal-image ${a.imageClass}`} onClick={()=>onRead(a)} aria-label={`Read ${a.title}`}><img src={a.image} alt={a.title} loading="lazy"/></button><h3>{a.title}</h3><p>{a.excerpt}</p><button className="text-link read-more" onClick={()=>onRead(a)}>Read More</button></article></Reveal>)}</div></section>;}
