// Only the editor frame reports geometry. Project updates stay in the parent.
export const canvasScript = `
;(()=>{
let pending=false,hover="",selection
function measure(){
 if(pending||!inspectMode)return
 pending=true
 requestAnimationFrame(()=>{
   pending=false
   const boxes=Array.from(document.querySelectorAll("[data-layer]"),el=>{
     const {top,bottom}=el.getBoundingClientRect()
     return {uid:el.dataset.layer,top,bottom}
   }).filter(b=>b.bottom>b.top)
   let rect
   if(selection){
     let el=Array.from(document.querySelectorAll("[data-layer]")).find(x=>x.dataset.layer===selection.uid)
     for(const i of selection.path.split("."))el=el?.children[+i]
     if(el instanceof HTMLElement&&el.parentElement){
       const {left,top,width,height}=el.getBoundingClientRect()
       const parentStyle=getComputedStyle(el.parentElement)
       const base=el.parentElement.clientWidth-parseFloat(parentStyle.paddingLeft)-parseFloat(parentStyle.paddingRight)
       rect={left,top,width,height,base,uid:selection.uid,path:selection.path}
     }
   }
   parent.postMessage({kind:"bounds",boxes,hover,height:innerHeight,rect},"*")
 })
}
addEventListener("message",e=>{
 if(e.source!==parent)return
 if(e.data?.kind==="inspect"){selection=e.data.selection;measure()}
 if(e.data?.kind==="pan")scrollBy({left:e.data.dx||0,top:e.data.delta,behavior:"instant"})
 if(e.data?.kind==="resume"&&e.data.y>0)requestAnimationFrame(()=>scrollTo({top:e.data.y,behavior:"instant"}))
})
addEventListener("scroll",measure,true)
addEventListener("resize",measure)
new ResizeObserver(measure).observe(document.body)
document.addEventListener("contextmenu",e=>{
 const root=e.target.closest("[data-layer]")
 if(!root||!inspectMode)return
 e.preventDefault()
 parent.postMessage({kind:"context",uid:root.dataset.layer,x:e.clientX,y:e.clientY},"*")
},true)
document.addEventListener("pointerover",e=>{
 const uid=e.target.closest("[data-layer]")?.dataset.layer
 if(uid&&uid!==hover){hover=uid;measure()}
})
document.addEventListener("dblclick",e=>{
 const el=e.target,root=el.closest("[data-layer]")
 if(!inspectMode||!root||root===el||el.childElementCount||!el.matches("a,button,h1,h2,h3,h4,h5,h6,p,span,strong,em,b,i,small,blockquote,li,label,div,td,th,figcaption")||!el.textContent.trim())return
 e.preventDefault();e.stopImmediatePropagation()
 const path=[]
 for(let node=el;node!==root;node=node.parentElement)path.unshift(Array.prototype.indexOf.call(node.parentElement.children,node))
 const {left,top,width,height}=el.getBoundingClientRect()
 parent.postMessage({kind:"inline",uid:root.dataset.layer,path:path.join("."),text:el.textContent,left,top,width,height},"*")
},true)
addEventListener("scroll",()=>parent.postMessage({kind:"position",y:scrollY},"*"))
})()
`;
