import React from 'react'
import {Link,useParams} from 'react-router-dom'
import {projects} from '../data/projects'
import {Cover} from '../components/ProjectCard'
import ProjectGallery from '../components/ProjectGallery'
import {CTA,Section} from '../components/Layout'
export function Missing(){
 return <div className="intro"><h1>Page not found.</h1><Link className="more" to="/">Return home ↗</Link></div>
}
export default function ProjectCaseStudy(){
 const {slug}=useParams(),p=projects.find(item=>item.slug===slug)
 if(!p)return <Missing/>
 const study=p.caseStudy,next=projects[(projects.indexOf(p)+1)%projects.length]
 const rows=[['Overview',study.overview||p.detail||p.description],['Challenge',study.challenge],['Our approach',study.approach],['Solution',study.solution],['Feature scope',study.features?.join(' · ')],['Technology',p.technologies?.join(' · ')]]
 return <><div className="intro"><h1>{p.title}</h1><p>{p.category} / {p.status} {p.client&&'· '+p.client}</p></div><Cover p={p}/>
 <Section>{rows.map(([title,value])=>value&&<div className="row split" key={title}><h3>{title}</h3><p>{value}</p></div>)}
 <ProjectGallery gallery={p.gallery}/><p>{study.outcome||p.status}</p>
 <div className="flex gap-8">{p.liveUrl&&<a className="more" href={p.liveUrl} target="_blank" rel="noreferrer">View live project ↗</a>}{p.githubUrl&&<a className="more" href={p.githubUrl}>GitHub ↗</a>}</div>
 {next!==p&&<Link className="block mt-20 text-3xl" to={'/work/'+next.slug}>Next project · {next.title} →</Link>}</Section><CTA/></>
}
