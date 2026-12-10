import { motion, useReducedMotion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function Reveal({children, className = '', ...props}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : {opacity: 0, y: 24}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: .12}} transition={{duration: .65, ease: [.2,.7,.2,1]}} {...props}>{children}</motion.div>;
}
export function Brand({onClick}) { return <a className="brand" href="#home" onClick={onClick} aria-label="Markly home"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 8l5 5 5-8 5 8 5-5-2 13H6Z" fill="currentColor"/><path d="m9 17 5-6 5 6" stroke="white" fill="none" strokeWidth="1.4"/></svg><span>Markly</span></a>; }
export function Button({children='Shop now', onClick, dark=false, ...props}) {return <button className={`button ${dark?'button-dark':''}`} onClick={onClick} {...props}>{children}</button>;}
export function Modal({content, onClose, onAdd}) {
  const closeRef=useRef(null);
  const [quantity,setQuantity]=useState(1);
  useEffect(()=>{const active=document.activeElement;closeRef.current?.focus();const previous=document.body.style.overflow; document.body.style.overflow='hidden';function key(e){if(e.key==='Escape')onClose();if(e.key==='Tab'){const nodes=[...document.querySelectorAll('.dialog button,.dialog a')];const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}document.addEventListener('keydown',key);return()=>{document.body.style.overflow=previous;document.removeEventListener('keydown',key);active?.focus();};},[onClose]);
  return <div className="modal-backdrop" onClick={onClose}><motion.section initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className={`dialog ${content.type==='product'?'product-dialog':''}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onClick={e=>e.stopPropagation()}><button ref={closeRef} className="icon-button dialog-close" onClick={onClose} aria-label="Close dialog"><X/></button>{content.image&&<img src={content.image} alt={content.title} className={content.imageClass||''}/>}<div className="dialog-content"><span className="eyebrow">{content.label||'The Markly journal'}</span><h2 id="dialog-title">{content.title}</h2>{content.text?.map((p,i)=><p key={i}>{p}</p>)}{content.type==='product'&&<><p className="product-note">Concept collection · Product preview</p><div className="quantity"><button aria-label="Decrease quantity" onClick={()=>setQuantity(Math.max(1,quantity-1))}><Minus size={16}/></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={()=>setQuantity(Math.min(10,quantity+1))}><Plus size={16}/></button></div><Button dark onClick={()=>{onAdd(content.title,quantity);onClose();}}><ShoppingBag size={15}/> Save to my edit</Button><p className="small">Build your personal edit. Checkout is not available in this concept store.</p></>}</div></motion.section></div>;
}
