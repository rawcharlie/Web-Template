"use client"
import {useState,type CSSProperties,type ReactNode} from "react"
import {useReducedMotion} from "motion/react"

export type CardProps={title:string;kicker?:string;detail?:string;color?:string;duration?:number;className?:string}
export type Art=(active:boolean,color:string,transition:string)=>ReactNode

export function Panel({title,kicker,detail,color="#58bafa",duration=.45,className="",art,tilt=false,flip=false,beam=false}:CardProps&{art:Art;tilt?:boolean;flip?:boolean;beam?:boolean}){
 const [over,hover]=useState(false),[focus,setFocus]=useState(false),[open,toggle]=useState(false)
 const active=over||focus||open
 const reduced=useReducedMotion()
 const transition=reduced?"none":"all "+duration+"s cubic-bezier(.2,.78,.26,1)"
 const vars={ "--px":"50%","--py":"50%","--rx":"0deg","--ry":"0deg",perspective:950,maxWidth:"100%",width:316,display:"inline-block",textAlign:"left",verticalAlign:"middle",borderRadius:22} as CSSProperties
 const frame:CSSProperties={display:"flex",position:"relative",isolation:"isolate",flexDirection:"column",justifyContent:"space-between",width:"100%",minHeight:216,padding:20,borderRadius:22,overflow:"hidden",background:"linear-gradient(135deg,#1b2335,#090a13)",border:"1px solid "+color+"60",boxShadow:active?"0 12px 32px "+color+"30":"0 5px 16px #0002",color:"white",transition,transform:!reduced&&flip&&open?"rotateY(180deg)":!reduced&&tilt&&active?"rotateX(var(--rx)) rotateY(var(--ry))":"none"}
 return <button type="button" aria-pressed={open} aria-label={title} className={"focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary "+className} style={vars}
 onPointerEnter={e=>{if(e.pointerType!=="touch")hover(true)}} onPointerLeave={()=>hover(false)}
 onFocus={e=>setFocus(e.currentTarget.matches(":focus-visible"))} onBlur={()=>setFocus(false)}
 onClick={()=>toggle(!open)} onKeyDown={e=>{if(e.key==="Escape")toggle(false)}}
 onPointerMove={e=>{
 if(reduced)return
 const el=e.currentTarget,r=el.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 for(const [key,v] of Object.entries({px:x*100+"%",py:y*100+"%",rx:(.5-y)*22+"deg",ry:(x-.5)*25+"deg"}))el.style.setProperty("--"+key,v)
 }}>
 <span style={frame}>
 {beam&&<span aria-hidden className="absolute -inset-full -z-10 motion-safe:animate-spin" style={{background:"conic-gradient(transparent 72%,"+color+",white,transparent)",animationDuration:duration*7+"s"}}/>}
 {beam&&<span aria-hidden className="absolute inset-[2px] -z-10 rounded-[20px] bg-[#101321]"/>}
 <span aria-hidden className="absolute inset-0 -z-10 overflow-hidden" style={{opacity:open?.38:1,transition}}>{art(active,color,transition)}</span>
 <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-transparent to-black/30" aria-hidden/>
 <span className="flex items-center justify-between gap-2" style={{transform:flip&&open&&!reduced?"scaleX(-1)":"none"}}>
 <span className="rounded-full bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest">{kicker}</span>
 <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-white/30 bg-black/30 text-lg" style={{transition,rotate:open?"45deg":"0deg"}}>+</span></span>
 <span className="mt-14 block min-w-0 wrap-anywhere" style={{transform:flip&&open&&!reduced?"scaleX(-1)":"none"}}>
 <span className="block text-2xl font-semibold leading-tight tracking-tight">{title}</span>
 {open&&<span className="mt-1 block text-sm leading-snug text-white/90">{detail}</span>}
 </span>
 </span></button>
}

const artwork:Art=(active,c,transition)=>(<><span className="absolute inset-0" style={{backgroundImage:"radial-gradient("+c+"99 1px,transparent 1.4px)",backgroundSize:"16px 16px"}}/><span className="absolute inset-0" style={{background:"radial-gradient(circle at var(--px) var(--py),"+c+"c0,transparent 59%)",opacity:active?1:.4,transition}}/>{[0,1,2,3,4].map(i=><span key={i} className="absolute left-[30%] top-[26%] h-24 w-48 rounded-[50%] border border-white/45" style={{rotate:i*31+"deg",scale:active?"1.19":"1",transition}}/>)}</>)
export function SpotlightCard(props:CardProps){return <Panel color="#58bafa" art={artwork}  {...props}/>}