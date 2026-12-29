import React from 'react'
export default function ProjectGallery({gallery=[]}){
 return gallery.length?<div className="grid gap-8 my-12">{gallery.map(({src,alt})=><img className="w-full" key={src} src={src} loading="lazy" alt={alt}/>)}</div>:null
}
