"use client"
import {Action,type ActionProps,type Feedback} from "@/components/interactive/magnetic-button"
const sparks:Feedback=(el,x,y,ms,color)=>{
 for(let i=0;i<15;i++){
 const spark=document.createElement("span")
 Object.assign(spark.style,{position:"absolute",left:x+"px",top:y+"px",width:"5px",height:"10px",borderRadius:"3px",background:[color,"#ffe777","#829cff"][i%3],pointerEvents:"none"})
 el.append(spark)
 const angle=i*2*Math.PI/15,d=62+(i%4)*13
 const anim=spark.animate([{transform:"scale(.3)"},{transform:"translate("+Math.cos(angle)*d+"px,"+Math.sin(angle)*d+"px) rotate("+i*53+"deg)",opacity:0}],{duration:ms*1.5,easing:"ease-out"})
 anim.onfinish=anim.oncancel=()=>spark.remove()
 }
}
export function SparkButton(props:ActionProps){return <Action color="#ea8bca" feedback={sparks} {...props}/>}
