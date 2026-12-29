import React from 'react'
import FeaturedProject from './FeaturedProject'
import ProjectCard from './ProjectCard'
export default function ProjectGrid({items}){
 return <div className="portfolio">{items.map(p=>p.featured?<FeaturedProject key={p.slug} p={p}/>:<ProjectCard key={p.slug} p={p}/>)}</div>
}
