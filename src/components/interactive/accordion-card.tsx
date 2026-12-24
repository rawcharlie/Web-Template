"use client"
import {Panel,type CardProps,type Art} from "@/components/interactive/spotlight-card"
const artwork:Art=(active,c,transition)=>(<span className="absolute inset-0 flex items-center justify-center">{Array.from({length:12},(_,i)=><span key={i} className="h-28" style={{width:active?"9%":"5%",transform:"skewY("+(i%2?36:-36)+"deg)",background:"linear-gradient(105deg,"+c+",#43262a)",opacity:i%2?.75:1,transition}}/>)}</span>)
export function AccordionCard(props:CardProps){return <Panel color="#f7b752" art={artwork}  {...props}/>}