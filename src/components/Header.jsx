import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Brand } from './UI';
const links=[['Home','home'],['Bags','collections'],['Accessories','adventure'],['Blog','journal'],['Contact','contact']];
export default function Header({count,onBag}) {
 const [open,setOpen]=useState(false);
 return <><header className="site-header"><Brand onClick={()=>setOpen(false)}/><nav aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</nav><div className="header-actions"><button className="icon-button bag-button" aria-label={`Open saved edit, ${count} items`} onClick={onBag}><ShoppingBag size={18}/>{count>0&&<span>{count}</span>}</button><button className="icon-button menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header><AnimatePresence>{open&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">{links.map(([label,id])=><a href={`#${id}`} key={id} onClick={()=>setOpen(false)}>{label}</a>)}</motion.nav>}</AnimatePresence></>;
}
