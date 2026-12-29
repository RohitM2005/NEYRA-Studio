import React from 'react'
import {Link} from 'react-router-dom'
import {motion} from 'framer-motion'
import Hero from '../components/Hero'
import {Section,CTA} from '../components/Layout'
import {services} from '../data/services'
import ProjectGrid from '../components/ProjectGrid'
import {projects} from '../data/projects'
export function Capabilities(){
 return <Section><div className="label">Our capabilities</div><h2>What we build.</h2>
 <div className="tiles">{services.map(({id,name,Icon,summary})=><motion.article key={id} whileHover={{y:-4}}><Link to={'/services#'+id}><Icon size={32} strokeWidth={1.4}/><h3>{name}</h3><p>{summary}</p><span>Explore service ↗</span></Link></motion.article>)}</div></Section>
}
const steps=[['Discover','Understand the business, objectives and requirements.'],['Strategize','Plan the solution, features and technology.'],['Build','Design, develop and test the solution.'],['Deliver','Deploy, hand over and support the completed work.']]
export function Process(){
 return <Section><div className="label">Our approach</div><h2>How we work.</h2><div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([title,text],i)=><div key={title} className="border-t border-white/20 pt-6"><span className="font-mono text-neutral-400">0{i+1}</span><h3 className="mt-8">{title}</h3><p>{text}</p></div>)}</div></Section>
}
export default function Home(){
 return <><Hero/><Section id="studio"><div className="label">The studio</div><div className="split"><h2>Technology built around ideas that matter.</h2><div><p>NEYRA Studio brings design, development and intelligent automation together. We start with a business problem and build a digital product around the people who need it.</p><Link className="more" to="/about">About NEYRA ↗</Link></div></div></Section>
 <Capabilities/><Section><div className="label">Portfolio</div><h2>Selected work. Real solutions.</h2><ProjectGrid items={projects.filter(p=>p.featured)}/><Link className="more" to="/work">Explore all work ↗</Link></Section>
 <Section><div className="split"><h2>Why NEYRA?</h2><div>{['Business goals guide the brief','Practical solutions for everyday problems','Modern tools chosen for the job','Room to scale as needs change','Clear communication at every stage','One studio from design to deployment'].map(t=><div className="row" key={t}>{t}</div>)}</div></div></Section>
 <Process/><CTA/></>
}
