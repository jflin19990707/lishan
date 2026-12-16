// Package the exact online build as a self-contained, offline exhibition.
import { readFileSync as read, writeFileSync as write, readdirSync } from 'node:fs'
const docs=new URL('./docs/',import.meta.url)
const text=f=>read(new URL(f,docs),'utf8')
const data=Object.fromEntries(readdirSync(new URL('media/',docs)).filter(f=>!f.startsWith('.')&&f!=='chamber.jpg').map(f=>[f,read(new URL('media/'+f,docs)).toString('base64')]))
const code=text('app.js').replaceAll('</script','<\\/script')
const html=text('index.html').replace('href="seal.svg"',()=>'href="data:image/svg+xml;base64,'+Buffer.from(text('seal.svg')).toString('base64')+'"')
.replace(/<script src="app\.js[^"]*"><\/script>/,()=>'<!-- '+text('THREE-LICENSE.txt')+' -->\n<script type="application/json" id="inline-media">'+JSON.stringify(data)+'</script>\n<script>'+code+'</script>')
if(!html.includes('id="inline-media"'))throw Error('App tag missing')
write(new URL('./Lishan.html',import.meta.url),html)
