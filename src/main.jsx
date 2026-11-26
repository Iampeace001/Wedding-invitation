import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';
import Boat from './Boat.jsx';
import { EVENT_TIMESTAMP, countdownParts } from './event.js';

gsap.registerPlugin(ScrollTrigger);
const copy = {
  en: { details:'The celebration', invitation:'Your invitation', open:'Open the invitation', welcome:'A little envelope. A lifetime of love.', getting:'WE’RE GETTING MARRIED', request:'Together with our families, we request the pleasure of your company to celebrate our wedding.', month:'DECEMBER', weekday:'SUNDAY', at:'AT SIX O’CLOCK IN THE EVENING', scroll:'Discover our day', countdown:'Every moment, closer to you', until:'UNTIL WE SAY “I DO”', married:'Our forever has begun', past:'27 DECEMBER 2026 · A DAY TO REMEMBER', days:'Days', hours:'Hours', minutes:'Minutes', seconds:'Seconds', celebration:'The celebration', cruise:'ON THE BOSPHORUS', cruiseTitle:'Love sets sail', cruiseText:'An Istanbul evening, a beautiful waterfront, and the people we love. Join us as we begin our next chapter together.', quay:'The Peninsula Private Quay', quayText:'Our celebration begins by the water, at The Peninsula in Istanbul.', venue:'A night to remember', venueLabel:'THE WEDDING CELEBRATION', venueText:'We look forward to celebrating our wedding with you at The Peninsula Hotel Istanbul.', time:'6:00 PM · SUNDAY, 27 DECEMBER 2026', directions:'View location', calendar:'Save the date', saved:'Calendar downloaded', replay:'Replay the invitation', footer:'WITH LOVE, ALWAYS', soundOn:'Turn ambient sound on', soundOff:'Turn ambient sound off', skip:'Skip opening', note:'An invitation inspired by the reference · Sample couple and event details' },
  de: { details:'Die Feier', invitation:'Ihre Einladung', open:'Einladung öffnen', welcome:'Ein kleiner Umschlag. Eine Liebe fürs Leben.', getting:'WIR HEIRATEN', request:'Gemeinsam mit unseren Familien laden wir Sie herzlich ein, unsere Hochzeit mit uns zu feiern.', month:'DEZEMBER', weekday:'SONNTAG', at:'UM SECHS UHR AM ABEND', scroll:'Unseren Tag entdecken', countdown:'Mit jedem Moment näher', until:'BIS ZU UNSEREM JA-WORT', married:'Unsere gemeinsame Zukunft hat begonnen', past:'27. DEZEMBER 2026 · EIN UNVERGESSLICHER TAG', days:'Tage', hours:'Stunden', minutes:'Minuten', seconds:'Sekunden', celebration:'Die Feier', cruise:'AUF DEM BOSPORUS', cruiseTitle:'Unsere Liebe setzt die Segel', cruiseText:'Ein Abend in Istanbul, ein wunderschönes Ufer und unsere liebsten Menschen. Feiern Sie mit uns den Beginn unseres nächsten Kapitels.', quay:'The Peninsula Private Quay', quayText:'Unsere Feier beginnt am Wasser, am The Peninsula in Istanbul.', venue:'Ein unvergesslicher Abend', venueLabel:'DIE HOCHZEITSFEIER', venueText:'Wir freuen uns darauf, unsere Hochzeit mit Ihnen im The Peninsula Hotel Istanbul zu feiern.', time:'18:00 UHR · SONNTAG, 27. DEZEMBER 2026', directions:'Ort ansehen', calendar:'Termin speichern', saved:'Kalender heruntergeladen', replay:'Einladung erneut ansehen', footer:'IN LIEBE, FÜR IMMER', soundOn:'Hintergrundklang einschalten', soundOff:'Hintergrundklang ausschalten', skip:'Intro überspringen', note:'Nach der Videovorlage gestaltet · Beispielnamen und Veranstaltungsdaten' }
};

function Ornament({className=''}) { return <svg className={className} viewBox="0 0 240 40" fill="none" aria-hidden="true"><path d="M4 21h70c24 0 30-16 46-16s22 16 46 16h70M68 21c30 0 34 14 52 14s22-14 52-14M99 21l21-12 21 12-21 10z" stroke="currentColor" strokeWidth=".7"/><circle cx="120" cy="21" r="3" fill="currentColor"/></svg> }
function Monogram({className=''}) { return <span className={`monogram ${className}`} aria-label="Diana and Richard"><span>D</span><span>R</span></span> }
function Gate({side}) { return <div className={`gate gate-${side}`} aria-hidden="true"><img src="/art/floral-gates.webp" alt="" draggable="false" /></div> }
function FloralFrame({className=''}) { return <img className={`floral-frame ${className}`} src="/art/floral-arbour.webp" alt="" aria-hidden="true" draggable="false"/> }
function Building() {return <svg viewBox="0 0 500 220" className="building" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.2"><path d="M35 192h430M55 185V66h390v119M45 66h410L425 49H75zM220 49V26h60v23M228 26l22-17 22 17M250 9V0M53 91h394M53 151h394M50 175h400M205 185v-48q45-36 90 0v48M223 185v-45q27-20 54 0v45"/>{Array.from({length:12},(_,i)=>65+i*32).map(x=><g key={x}><path d={`M${x} 99v40h17V99zM${x} 70v14h17V70z`}/>{(x<190||x>300)&&<path d={`M${x} 159v23h17v-23z`}/>}</g>)}</g></svg>}
function App(){
  const [lang,setLang]=useState('en'); const t=copy[lang];
  const [opened,setOpened]=useState(false); const [opening,setOpening]=useState(false); const [saved,setSaved]=useState(false);
  const [now,setNow]=useState(Date.now());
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
  function calendar(){const data='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Diana and Richard//Wedding//EN\r\nBEGIN:VEVENT\r\nUID:diana-richard-20261227@wedding.example\r\nDTSTAMP:20260101T000000Z\r\nDTSTART:20261227T170000Z\r\nSUMMARY:Diana and Richard Wedding\r\nLOCATION:The Peninsula Hotel Istanbul\r\nDESCRIPTION:Wedding celebration at six in the evening (Nigeria time - WAT, UTC+01:00).\r\nEND:VEVENT\r\nEND:VCALENDAR';const url=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='diana-richard-wedding.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setSaved(true);setTimeout(()=>setSaved(false),3000)}
  function replay(){window.scrollTo({top:0,behavior:'instant'});setOpened(false);setOpening(false);setTimeout(()=>openButton.current?.focus(),30)}
  return <div ref={root}>
    <header className="site-header"><a href="#home" className="wordmark" aria-label="Diana and Richard, home">D <span>&</span> R</a><nav aria-label="Main navigation"><a href="#invitation">{t.invitation}</a><a href="#celebration">{t.details}</a></nav><div className="languages" aria-label="Language">{['en','de'].map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div></header>
    <main id="home" inert={!opened?true:undefined}>
      <section className="hero" id="invitation"><div className="hero-art"/><div className="hero-wash"/><FloralFrame className="hero-florals"/><div className="hero-content"><p className="eyebrow">{t.getting}</p><Monogram/><h1 id="invitation-title" tabIndex="-1">Diana <span>&</span> Richard</h1><p className="invitation-copy">{t.request}</p><div className="date-lockup"><span>{t.month}</span><strong>27</strong><span>2026</span></div><p className="weekday">{t.weekday}</p><Ornament className="ornament"/><p className="venue-intro">The Peninsula Hotel</p><p className="city">ISTANBUL</p><p className="time-label">{t.at}</p><button className="text-button calendar" onClick={calendar}>{saved?t.saved:t.calendar}<span className="small-cross">✧</span></button></div><a href="#countdown" className="scroll-link">{t.scroll}<span className="scroll-line"/></a><span className="side-note left">DIANA & RICHARD</span><span className="side-note right">ISTANBUL · 27.12.2026</span></section>
      <section className="countdown section-pad" id="countdown" aria-labelledby="countdown-heading">
        <div className="reveal">
          <p className="eyebrow">{distance>0?t.until:t.past}</p>
          <h2 id="countdown-heading">{distance>0?t.countdown:t.married}</h2>
          <Ornament className="ornament"/>
          <div className="wedding-clock" role="timer" aria-live="off" aria-label={t.until}>
            {values.map((value,i)=><div className="clock-unit" key={i}>
              <div className="clock-face"><span className="clock-flourish" aria-hidden="true">✧</span><strong key={value}>{String(value).padStart(2,'0')}</strong></div>
              <span className="clock-label">{[t.days,t.hours,t.minutes,t.seconds][i]}</span>
            </div>)}
          </div>
          <p className="clock-date"><span>27</span><span className="clock-date-mark" aria-hidden="true">✧</span><span>{t.month} 2026</span></p>
          <p className="clock-timezone">{lang==='de'?'18:00 UHR · NIGERIA':'6:00 PM · NIGERIA'} <span>(WAT · UTC+01:00)</span></p>
        </div>
      </section>
      <section className="celebration section-pad" id="celebration"><div className="section-heading reveal"><p className="eyebrow">{t.celebration}</p><h2>{t.cruiseTitle}</h2><p>{t.cruiseText}</p></div><div className="event-grid"><article className="event-card reveal"><div className="illustration boat-scene"><Boat/><div className="water-lines"/></div><p className="eyebrow">{t.cruise}</p><h3>{t.quay}</h3><p>{t.quayText}</p><a className="text-button" href="https://www.google.com/maps/search/?api=1&query=The+Peninsula+Istanbul" target="_blank" rel="noopener noreferrer">{t.directions}<span>✧</span></a></article><article className="event-card reveal"><div className="illustration building-scene"><Building/></div><p className="eyebrow">{t.venueLabel}</p><h3>{t.venue}</h3><p>{t.venueText}</p><p className="event-time">{t.time}</p></article></div></section>
      <section className="closing section-pad"><div className="reveal"><Monogram/><p className="eyebrow">{t.footer}</p><h2>Diana & Richard</h2><p>27 December 2026 · Istanbul</p><button className="text-button" onClick={replay}>{t.replay}<span>✧</span></button></div></section>
    </main>
    <footer><span>D & R · 2026</span><span>{t.note}</span></footer>
    <button className="replay-button" aria-label={t.replay} title={t.replay} onClick={replay}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2.5 8M3 4v6h6"/></svg></button>
    {!opened&&<div className="intro" ref={intro} role="dialog" aria-modal="true" aria-label={t.invitation}><div className="intro-garden"/><FloralFrame className="intro-arbour"/><div className="gate-stage"><Gate side="left"/><Gate side="right"/><div className="gate-caption" aria-hidden="true"><p className="eyebrow">{t.getting}</p><span>Diana</span><span className="caption-and">&</span><span>Richard</span></div><div className="ribbon" aria-hidden="true"><img src="/art/ivory-satin-bow.webp" alt="" draggable="false"/></div></div><div className="intro-paper"/><div className="envelope-flap"/><div className="envelope-pocket"/><div className="envelope-copy"><p className="eyebrow">A WEDDING INVITATION</p><Monogram/><h2>Diana & Richard</h2><p className="envelope-request">Requests the pleasure<br/>of your company</p><button ref={openButton} className="seal" onClick={open} disabled={opening} aria-label={t.open}>D<span>&</span>R</button><p className="open-caption">{t.open}</p><span className="envelope-date">27 DECEMBER 2026 · ISTANBUL</span><p className="envelope-note">{t.welcome}</p></div><div className="intro-language languages">{['en','de'].map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div><button className="skip" onClick={finish}>{t.skip}</button></div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
