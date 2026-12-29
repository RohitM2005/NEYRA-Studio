import React,{useState} from 'react'
import {Button,Section,ContactLinks,CTA} from '../components/Layout'
import {services} from '../data/services'
import {people} from '../data/studio'
import {projects} from '../data/projects'
import {Capabilities,Process} from './Home'
import ProjectGrid from '../components/ProjectGrid'
function Intro({label,title,children}){
 return <div className="intro"><div className="label">{label}</div><h1>{title}</h1>{children}</div>
}
export function Services(){
 return <><Intro label="Services" title="What we build."/>
 {services.map(({name,id,detail,summary,features,Icon,example})=><Section key={id} id={id}><div className="split"><div><h2>{name}</h2><p>{summary} {detail}</p><ul className="my-8">{features.map(f=><li className="row" key={f}>{f}</li>)}</ul><Button/></div>
 <div className="example"><Icon size={96} strokeWidth={.8}/><span>{example}</span></div></div></Section>)}</>
}
export function Work(){
 const [filter,set]=useState('All')
 const tags=p=>[p.category,...p.tags||[]]
 return <><Intro label="Portfolio" title="Our work."/><div className="filters">{['All',...new Set(projects.flatMap(tags))].map(tag=><button aria-pressed={filter===tag} key={tag} onClick={()=>set(tag)}>{tag}</button>)}</div>
 <ProjectGrid items={projects.filter(p=>filter==='All'||tags(p).includes(filter))}/><CTA/></>
}
export function About(){
 return <><Intro label="About NEYRA Studio" title="Our philosophy."><p>We believe technology should solve meaningful problems and create practical business value. That means asking who will use a product, what gets in their way today and how the work should feel tomorrow.</p></Intro>
 <Capabilities/><Process/>{people.length>0&&<Section><h2>People behind NEYRA</h2>{people.map(person=><p key={person}>{person}</p>)}</Section>}<CTA/></>
}
export function Contact(){
 return <Intro label="Contact" title="Let's discuss your next project."><p>Whether you have a clear requirement or just an idea, we'd love to hear from you.</p><div id="channels"><ContactLinks/></div></Intro>
}
