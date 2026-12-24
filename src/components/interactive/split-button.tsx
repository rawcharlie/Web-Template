"use client"
import {Action,type ActionProps,type Decoration} from "@/components/interactive/magnetic-button"
const split:Decoration=(active,c,transition)=><>{[-1,1].map(d=><span key={d} className="absolute inset-y-0 w-1/2" style={{background:c+"77",left:d<0?0:"50%",transition,translate:active?100*d+"% 0":"0"}}/>)}</>
export function SplitButton(props:ActionProps){return <Action color="#a3b1ff" outline decoration={split} {...props}/>}
