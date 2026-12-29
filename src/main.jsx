import React,{useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom'
import {MotionConfig,motion} from 'framer-motion'
import {Navbar,Footer} from './components/Layout'
import Home from './pages/Home'
import {Services,Work,About,Contact} from './pages/Pages'
import ProjectCaseStudy,{Missing} from './pages/ProjectCaseStudy'
import {meta} from './data/meta'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-700.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import './index.css'
import './pages.css'

function App(){
 const location=useLocation(),path=location.pathname.replace(/\/$/,'')||'/'
 useLayoutEffect(()=>{
 const [title,description]=meta[path]||['Page not found','NEYRA Studio']
 document.title=title+' | NEYRA Studio'
 for(const [key,value] of Object.entries({'og:title':document.title,description,'og:description':description})){
 const attr=key==='description'?'name':'property'
 let tag=document.head.querySelector(`meta[${attr}="${key}"]`)
 if(!tag){tag=document.createElement('meta');tag.setAttribute(attr,key);document.head.append(tag)}
 tag.content=value
 }
 const target=document.getElementById(location.hash.slice(1))
 if(target)target.scrollIntoView()
 else window.scrollTo(0,0)
 },[location])
 return <MotionConfig reducedMotion="user"><Navbar/><motion.main key={path} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.35}} className="wrap">
 <Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/work" element={<Work/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/work/:slug" element={<ProjectCaseStudy/>}/><Route path="*" element={<Missing/>}/></Routes>
 </motion.main><Footer/></MotionConfig>
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
