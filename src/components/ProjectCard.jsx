import React from 'react'
import {motion} from 'framer-motion'
import {Link} from 'react-router-dom'
export function Cover({p}){
 return p.image?<img className="cover" src={p.image} alt={p.alt||p.title+' project preview'} loading="lazy"/>:
 <div className={'cover '+p.art} role="img" aria-label={p.title+' conceptual cover'}><div>{Array.from({length:20},(_,i)=><i key={i} style={{'--i':i}}/>)}</div><small>Concept artwork</small></div>
}
export default function ProjectCard({p}){
 return <motion.article initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} whileHover={{y:-5}}>
 <Link to={'/work/'+p.slug}><Cover p={p}/><div className="my-6 text-sm text-neutral-400">{p.category}　 /　 {p.status}</div><h3>{p.title}</h3><p>{p.description}</p><span className="more">View Case Study ↗</span></Link></motion.article>
}
