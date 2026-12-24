"use client"
import {Action,type ActionProps,type Feedback} from "@/components/interactive/magnetic-button"
const ripple:Feedback=(el,x,y,ms)=>{
 const wave=document.createElement("span")
 const d=Math.hypot(el.clientWidth,el.clientHeight)*2
 Object.assign(wave.style,{pointerEvents:"none",position:"absolute",left:x-d/2+"px",top:y-d/2+"px",width:d+"px",height:d+"px",background:"#fff",borderRadius:"50%"})
 el.append(wave)
 const anim=wave.animate([{transform:"scale(0)",opacity:.65},{transform:"scale(1)",opacity:0}],{duration:ms,easing:"ease-out"})
 anim.onfinish=anim.oncancel=()=>wave.remove()
}
export function RippleButton(props:ActionProps){return <Action color="#3ec9d9" outline feedback={ripple} decoration={(_,c)=><span className="absolute inset-0 rounded-full border-2" style={{borderColor:c}}/>} {...props}/>}
