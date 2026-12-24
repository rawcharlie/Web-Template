"use client"
import {Action,type ActionProps,type Decoration} from "@/components/interactive/magnetic-button"
const beam:Decoration=(_active,c,_transition,duration)=><><span className="absolute -inset-[170%] motion-safe:animate-spin" style={{background:"conic-gradient(transparent 65%,"+c+",white,transparent)",animationDuration:duration*5+"s"}}/><span className="absolute inset-[2px] rounded-full bg-[#111526]"/></>
export function BorderBeamButton(props:ActionProps){return <Action color="#e194ff" outline decoration={beam} {...props}/>}
