import type { Project } from "./model";
export type Picked = {
  uid: string;
  path: string;
  tag: string;
  text: string;
  link?: { href: string; label: string; first: boolean };
};
export type Audit = {
  overflow: boolean;
  missingAlt: number;
  broken: string[];
  duplicates: string[];
  unlabelled: number;
  contrast: number;
};
const keyframes = `{
 Fade:[{opacity:0},{opacity:1}],
 Rise:[{opacity:0,translate:"0 24px"},{opacity:1,translate:"0 0"}],
 Zoom:[{opacity:0,scale:.82},{opacity:1,scale:1}],
 Blur:[{filter:"blur(10px)",opacity:0},{filter:"blur(0)",opacity:1}],
 Slide:[{translate:"-32px 0",opacity:0},{translate:"0 0",opacity:1}],
 Lift:[{translate:"0 0"},{translate:"0 -7px"},{translate:"0 0"}],
 Pulse:[{scale:1},{scale:1.08},{scale:1}],
 Tilt:[{rotate:"0deg"},{rotate:"-4deg"},{rotate:"2deg"},{rotate:"0deg"}]
}`;
export const effectsSource = `"use client"
import {useEffect} from "react"
type Settings={animation?:string,animationDelay?:number,easing?:string,mobileSize?:number,mobileWidth?:number,animationMs?:number,href?:string,size?:number,weight?:number,width?:number,height?:number,align?:string,padding?:number,color?:string,text?:string}
export default function Effects({layers}:{layers:Record<string,Record<string,Settings>>}){
useEffect(()=>{
const events=new AbortController()
const reduced=matchMedia("(prefers-reduced-motion: reduce)")
const frames:Record<string,Keyframe[]> = ${keyframes}
for(const root of document.querySelectorAll<HTMLElement>("[data-layer]")){
 const config=layers[root.dataset.layer||""]
 if(!config)continue
 for(const [path,style] of Object.entries(config)){
 let el:Element|undefined=root
 for(const n of path.split("."))el=el?.children[Number(n)]
 if(!(el instanceof HTMLElement))continue
 if(style.href && el instanceof HTMLAnchorElement){
   el.setAttribute("href",style.href)
   el.addEventListener("click",event=>event.stopPropagation(),{signal:events.signal})
 }
 if(style.text!==undefined&&el.childElementCount===0&&!["INPUT","TEXTAREA","SCRIPT","STYLE"].includes(el.tagName))el.textContent=style.text
 if(style.mobileSize){el.dataset.wcPhoneSize="";el.style.setProperty("--wc-phone-size",style.mobileSize+"px")}
 if(style.mobileWidth){if(getComputedStyle(el).display==="inline")el.dataset.wcPhoneInline="";el.dataset.wcPhoneWidth="";el.style.setProperty("--wc-phone-width",style.mobileWidth+"%")}
 if(style.size)el.style.fontSize=style.size+"px"
 if(style.color)el.style.color=style.color
 if((style.width||style.height)&&getComputedStyle(el).display==="inline")el.style.display="inline-block"
 if(style.width){el.style.width=style.width+"%";el.style.maxWidth="none"}
 if(style.height)el.style.height=style.height+"px"
 if(style.padding!==undefined)el.style.padding=style.padding+"px"
 if(style.weight)el.style.fontWeight=String(style.weight)
 if(style.align)el.style.textAlign=style.align
 const name=style.animation
 if(name&&Object.hasOwn(frames,name)){
   const node=el
   let running:Animation|undefined
   const play=()=>{
     if(reduced.matches||running?.playState==="running")return
     running=node.animate(frames[name],{id:'wc-entry',duration:style.animationMs??500,delay:style.animationDelay??0,fill:"backwards",easing:style.easing??"ease-out"})
   }
   const {signal}=events
   signal.addEventListener("abort",()=>running?.cancel())
   if(["Lift","Pulse","Tilt"].includes(name)){
     node.addEventListener("pointerenter",play,{signal})
     node.addEventListener("focusin",play,{signal})
     node.addEventListener("pointerdown",play,{signal})
   }else{
     const observer=new IntersectionObserver(entries=>{
       if(entries.some(e=>e.isIntersecting)){observer.disconnect();play()}
     })
     observer.observe(node)
     signal.addEventListener("abort",()=>observer.disconnect())
   }
 }
 }
}
return ()=>events.abort()
},[layers])
return null
}`;
import { safeLink } from "./pages";
export function styles(p: Project) {
  return Object.fromEntries(
    p.blocks
      .filter((b) => !b.hidden && b.elements)
      .map((b) => [
        b.uid,
        Object.fromEntries(
          Object.entries(b.elements!).map(([path, style]) => [
            path,
            style.href && !safeLink(style.href)
              ? { ...style, href: undefined }
              : style,
          ]),
        ),
      ]),
  );
}
export const inspectorScript = `
let inspectMode=false
addEventListener("message",e=>{if(e.source===parent&&e.data?.kind==="inspect"){inspectMode=e.data.active;document.documentElement.classList.toggle("inspecting",inspectMode)}})
document.addEventListener("click",e=>{
 if(!inspectMode)return
 const root=e.target.closest("[data-layer]")
 if(!root)return
 e.preventDefault();e.stopImmediatePropagation()
 const a=e.target.closest("a[href]")
 let node=a||e.target.closest("a,button,h1,h2,h3,h4,p,span,img,label,li,div,section,article")||e.target
 if(!root.contains(node)||root===node)return
 const picked=node,path=[]
 while(node!==root){path.unshift(Array.prototype.indexOf.call(node.parentElement.children,node));node=node.parentElement}
 const link=a?{href:a.getAttribute("href"),label:a.textContent.trim(),first:a===root.querySelector("a[href]")}:undefined
 parent.postMessage({kind:"picked",uid:root.dataset.layer,path:path.join("."),tag:picked.tagName,text:picked.childElementCount?"":picked.textContent.slice(0,2000),link},"*")
},true)
function audit(){
const all=s=>Array.from(document.querySelectorAll(s))
const ids=all("[id]").map(el=>el.id)
const luminance=c=>{
 const rgb=c.match(/[\\d.]+/g).map(Number)
 if(rgb.length>3&&rgb[3]<1)return null
 return rgb.slice(0,3).reduce((v,x,i)=>v+[.2126,.7152,.0722][i]*(x<=10?x/3294.6:((x/255+.055)/1.055)**2.4),0)
}
const contrast=all("p,span,a,button,label,h1,h2,h3").filter(el=>{
const s=getComputedStyle(el)
if(!el.offsetWidth||!el.textContent.trim()||!s.color.startsWith("rgb"))return false
let bg=null
for(let n=el;n&&bg===null;n=n.parentElement){
const cs=getComputedStyle(n)
if(cs.backgroundImage!=="none"||!cs.backgroundColor.startsWith("rgb"))return false
bg=luminance(cs.backgroundColor)
}
const fg=luminance(s.color)
return fg!==null&&bg!==null&&(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)<(parseFloat(s.fontSize)>=24?3:4.5)
}).length
parent.postMessage({kind:"audit",overflow:document.documentElement.scrollWidth>innerWidth+1,missingAlt:all("img:not([alt])").length,broken:all('a[href^="#"]').map(a=>a.getAttribute("href")).filter(h=>!ids.includes(h.slice(1))),duplicates:ids.filter((id,i)=>ids.indexOf(id)!==i),unlabelled:all("input,textarea,select").filter(e=>e.type!=="hidden"&&!e.labels?.length&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")).length,contrast},"*")
}
addEventListener("resize",audit)
addEventListener("load",()=>setTimeout(audit,350))
`;

// Only the sandboxed editor receives playback commands. Exports use real triggers.
export const timelineScript = `
{
 const frames=${keyframes}
 const active=new Map()
 let current
 function clear(){
  for(const animation of active.values())animation.cancel()
  active.clear()
 }
 addEventListener("message",event=>{
  if(event.source!==parent||event.data?.kind!=="wc-timeline")return
  const {uid,time,rows}=event.data
  if(uid!==current||time==="reset"||time==="play")clear()
  current=uid
  if(time==="reset")return
  const root=Array.from(document.querySelectorAll("[data-layer]")).find(el=>el.dataset.layer===uid)
  if(!root)return
  if(time==="play"){
   root.scrollIntoView({block:"nearest"})
   if(matchMedia("(prefers-reduced-motion: reduce)").matches)return
  }
  for(const row of rows){
   let node=root
   for(const n of row.path.split("."))node=node?.children[Number(n)]
   if(!(node instanceof HTMLElement)||!Object.hasOwn(frames,row.name))continue
   let animation=active.get(node)
   if(!animation){
    for(const a of node.getAnimations())if(a.id==="wc-entry")a.cancel()
    animation=node.animate(frames[row.name],{id:"wc-preview",duration:row.duration,delay:row.delay,easing:row.easing,fill:"backwards"})
    active.set(node,animation)
   }
   if(time!=="play"){animation.pause();animation.currentTime=time}
  }
 })
}
`
