import React,{useEffect,useState} from 'react'
import {Link,NavLink,useLocation} from 'react-router-dom'
import {ArrowUpRight,Menu,X} from 'lucide-react'
import {motion} from 'framer-motion'
import {contacts,socials,email} from '../data/studio'
import {services} from '../data/services'
const links={'/':'Home','/services':'Services','/work':'Our Work','/about':'About','/contact':'Contact'}
const Brand=()=> <Link to="/" className="brand" aria-label="NEYRA Studio home">
 <span className="brand-icon" aria-hidden="true"/>
 <span className="brand-name" aria-hidden="true"/>
</Link>
export function Button({to='/contact',children='Start a Project',secondary=false}){
 return <motion.div className="inline-flex" whileHover={{y:-3}} whileTap={{scale:.98}}><Link className={'btn '+(secondary?'secondary':'')} to={to}>{children}<ArrowUpRight size={18}/></Link></motion.div>
}
export function Navbar(){
 const [open,toggle]=useState(false),[down,set]=useState(false)
 const location=useLocation()
 useEffect(()=>{toggle(false)},[location])
 useEffect(()=>{const scroll=()=>set(scrollY>40);scroll();window.addEventListener('scroll',scroll);return ()=>window.removeEventListener('scroll',scroll)},[])
 return <motion.header animate={{y:down?-7:0}} className="wrap" onKeyDown={e=>{if(e.key==='Escape'){toggle(false);document.querySelector('.menu').focus()}}}>
 <Brand/><button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
 <nav className={open?'open':''}>{Object.entries(links).map(([url,name])=><NavLink key={url} to={url} end={url==='/'}>{name}</NavLink>)}</nav><Button/></motion.header>
}
export function ContactLinks(){
 return contacts.map(([name,url])=>url?<a key={name} href={url}>{name==='Email'?email:name} ↗</a>:<span key={name}>{name} · Coming soon</span>)
}
export function Footer(){
 return <footer><div className="wrap grid gap-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.6fr_1.3fr]">
 <div><Brand/><p>Digital products, software and automation for growing businesses.</p></div>
 <div>{Object.entries(links).map(([url,name])=><Link key={url} to={url}>{name}</Link>)}</div>
 <div>{services.map(s=><Link key={s.id} to={'/services#'+s.id}>{s.name}</Link>)}</div>
 <div><ContactLinks/>{socials.map(([title,url])=><a key={url} href={url}>{title}</a>)}</div>
 </div><small className="wrap block">© {new Date().getFullYear()} NEYRA Studio</small></footer>
}
export function Section({children,id}){
 return <motion.section id={id} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'50px'}} transition={{duration:.5}}>{children}</motion.section>
}
export function CTA(){
 return <Section><h2>Have an idea? Let’s build something meaningful.</h2><p>Tell us what you're planning. Let's turn your next idea into a digital solution.</p><div className="actions"><Button/><Button secondary to="/contact#channels">Contact NEYRA</Button></div></Section>
}
