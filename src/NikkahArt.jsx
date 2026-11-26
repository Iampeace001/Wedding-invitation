import React from 'react';

export function Mosque() {
  return <svg viewBox="0 0 480 230" className="mosque" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M28 211h424M62 210V95h25v115M58 95h33l-16-23zM69 72V47h12v25M75 47V31M66 27a10 10 0 1 0 14-14 12 12 0 0 1-14 14M393 210V95h25v115M389 95h33l-16-23zM400 72V47h12v25M406 47V31M397 27a10 10 0 1 0 14-14 12 12 0 0 1-14 14"/>
      <path d="M103 210V128h274v82M95 128h290M143 128q0-52 97-90 97 38 97 90M135 128h210M240 38V23M232 17a9 9 0 1 0 12-12 10 10 0 0 1-12 12M103 151h274M199 210v-34q41-46 82 0v34M215 210v-30q25-30 50 0v30"/>
      {[120,155,300,335].map(x=><path key={x} d={`M${x} 194v-25q9-16 18 0v25z`}/>)}
      <path d="M115 141h250M48 217h382M181 210v-55M299 210v-55M63 120h23M394 120h23"/>
    </g>
  </svg>;
}

function Lantern({className}) {
  return <svg viewBox="0 0 80 260" className={className} fill="none" aria-hidden="true">
    <defs><linearGradient id={`lantern-${className}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f3d98c"/><stop offset=".45" stopColor="#ad852e"/><stop offset="1" stopColor="#dbc076"/></linearGradient></defs>
    <g stroke="#a6802d" strokeWidth="1.3">
      <path d="M40 0v99M37 8h6m-6 9h6m-6 9h6m-6 9h6m-6 9h6m-6 9h6m-6 9h6m-6 9h6m-6 9h6"/>
      <circle cx="40" cy="105" r="7"/>
      <path d="M40 112v8M16 147q1-19 24-27 23 8 24 27zM13 147h54v7H13zM18 154v57h44v-57M12 211h56v8H12zM18 219q22 24 44 0M40 237v9" fill={`url(#lantern-${className})`}/>
      <path d="M25 207v-38q5-13 10 0v38M45 207v-38q5-13 10 0v38" fill="#fff5c9"/>
    </g>
  </svg>;
}
export function Lanterns() { return <div className="lanterns" aria-hidden="true"><Lantern className="lantern-one"/><Lantern className="lantern-two"/></div>; }
