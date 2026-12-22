import React from 'react';
import { invitation, fullCoupleName, venueMapUrl } from './invitation.js';

function DetailIcon({kind}) {
  const paths={
    calendar:<><rect x="4" y="6" width="24" height="23" rx="2"/><path d="M10 3v7M22 3v7M4 13h24M10 18h1m5 0h1m5 0h1M10 23h1m5 0h1m5 0h1"/></>,
    clock:<><circle cx="16" cy="17" r="12"/><path d="M16 9v8l5 3M12 2h8"/></>,
    phone:<path d="M8 4 4 8c-1 10 10 21 20 20l4-4-7-5-3 3c-4-2-6-4-8-8l3-3z"/>,
    pin:<><path d="M16 30S5 20 5 12a11 11 0 0 1 22 0c0 8-11 18-11 18Z"/><circle cx="16" cy="12" r="4"/></>,
  };
  return <svg viewBox="0 0 32 34" className="cover-icon" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}

function Flourish(){return <svg className="cover-flourish" viewBox="0 0 260 34" fill="none" aria-hidden="true"><path d="M3 18h66q29 0 37-10t24 10q9-20 24-10t37 10h66M48 18q30-18 52 0M160 18q25-18 52 0M113 18l17-9 17 9-17 9z" stroke="currentColor" strokeWidth="1"/><path d="m126 18 4-3 4 3-4 3z" fill="currentColor"/></svg>}

export default function InvitationCover({t,lang,onCalendar,saved,artReady=true}) {
  return <section className="hero invitation-cover" id="invitation" aria-labelledby="invitation-title">
    <div className="cover-card">
      <div className="cover-paper-grain" aria-hidden="true"/>
      <svg className="cover-gold-arch" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M22 980V260C22 70 200 22 395 22H978V980Z"/><path d="M30 972V260C30 78 202 30 395 30H970V972Z"/></svg>
      <div className="cover-main">
        <p className="bismillah" lang="ar" dir="rtl">{invitation.bismillah}</p>
        <p className="cover-prelude">{lang==='yo'?'Pẹ̀lú ìfẹ́ àti ìdúpẹ́':'With love and gratitude'}</p>
        <h1 id="invitation-title" tabIndex="-1" aria-label={fullCoupleName}>
          <span className="couple-name"><span>{invitation.bride.firstName}</span><small>{invitation.bride.lastName}</small></span>
          <span className="cover-ampersand"><i/><span>&</span><i/></span>
          <span className="couple-name"><span>{invitation.groom.firstName}</span><small>{invitation.groom.lastName}</small></span>
        </h1>
        <Flourish/>
        <p className="cover-request">{t.request}</p><p className="cover-ceremony">{t.getting}</p>
        <button className="text-button cover-calendar" onClick={onCalendar}>{saved?t.saved:t.calendar}<span aria-hidden="true">✧</span></button>
      </div>
      <aside className="cover-sidebar" aria-label={lang==='yo'?'Àlàyé ìṣẹ̀lẹ̀':'Event details'}>
        <svg className="cover-sidebar-shape" viewBox="0 0 340 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M340 0C125 25 96 150 82 360L8 1000H340Z"/></svg>
        <div className="cover-facts">
          <div className="cover-fact"><DetailIcon kind="calendar"/><p className="cover-weekday">{t.weekday}</p><p>{lang==='yo'?'9 Oṣù Kìíní 2027':'9 January 2027'}</p></div>
          <div className="cover-fact"><DetailIcon kind="clock"/><p>{lang==='yo'?'11:00 Àárọ̀':'11:00 AM'}</p><span className="cover-fact-note">WAT · Nigeria</span></div>
          <div className="cover-fact cover-rsvp"><DetailIcon kind="phone"/><p className="cover-fact-label">RSVP</p><a href="#rsvp">{t.rsvpContacts}<span className="cover-fact-note" aria-hidden="true">↓</span></a></div>
          <div className="cover-fact cover-venue"><DetailIcon kind="pin"/><p className="cover-fact-label">{lang==='yo'?'Ibì':'Venue'}</p><a href={venueMapUrl(invitation.ceremony)} target="_blank" rel="noopener noreferrer">{invitation.ceremony.name}<span className="cover-fact-note">{invitation.ceremony.address}</span></a></div>
          <div className="cover-fact cover-walimah"><p className="cover-fact-label">{t.reception}</p><p>{lang==='yo'?'Lẹ́sẹ̀kẹsẹ̀ lẹ́yìn èyí':'Immediately afterward'}</p><p>{invitation.reception.name}<br/>{invitation.reception.address}</p></div>
        </div>
      </aside>
      <picture className="cover-bouquet cover-bouquet-top" aria-hidden="true">
        {artReady&&<img src="/art/ivory-rose-corner.webp" alt="" draggable="false" decoding="async"/>}
      </picture>
      <picture className="cover-bouquet cover-bouquet-bottom" aria-hidden="true">
        {artReady&&<img src="/art/ivory-rose-corner.webp" alt="" draggable="false" decoding="async"/>}
      </picture>
    </div>
    <a href="#countdown" className="cover-continue">{t.scroll}<span aria-hidden="true">✧</span></a>
  </section>;
}
