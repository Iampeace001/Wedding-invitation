import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';
import WalimahHall from './WalimahHall.jsx';
import { EVENT_TIMESTAMP, countdownParts } from './event.js';
import { invitation, coupleName, fullCoupleName, venueMapUrl, calendarContent } from './invitation.js';
import { copy } from './copy.js';
import { Mosque } from './NikkahArt.jsx';
import InvitationCover from './InvitationCover.jsx';
import GuestCards from './GuestCards.jsx';
import AttendanceForm from './AttendanceForm.jsx';
import MemoriesGallery from './MemoriesGallery.jsx';
import GuestMessages from './GuestMessages.jsx';
import PrayerWall from './PrayerWall.jsx';
import './nikkah.css';
import './cover.css';

gsap.registerPlugin(ScrollTrigger);
function Ornament({className=''}) { return <svg className={className} viewBox="0 0 240 40" fill="none" aria-hidden="true"><path d="M4 21h70c24 0 30-16 46-16s22 16 46 16h70M68 21c30 0 34 14 52 14s22-14 52-14M99 21l21-12 21 12-21 10z" stroke="currentColor" strokeWidth=".7"/><circle cx="120" cy="21" r="3" fill="currentColor"/></svg> }
function Monogram({className=''}) { return <span className={`monogram ${className}`} aria-label={fullCoupleName}><span>S</span><span>A</span></span> }
function Gate({side}) { return <div className={`gate gate-${side}`} aria-hidden="true"><img src="/art/floral-gates.webp" alt="" draggable="false" /></div> }
function FloralFrame({className=''}) { return <img className={`floral-frame ${className}`} src="/art/floral-arbour.webp" alt="" aria-hidden="true" draggable="false"/> }
function App(){
  const [lang,setLang]=useState('en'); const t=copy[lang];
  const [opened,setOpened]=useState(false); const [opening,setOpening]=useState(false); const [saved,setSaved]=useState(false);
  const [now,setNow]=useState(Date.now());
  const [attendanceOpen,setAttendanceOpen]=useState(false);
  const root=useRef(null), intro=useRef(null), timeline=useRef(null), openButton=useRef(null);
  const distance=Math.max(0,EVENT_TIMESTAMP-now);
  const values=countdownParts(now);
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
  useEffect(()=>{document.documentElement.lang=lang},[lang]);
  useEffect(()=>{document.body.style.overflow=opened?'':'hidden';return()=>{document.body.style.overflow=''}},[opened]);
  useEffect(()=>{if(!opened)return;const ctx=gsap.context(()=>{gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:32,opacity:0,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}))},root);return()=>ctx.revert()},[opened]);
  useEffect(()=>()=>{timeline.current?.kill()},[]);
  function finish(){timeline.current?.kill();setOpened(true);setOpening(false);window.scrollTo(0,0);setTimeout(()=>document.querySelector('#invitation-title')?.focus({preventScroll:true}),50)}
  function open(){if(opening)return;setOpening(true);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){finish();return;}
    timeline.current=gsap.timeline({onComplete:finish})
      .to('.envelope-copy',{opacity:0,y:18,duration:.5})
      .to('.envelope-flap',{rotateX:180,duration:1.2,ease:'power2.inOut'},0)
      .to('.envelope-pocket',{yPercent:115,duration:1.7,ease:'power3.inOut'},.6)
      .to('.intro-paper',{opacity:0,duration:1.1},1.1)
      .fromTo('.gate-caption',{opacity:0,y:18},{opacity:1,y:0,duration:1},2)
      .to('.ribbon',{scale:1.08,y:22,opacity:0,duration:1.2,ease:'power2.inOut'},3.6)
      .to('.gate-caption',{opacity:0,y:-12,duration:.7},4)
      .to('.gate-left',{rotateY:-105,xPercent:-12,duration:2.8,ease:'power2.inOut'},4.5)
      .to('.gate-right',{rotateY:105,xPercent:12,duration:2.8,ease:'power2.inOut'},4.5)
      .to('.intro-garden',{scale:1.06,duration:3,ease:'power1.inOut'},4.4)
      .to('.intro-arbour',{scale:1.035,duration:3,ease:'power1.inOut'},4.4)
      .to(intro.current,{opacity:0,duration:1},6.8);
  }
  function calendar(){
    const url=URL.createObjectURL(new Blob([calendarContent()],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='shukrat-ahmad-nikkah.ics';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);setSaved(true);setTimeout(()=>setSaved(false),3000);
  }
  function replay(){window.scrollTo({top:0,behavior:'instant'});setOpened(false);setOpening(false);setTimeout(()=>openButton.current?.focus(),30)}
  return <div ref={root} className="nikkah-site">
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label={`${coupleName}, home`}>S <span>&</span> A</a>
      <nav aria-label="Main navigation"><a href="#invitation">{t.invitation}</a><a href="#celebration">{t.details}</a><a href="#rsvp">{t.rsvp}</a></nav>
      <div className="languages" aria-label="Language">{['en','yo'].map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div>
    </header>
    <main id="home" inert={!opened?true:undefined}>
      <InvitationCover t={t} lang={lang} onCalendar={calendar} saved={saved}/>
      <section className="countdown section-pad" id="countdown" aria-labelledby="countdown-heading">
        <div className="reveal">
          <p className="eyebrow">{distance>0?t.until:t.past}</p><h2 id="countdown-heading">{distance>0?t.countdown:t.married}</h2><Ornament className="ornament"/>
          <div className="wedding-clock" role="timer" aria-live="off" aria-label={t.until}>
            {values.map((value,i)=><div className="clock-unit" key={i}>
              <div className="clock-face"><span className="clock-flourish" aria-hidden="true">✧</span><strong key={value}>{String(value).padStart(2,'0')}</strong></div>
              <span className="clock-label">{[t.days,t.hours,t.minutes,t.seconds][i]}</span>
            </div>)}
          </div>
          <p className="clock-date"><span>09</span><span className="clock-date-mark" aria-hidden="true">✧</span><span>{t.month} 2027</span></p>
          <p className="clock-timezone">{t.timezone} <span>(WAT · UTC+01:00)</span></p>
        </div>
      </section>
      <section className="celebration section-pad" id="celebration">
        <div className="section-heading reveal"><p className="eyebrow">{t.celebration}</p><h2>{t.celebrationTitle}</h2><p>{t.celebrationText}</p></div>
        <div className="event-grid">
          <article className="event-card reveal">
            <div className="illustration mosque-scene"><Mosque/></div><p className="eyebrow">{t.nikkah}</p>
            <h3>{invitation.ceremony.name}</h3><p className="venue-address">{invitation.ceremony.address}</p><p>{t.ceremonyText}</p>
            <p className="event-time">{t.ceremonyTime}</p>
            <a className="text-button" href={venueMapUrl(invitation.ceremony)} target="_blank" rel="noopener noreferrer">{t.directions}<span>✧</span></a>
          </article>
          <article className="event-card reveal">
            <div className="illustration hall-scene"><WalimahHall label={lang==='yo'?'Gbọngàn ìtẹ́wọ́gbà kan pẹ̀lú àwọn àlejò tí wọ́n ń rìn lọ sí ẹnu-ọ̀nà ní ìdákẹ́jẹ':'A reception hall with guests gently walking toward the entrance'}/></div><p className="eyebrow">{t.reception}</p>
            <h3>{invitation.reception.name}</h3><p className="venue-address">{invitation.reception.address}</p><p>{t.receptionText}</p>
            <p className="event-time">{t.receptionTime}</p>
            <a className="text-button" href={venueMapUrl(invitation.reception)} target="_blank" rel="noopener noreferrer">{t.directions}<span>✧</span></a>
          </article>
        </div>
      </section>
      <section className="blessing"><div className="quran-quote reveal">
        <p className="arabic" lang="ar" dir="rtl">{invitation.verse}</p><blockquote>“{t.verseTranslation}”</blockquote><cite>{invitation.verseReference}</cite>
      </div></section>
      <section className="rsvp-section section-pad" id="rsvp"><div className="reveal">
        <p className="eyebrow">{t.rsvp}</p><h2>{t.rsvpTitle}</h2><p>{t.rsvpText}</p>
        <div className="rsvp-contacts">{invitation.contacts.map(contact=><a key={contact.name} className="rsvp-contact" href={`tel:${contact.telephone}`} aria-label={`${contact.name}: ${contact.display}`}><span>{contact.name}</span><strong>{contact.display}</strong></a>)}</div>
      </div></section>
      <section className="closing section-pad"><div className="reveal">
        <Monogram/><p className="eyebrow">{t.footer}</p><h2>{coupleName}</h2><p>{t.date} · Ede</p>
        <p className="closing-invitation">{t.closing}</p><Ornament className="ornament"/><p className="thanks">{t.thanks}</p>
        <button className="text-button" onClick={()=>setAttendanceOpen(true)} aria-haspopup="dialog">{t.acknowledge}<span aria-hidden="true">✧</span></button>
      </div></section>
      <GuestCards lang={lang}/>
      <MemoriesGallery lang={lang}/>
      <PrayerWall lang={lang}/>
      <GuestMessages lang={lang}/>
    </main>
    <footer><span>S & A · NIKKAH 2027</span><span>{fullCoupleName}</span></footer>
    {attendanceOpen&&<AttendanceForm lang={lang} onClose={()=>setAttendanceOpen(false)}/>}
    <button className="replay-button" aria-label={t.replay} title={t.replay} onClick={replay}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2.5 8M3 4v6h6"/></svg></button>
    {!opened&&<div className="intro" ref={intro} role="dialog" aria-modal="true" aria-label={t.invitation}>
      <div className="intro-garden"/><FloralFrame className="intro-arbour"/>
      <div className="gate-stage"><Gate side="left"/><Gate side="right"/>
        <div className="gate-caption" aria-hidden="true"><p className="eyebrow">{t.getting}</p><span>{invitation.bride.firstName}</span><span className="caption-and">&</span><span>{invitation.groom.firstName}</span></div>
        <div className="ribbon" aria-hidden="true"><img src="/art/ivory-satin-bow.webp" alt="" draggable="false"/></div>
      </div>
      <div className="intro-paper"/><div className="envelope-flap"/><div className="envelope-pocket"/>
      <div className="envelope-copy"><p className="eyebrow">{t.envelopeTitle}</p><Monogram/><h2>{coupleName}</h2><p className="envelope-request">{t.envelopeRequest}</p>
        <button ref={openButton} className="seal" onClick={open} disabled={opening} aria-label={t.open}>S<span>&</span>A</button>
        <p className="open-caption">{t.open}</p><span className="envelope-date">09 {t.month} 2027 · EDE</span><p className="envelope-note">{t.welcome}</p>
      </div>
      <div className="intro-language languages">{['en','yo'].map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div>
      <button className="skip" onClick={finish}>{t.skip}</button>
    </div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
