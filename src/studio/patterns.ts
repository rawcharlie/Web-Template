import type { Block } from "./model";
export const art = {
  Editorial:
    "h1{font-family:Georgia,serif;font-weight:400;font-size:clamp(3rem,7vw,7rem);line-height:1.03} h2{font-style:italic} article{border-radius:0!important}",
  Swiss:
    "h1,h2{text-align:left;letter-spacing:-.065em;font-weight:800} section{border-top:2px solid} article{border:0!important;border-radius:0!important;box-shadow:none!important}",
  Bento:
    "article{border-radius:28px!important;box-shadow:0 10px 28px #151b3712}article:first-child{background:var(--primary-muted)}h1{letter-spacing:-.045em}",
  Glass:
    "section{background:linear-gradient(120deg,var(--primary-muted),var(--background))!important}article{backdrop-filter:blur(10px);background:#ffffff55!important}",
  Bold: "h1,h2{text-transform:uppercase;letter-spacing:-.04em;font-weight:900}article,button,a[class*=rounded]{border:2px solid currentColor!important;border-radius:0!important;box-shadow:4px 4px 0 var(--foreground)!important}",
  Corporate:
    "h1,h2{border-left:5px solid var(--primary);padding-left:1rem;text-align:left}article{border-top:4px solid var(--primary)!important}",
  Organic:
    "section:nth-child(1){border-radius:0 0 5vw 5vw}article,img{border-radius:38px 10px!important}h1,h2{font-family:Georgia,serif}",
  Cinematic:
    "h1{font-size:clamp(3rem,6vw,8rem);text-transform:uppercase}section:has(h1){min-height:75vh;display:grid;align-items:center;background:radial-gradient(ellipse at top,var(--primary),#071020 85%)!important;color:white}section:has(h1) :is(h1,p){color:white}",
  Clinic:
    "section:has(h1){background:linear-gradient(20deg,var(--primary-muted),var(--background))!important}article,button,a[class*=rounded]{border-radius:24px!important}h1{line-height:1.15}",
  Commerce:
    "h1{font-weight:900;letter-spacing:-.05em}article{box-shadow:none!important;border-radius:0!important}a[class*=rounded]{text-transform:uppercase;font-size:.8rem;letter-spacing:.09em}",
  Vintage:
    "h1,h2,h3{font-family:Georgia,serif;font-style:italic}article{outline:1px solid var(--primary);outline-offset:-6px}section:has(h1){border-block:4px double var(--primary)}",
  Classic:
    "h1,h2,h3{font-family:Georgia,serif;font-weight:400}h2{border-bottom:1px solid var(--primary);padding-bottom:1rem}a[class*=rounded]{border-radius:0!important}",
};
export const patterns: Record<string, string> = {
  "Announcement bar":
    '<aside style={{background:"var(--primary)",color:"var(--primary-foreground)",padding:14,textAlign:"center"}}><a href="#contact">Now accepting new enquiries →</a></aside>',
  "Quick enquiry":
    '<a href="#contact" style={{position:"fixed",right:25,bottom:25,zIndex:20,borderRadius:100,background:"var(--primary)",color:"var(--primary-foreground)",padding:"14px 26px"}}>Enquire now ↗</a>',
  "Appointment request":
    '<form onSubmit={e=>{e.preventDefault();location.hash="contact"}}><h2>Plan your visit</h2><label>Preferred date <input type="date" required value={text} onChange={e=>setText(e.target.value)}/></label><p>Include this date in your enquiry: {text||"select a date"}</p><button>Continue to contact</button></form>',
  "Rate calculator":
    '<><h2>Estimate your stay</h2><label>Nights <input type="range" min={1} max={30} value={n+1} onChange={e=>setN(+e.target.value-1)}/></label><p>{n+1} nights · ₹{((n+1)*3200).toLocaleString("en-IN")} before taxes</p><a href="#contact">Check availability →</a></>',
  "Menu filter":
    '<><h2>Explore our menu</h2>{["Breakfast","Lunch","Drinks"].map((label,i)=><button key={label} aria-pressed={i===n} onClick={()=>setN(i)}>{label}</button>)}<p>{["Masala dosa · ₹160","Seasonal thali · ₹320","Cold coffee · ₹140"][n]}</p></>',
  "Service selector":
    '<><h2>What do you need?</h2><div style={{display:"flex",gap:15,flexWrap:"wrap"}}>{choices.map((x,i)=><button key={x} aria-pressed={i===n} onClick={()=>setN(i)}>{x}</button>)}</div><a href="#contact">Ask about {choices[n]} →</a></>',
  "Search directory":
    '<><h2>Find a service</h2><input aria-label="Search" placeholder="Start typing…" value={text} onChange={e=>setText(e.target.value)}/>{choices.filter(x=>x.toLowerCase().includes(text.toLowerCase())).map(x=><p key={x}>{x}</p>)}</>',
  "Process timeline":
    '<><h2>How we work</h2>{["Discovery call","Design and planning","Delivery and support"].map((x,i)=><div key={x} style={{borderLeft:"2px solid var(--primary)",padding:18}}>0{i+1}　{x}</div>)}</>',
  "Card carousel":
    "<><h2>{choices[n]}</h2><p>{n+1} / {choices.length}</p><button onClick={()=>setN((n+choices.length-1)%choices.length)}>← Previous</button><button onClick={()=>setN((n+1)%choices.length)}>Next →</button></>",
  "Comparison slider":
    '<><h2>Before and after</h2><div style={{height:240,background:"var(--primary-muted)"}}><div style={{background:"var(--primary)",height:"100%",width:(n+1)+"%"}}/></div><input aria-label="Reveal" type="range" min={0} max={99} value={n} onChange={e=>setN(+e.target.value)}/></>',
  "Expandable details":
    "<><h2>Explore options</h2>{choices.map(x=><details key={x}><summary>{x}</summary><p>Contact our team for availability and pricing.</p></details>)}</>",
  "Video feature":
    '<><h2>Take a tour</h2><video controls preload="none" style={{width:"100%",aspectRatio:"16/9",background:"#141414"}} src="/tour.mp4"><track kind="captions" src="/captions.vtt"/></video></>',
  "Local time":
    '<><h2>Opening hours</h2><p>Monday–Saturday · 9 am to 6 pm</p><button onClick={()=>setText(new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata"}))}>Check local time</button><p>{text}</p></>',
  "Split callout":
    '<div style={{display:"flex",gap:32,flexWrap:"wrap",alignItems:"center",justifyContent:"space-between"}}><h2>Let’s plan the next step.</h2><a href="#contact">Talk to us ↗</a></div>',
};
export function pattern(b: Block, label: string, choices: string[]): Block {
  const content = patterns[label];
  if (!content) throw Error("Unknown pattern");
  const numeric = content.includes("setN("),
    string = content.includes("setText(");
  return {
    ...b,
    label,
    code: `"use client"
${numeric || string ? 'import {useState} from "react"' : ""}
export default function Feature(){
${numeric ? "const [n,setN]=useState(0)" : ""}
${string ? 'const [text,setText]=useState("")' : ""}
${content.includes("choices") ? "const choices=" + JSON.stringify(choices) : ""}
return <section className="wc-pattern" style={{padding:"clamp(24px,6vw,80px)",maxWidth:1152,margin:"auto"}}>
<style>{".wc-pattern h2{font-size:clamp(26px,4vw,46px);font-weight:650;margin-bottom:24px}.wc-pattern :is(button,input,summary){cursor:pointer;padding:12px 18px;margin:6px;border:1px solid var(--border);border-radius:var(--radius-lg)}.wc-pattern button[aria-pressed=true],.wc-pattern button:hover{background:var(--primary);color:var(--primary-foreground)}.wc-pattern p{margin:18px 0;font-size:1.2rem}"}</style>
${content}
</section>
}`,
  };
}
export const industryFeatures: Record<string, string> = {
  "Dental clinic": "Appointment request",
  Restaurant: "Menu filter",
  Hotel: "Rate calculator",
  "Real estate": "Search directory",
  Gym: "Card carousel",
  Salon: "Appointment request",
  Coaching: "Search directory",
  Photography: "Card carousel",
  Construction: "Process timeline",
  "Law firm": "Expandable details",
  Travel: "Service selector",
  "Local services": "Local time",
  SaaS: "Split callout",
  Store: "Announcement bar",
};
