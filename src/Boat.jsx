import React from 'react';

export default function Boat() {
  return <svg viewBox="0 0 420 195" className="boat" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <g className="boat-drift"><g className="boat-hull">
        <path d="M26 120h364l-50 35H75zM73 119l25-40h218l41 40M122 79V55h156v24M145 55V34h77v21M174 34V18"/>
        <path d="M100 106h229M130 68h140M135 88v18m20-18v18m20-18v18m20-18v18m20-18v18m20-18v18m20-18v18m20-18v18m20-18v18M110 132h203"/>
        {[115,145,175,205,235,265,295].map(x=><circle key={x} cx={x} cy="141" r="3"/>)}
      </g></g>
      <g className="boat-wake"><path d="M12 152h35M2 159h58M18 166h30"/></g>
      <g className="sailing-water sailing-water-back"><path d="M-80 159q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>
      <g className="sailing-water sailing-water-front"><path d="M-80 174q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>
      <g className="sailing-water sailing-water-ripples"><path d="M-20 186h28m30 0h48m45 0h24m45 0h43m35 0h26m37 0h42m38 0h25"/></g>
    </g>
  </svg>;
}
