import {projects} from './projects.js'
export const meta={
 '/':['Digital Solutions Studio','From websites and software to AI-powered automation, we build technology that helps businesses grow.'],
 '/services':['Services','Explore web development, business software, AI automation, applications and cloud services.'],
 '/work':['Our Work','Explore digital product prototypes and case studies from NEYRA Studio.'],
 '/about':['About','How NEYRA Studio approaches design, development and delivery.'],
 '/contact':['Contact','Discuss a website, custom software or automation project with NEYRA Studio.'],
 ...Object.fromEntries(projects.map(p=>['/work/'+p.slug,[p.title,p.description]]))
}
