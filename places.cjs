// Usage: node places.cjs /absolute/path/to/bag.json ../coros-cycling-since-2026-07-19
const fs=require('node:fs'),[file,dir]=process.argv.slice(2)
const bag=JSON.parse(fs.readFileSync(file))
if(bag.links.some(l=>l.rel==='next'))throw Error('Incomplete boundary collection')
const bands=new Map(),row=y=>Math.floor(y*1000)
for(const {geometry:g,properties:p} of bag.features){
 for(const poly of g.type==='Polygon'?[g.coordinates]:g.coordinates){
 const rows=new Map()
 for(const ring of poly)for(let i=1;i<ring.length;i++){
 const [x,y]=ring[i-1],[u,v]=ring[i]
 for(let j=row(Math.min(y,v));j<=row(Math.max(y,v));j++){
 if(!rows.has(j)){let part={p,edges:[],min:Infinity,max:-Infinity};rows.set(j,part);if(!bands.has(j))bands.set(j,[]);bands.get(j).push(part)}
 let r=rows.get(j);r.min=Math.min(r.min,x,u);r.max=Math.max(r.max,x,u);r.edges.push([x,y,u,v])
 }}
 }}
function locate({longitude:x,latitude:y}){
 for(let {p,edges,min,max} of bands.get(row(y))||[]){
 if(x<min||x>max)continue
 let inside=false
 for(let [a,b,u,v] of edges)if((b>y)!==(v>y)&&x<a+(u-a)*(y-b)/(v-b))inside=!inside
 if(inside)return p
 }}
const places=new Map(),rides=[];let total=0,miss=0
for(let f of fs.readdirSync(dir).filter(f=>f.endsWith('-gps.json')).sort()){
 let track=JSON.parse(fs.readFileSync(dir+'/'+f)),seen=new Set(),last,meters=0
 for(let pt of track){
 total++;let p=locate(pt)
 if(!p){miss++;last=null;continue}
 if(last?.p===p){
 let m=Math.hypot((pt.longitude-last.pt.longitude)*111200*Math.cos(pt.latitude*Math.PI/180),(pt.latitude-last.pt.latitude)*111200)
 meters=m<100?meters+m:0
 }else meters=0
 last={p,pt}
 if(meters>=100){seen.add(p.woonplaats);if(!places.has(p))places.set(p,new Set());places.get(p).add(f)}
 }
 rides.push([f.slice(0,10),seen.size,[...seen]])
}
console.log(total,miss,places.size,new Set([...places.keys()].map(p=>p.bronhouder_naam)).size,[...new Set([...places.keys()].map(p=>p.provincie_naam))])
console.log(rides.sort((a,b)=>b[1]-a[1]).slice(0,3))
let data=[...places].map(([p,s])=>[p.woonplaats,s.size,p.provincie_naam]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
console.log(data.map(a=>a.slice(0,2).join(':')).join(', '))
fs.writeFileSync('places.json',JSON.stringify(data))
