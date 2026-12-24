"use client"
import {useRef,useState, type CSSProperties,type MouseEvent,type ReactNode} from "react"
import {useReducedMotion} from "motion/react"
export type ActionProps={label:string;color?:string;duration?:number;href?:string;onClick?:(e:MouseEvent<HTMLElement>)=>void;className?:string}
export type Feedback=(el:HTMLElement,x:number,y:number,ms:number,color:string)=>void
export type Decoration=(active:boolean,c:string,transition:string,duration:number)=>ReactNode
export function Action({label,color="#8d97ff",duration=.45,href,onClick,className="",feedback,decoration,magnetic=false,morph=false,outline=false,slide=false}:ActionProps&{feedback?:Feedback;decoration?:Decoration;magnetic?:boolean;morph?:boolean;outline?:boolean;slide?:boolean}){
 const reduce=useReducedMotion(),[over,hover]=useState(false),[focus,setFocus]=useState(false)
 const active=over||focus
 const transition=reduce?"none":"all "+duration+"s cubic-bezier(.2,.8,.15,1)"
 const frame=useRef<HTMLSpanElement>(null)
 const style:CSSProperties={display:"inline-flex",alignItems:"center",justifyContent:"center",isolation:"isolate",position:"relative",overflow:feedback&&!outline?"visible":"hidden",background:outline?"#101321":color,color:outline?"#fff":"#08101c",fontWeight:650,fontSize:15,lineHeight:1.3,padding:"16px 26px",minHeight:50,maxWidth:"100%",borderRadius:morph&&!active?9:50,transition,boxShadow:active?"0 8px 24px "+color+"50":"0 3px 10px #0002"}
 const content=<>{decoration?.(active,color,transition,duration)}<span className="relative inline-flex items-center gap-2 wrap-anywhere" style={{transition,translate:slide&&active?"-8px 0":"0"}}>{label}<span aria-hidden style={{transition,translate:slide&&active?"14px 0":"0",rotate:magnetic&&active?"45deg":"0deg"}}>{magnetic?"↗":"→"}</span></span></>
 function click(e:MouseEvent<HTMLElement>){
 if(!reduce){
 const el=e.currentTarget,r=el.getBoundingClientRect()
 const x=e.detail?e.clientX-r.x:r.width/2,y=e.detail?e.clientY-r.y:r.height/2
 if(feedback)feedback(el,x,y,duration*1000,color)
 else el.animate([{scale:1},{scale:.93},{scale:1}],{duration:duration*650})
 }
 onClick?.(e)
 }
 const props={onClick:click,onFocus:()=>setFocus(true),onBlur:()=>setFocus(false),style,className:"cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary "+className}
 return <span ref={frame} style={{display:"inline-block",maxWidth:"100%",transition,transform:"translate(var(--dx,0px),var(--dy,0px))"}} onPointerEnter={()=>hover(true)}
 onPointerMove={e=>{
 if(!magnetic||reduce||e.pointerType==="touch")return
 const el=e.currentTarget,r=el.getBoundingClientRect()
 el.style.setProperty("--dx",(e.clientX-r.x-r.width/2)*.23+"px")
 el.style.setProperty("--dy",(e.clientY-r.y-r.height/2)*.34+"px")
 }}
 onPointerLeave={()=>{hover(false);frame.current?.style.removeProperty("--dx");frame.current?.style.removeProperty("--dy")}}>
 {href?<a {...props} href={href}>{content}</a>:<button type="button" {...props}>{content}</button>}
 </span>
}

export function MagneticButton(props:ActionProps){return <Action color="#8d97ff" magnetic {...props}/>}
