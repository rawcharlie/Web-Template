"use client"
import {Panel,type CardProps,type Art} from "@/components/interactive/spotlight-card"
const artwork:Art=(active,c,transition)=>(<span className="absolute inset-0 grid grid-cols-12 gap-1 p-2">{Array.from({length:96},(_,i)=><span key={i} style={{background:c,opacity:.12+.8*Math.abs(Math.sin(i*7)),transform:active?"scale(1)":"scale("+(.05+.7*Math.abs(Math.sin(i*3)))+")",transition,transitionDelay:transition==="none"?"0s":i*.004+"s"}}/>)}</span>)
export function PixelCard(props:CardProps){return <Panel color="#a0e756" art={artwork}  {...props}/>}