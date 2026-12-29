import React,{useState} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import {ArrowDown,ArrowLeft,ArrowRight,Check,Layers,Workflow,MoreHorizontal} from 'lucide-react'
import {Button} from './Layout'
import './hero.css'

const {sin,cos,hypot,atan2,PI}=Math
function point(t){
 return [62*(sin(t)+2*sin(2*t)),60*(cos(t)-2*cos(2*t)), -94*sin(3*t)]
}
const rings=Array.from({length:330},(_,i)=>{
 const t=i*2*PI/330,[x,y,z]=point(t),[u,v,w]=point(t+.001)
 const angle=atan2(v-y,u-x)*180/PI
 const width=52*Math.abs(w-z)/hypot(w-z,u-x,v-y)
 return {z,node:<ellipse key={i} transform={`translate(${x} ${y}) rotate(${angle})`} rx={width+.6} ry="52" fill="#101011" stroke="url(#metal)" strokeWidth="2"/>}
}).sort((a,b)=>a.z-b.z).map(r=>r.node)
export function Sculpture(){
 return <svg viewBox="-250 -247 500 436" aria-hidden="true"><defs><linearGradient id="metal" x1="0" y1="0" x2=".78" y2="1">
 {['#333','#fff','#aaa','#555','#eee','#fff','#555','#eee'].map((color,i)=><stop key={i} offset={i/7} stopColor={color}/>)}</linearGradient></defs>{rings}</svg>
}
const samples=[
 <div className="forma"><div className="flex justify-between items-center"><b className="flex gap-2 items-center"><Layers/> Forma®</b><small>Index　　 Objects　　 Studio　　 ↗</small></div><Sculpture/><div className="folio">FIG. 01　 /　 STRUCTURE</div></div>,
 <div className="graph"><div className="flex justify-between">Overview <MoreHorizontal/></div><strong>24,892</strong> <small>↗ 18.6%</small>
 <svg viewBox="0 0 300 98"><defs><linearGradient id="fade" x2="0" y2="1"><stop stopOpacity=".3"/><stop offset="1" stopOpacity="0"/></linearGradient></defs>
 {[20,50,80].map(y=><path key={y} stroke="#ccc" strokeDasharray="3 4" d={'M0 '+y+'h300'}/>)}
 <path d="M0 80 Q15 77 24 65 T49 63 T80 53 T100 48 T125 36 T159 44 T185 38 T215 28 T245 24 T276 13 L300 4 V98 H0" fill="url(#fade)" stroke="black" strokeWidth="2.4"/></svg>
 <small className="flex justify-between">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=><span key={d}>{d}</span>)}</small></div>,
 <div className="flow"><div className="flex items-center gap-3"><Workflow/> Automation <MoreHorizontal className="ml-auto"/></div>{['Request received','Review complete','Report delivered'].map(item=><div key={item} className="flex justify-between items-center">{item}<Check/></div>)}</div>
]
const names=['Web design','Analytics','Automation']
export default function Hero(){
 const [index,set]=useState(0),reduce=useReducedMotion()
 return <section className="hero">
 <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
 <div className="label">Digital Solutions Studio</div>
 <h1>We turn ideas<br/>into powerful<br/><span>digital solutions.</span></h1>
 <p>From websites and software to AI-powered automation, we build technology that helps businesses grow.</p>
 <div className="actions"><Button/><Button secondary to="/work">Explore Our Work</Button></div>
 </motion.div>
 <div className="stage" aria-label="Illustrative product interface concepts">
 {samples.map((el,i)=>{const slot=(i-index+3)%3;return <motion.div key={i} className={'slot s'+slot} aria-hidden initial={{opacity:0}} animate={{opacity:1,rotate:[-8,-6,8][slot]}} transition={{duration:.65}}>
 <motion.div animate={reduce?{}:{y:[0,-8,0]}} transition={{duration:5+i,repeat:Infinity,ease:'easeInOut'}}>{el}</motion.div></motion.div>})}
 </div>
 <div className="rail"><a href="#studio"><ArrowDown size={16}/> Scroll to explore</a>
 <div className="flex items-center gap-3"><span aria-live="polite">0{index+1} / 03　 {names[index]} concept</span>
 {[-1,1].map(n=><button key={n} aria-label={n===1?'Next concept':'Previous concept'} onClick={()=>set((index+n+3)%3)}>{n===1?<ArrowRight/>:<ArrowLeft/>}</button>)}</div></div>
 </section>
}
