"use client"
import {Action,type ActionProps,type Decoration} from "@/components/interactive/magnetic-button"
const liquid:Decoration=(active,c,transition)=><span className="absolute left-1/2 size-72 -translate-x-1/2 rounded-[42%]" style={{background:c+"88",transition,top:active?"-45%":"90%",rotate:active?"48deg":"0deg"}}/>
export function LiquidButton(props:ActionProps){return <Action color="#58dfbf" outline decoration={liquid} {...props}/>}
