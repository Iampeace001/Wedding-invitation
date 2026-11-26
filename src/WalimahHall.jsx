import React, { useEffect, useId, useRef, useState } from 'react';
import './walimah-hall.css';

const guests = [
  { x:-160, y:46, end:-9, delay:-2, duration:12, dress:false },
  { x:155, y:47, end:8, delay:-7, duration:13, dress:true },
  { x:-106, y:54, end:-3, delay:-8.5, duration:11.5, dress:true },
  { x:112, y:55, end:4, delay:-1, duration:12.5, dress:false },
  { x:-47, y:61, end:-1, delay:-5, duration:11, dress:false },
];

function Guest({guest,index}) {
  return <g transform="translate(240 194)"><g className={`hall-guest ${guest.dress?'guest-dress':''}`}
    style={{'--start-x':`${guest.x}px`,'--start-y':`${guest.y}px`,'--end-x':`${guest.end}px`,'--arrival-duration':`${guest.duration}s`,'--arrival-delay':`${guest.delay}s`,'--step-delay':`${index*-.17}s`}}>
    <ellipse className="guest-shadow" cx="0" cy="1" rx="9" ry="2"/>
    <g className="guest-figure">
      <g className="guest-leg guest-leg-left"><path d="M-3-11v12l-3 1"/></g>
      <g className="guest-leg guest-leg-right"><path d="M3-11v12l3 1"/></g>
      <g className="guest-arm guest-arm-left"><path d="M-6-27-11-14"/></g>
      <g className="guest-arm guest-arm-right"><path d="m6-27 11 13"/></g>
      <path className="guest-clothing" d={guest.dress?'M-5-31Q0-34 5-31L10-8H-10Z':'M-6-30Q0-33 6-30L7-10H-7Z'}/>
      {guest.dress?<path className="guest-clothing" d="M-7-35a7 7 0 0 1 14 0l2 7H-9z"/>:<><circle className="guest-clothing" cx="0" cy="-37" r="5"/><path d="M-4-41h8"/></>}
      <path d="M0-26v11" opacity=".35"/>
    </g>
  </g></g>;
}

export default function WalimahHall({label='A celebration hall with guests gently walking toward the entrance'}) {
  const ref=useRef(null); const [visible,setVisible]=useState(false); const glowId=useId();
  useEffect(()=>{
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'40px'});
    if(ref.current)observer.observe(ref.current); return()=>observer.disconnect();
  },[]);
  return <svg ref={ref} viewBox="0 0 480 265" className={`walimah-hall ${visible?'is-visible':''}`} role="img" aria-label={label} fill="none">
    <defs><linearGradient id={glowId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e9d38b" stopOpacity=".48"/><stop offset="1" stopColor="#fbf5e7" stopOpacity=".12"/></linearGradient></defs>
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path className="hall-approach" d="M213 209 158 260M267 209l55 51M182 226h116M170 240h140"/>
      <path d="M38 206h404M53 198V82h374v116M44 82h392L398 52H82Z"/>
      <path d="M65 91h350M65 190h350M46 198h388M47 205h386M167 198V76h146v122M156 76h168L240 28Z"/>
      <path d="m184 70 56-32 56 32M174 84h132M182 91h116M182 186h116M176 195h128"/>
      <path className="hall-entry" d="M204 195v-55a36 36 0 0 1 72 0v55z" fill={`url(#${glowId})`}/>
      <path d="M197 195v-55a43 43 0 0 1 86 0v55M204 195V140l15 12v43M276 195V140l-15 12v43"/>
      <path d="M221 192v-45M259 192v-45" opacity=".35"/>
      {[76,123,335,382].map(x=><g key={x}><path d={`M${x} 180v-63q10-17 20 0v63zM${x+10} 108v70M${x+1} 143h18`}/></g>)}
      {[64,151,320,407].map(x=><g key={x}><path d={`M${x} 95h9v92h-9zM${x-2} 92h13M${x-2} 190h13`}/></g>)}
      <path d="M82 46q158 33 316 0" opacity=".55"/>
      <g className="hall-festoon" fill="#dbc07a" strokeWidth=".7">{[105,150,195,240,285,330,375].map((x,i)=><circle key={x} cx={x} cy={i===3?62:i===2||i===4?60:i===1||i===5?56:50} r="2.2"/>)}</g>
      <g opacity=".65"><path d="M44 196v-21m-9 8q9-18 18 0M436 196v-21m-9 8q9-18 18 0M31 197h26M423 197h26"/></g>
    </g>
    <g className="hall-guests" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4">{guests.map((guest,index)=><Guest key={index} guest={guest} index={index}/>)}</g>
  </svg>;
}
