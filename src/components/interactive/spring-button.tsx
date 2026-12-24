"use client"
import {Action,type ActionProps,type Feedback} from "@/components/interactive/magnetic-button"
const spring:Feedback=(el,_x,_y,ms)=>{el.animate([{transform:"scale(1)"},{transform:"scale(1.08,.75)"},{transform:"scale(.94,1.18) translateY(-6px)"},{transform:"scale(1.04,.95)"},{transform:"none"}],{duration:ms})}
export function SpringButton(props:ActionProps){return <Action color="#ff9776" feedback={spring} {...props}/>}
