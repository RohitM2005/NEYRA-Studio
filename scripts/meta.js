import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {meta} from '../src/data/meta.js'
const html=readFileSync('dist/index.html','utf8')
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
for(const [url,[name,description]] of Object.entries(meta)){
 const title=escape(name)+' | NEYRA Studio'
 const dir='dist'+url.slice(0,url.lastIndexOf('/'))
 mkdirSync(dir,{recursive:true})
 writeFileSync(url==='/'?'dist/index.html':'dist'+url+'.html',html.replace('<title>NEYRA Studio</title>',`<title>${title}</title><meta property="og:title" content="${title}"><meta name="description" content="${escape(description)}"><meta property="og:description" content="${escape(description)}">`))
}
