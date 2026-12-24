"use client"
import {Action,type ActionProps,type Decoration} from "@/components/interactive/magnetic-button"
const shine:Decoration=(active,_c,transition)=><span className="absolute inset-0" style={{background:"linear-gradient(110deg, transparent 38%, #ffffffcf 50%, transparent 62%)",backgroundSize:"300% 100%",backgroundPosition:active?"0% 0":"100% 0",transition}}/>
export function ShimmerButton(props:ActionProps){return <Action color="#f7b955" decoration={shine} {...props}/>}
