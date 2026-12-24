"use client"
import {Panel,type CardProps,type Art} from "@/components/interactive/spotlight-card"
const artwork:Art=(active,c,transition)=>(<>{Array.from({length:11},(_,i)=><span key={i} className="absolute left-1/2 top-1/2 h-24 w-40 -translate-1/2 rounded-[40%] border" style={{transition,borderColor:c,rotate:i*(active?15:6)+"deg",scale:String(1-i*.065)}}/>)}</>)
export function BorderGlowCard(props:CardProps){return <Panel color="#fb7185" art={artwork} beam {...props}/>}