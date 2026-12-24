"use client"
import {Panel,type CardProps,type Art} from "@/components/interactive/spotlight-card"
const artwork:Art=(active,c,transition)=>(<>{[0,1,2].map(i=><span key={i} className="absolute left-1/2 top-1/2 grid h-32 w-24 -translate-1/2 place-items-center rounded-lg border border-white/50 font-serif text-6xl text-black/65 shadow-xl" style={{transition,background:[c,"#ffc781","#ecebdc"][i],rotate:(i-1)*(active?28:12)+"deg",marginLeft:(i-1)*(active?56:27)+"px"}}>0{i+1}</span>)}</>)
export function StackCard(props:CardProps){return <Panel color="#66d3fc" art={artwork}  {...props}/>}