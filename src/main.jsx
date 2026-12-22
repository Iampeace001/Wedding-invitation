import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import './styles.css';
import WalimahHall from './WalimahHall.jsx';
import { EVENT_TIMESTAMP, IS_PRODUCTION, countdownParts, dayFeaturesOn, uploadsOpenOn } from './event.js';
import { invitation, showSampleContent, coupleName, fullCoupleName, venueAddress, venueMapUrl, calendarContent } from './invitation.js';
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

gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
const NIKKAH_CARD_EXPIRY=new Intl.DateTimeFormat('en-GB',{month:'2-digit',year:'2-digit',timeZone:invitation.timeZone}).format(new Date(invitation.start));
const ACCOUNT_NUMBER_DISPLAY=invitation.gift.accountNumber.replace(/^(\d{3})(\d{3})(\d+)$/,'$1 $2 $3');
function Ornament({className=''}) { return <svg className={className} viewBox="0 0 240 40" fill="none" aria-hidden="true"><path d="M4 21h70c24 0 30-16 46-16s22 16 46 16h70M68 21c30 0 34 14 52 14s22-14 52-14M99 21l21-12 21 12-21 10z" stroke="currentColor" strokeWidth=".7"/><circle cx="120" cy="21" r="3" fill="currentColor"/></svg> }
function ClockDigit({char}) {
  const [pair,setPair]=useState({cur:char,prev:null,step:0});
  if(pair.cur!==char)setPair({cur:char,prev:pair.cur,step:pair.step+1});
  return <span className="clock-digit-slot" aria-hidden="true">
    {pair.prev!==null&&<span key={`p-${pair.step}`} className="clock-digit clock-digit-exit">{pair.prev}</span>}
    <span key={`c-${pair.step}`} className={`clock-digit${pair.step>0?' clock-digit-enter':''}`}>{pair.cur}</span>
  </span>;
}
function ClockDigits({value}) {
  const text=String(value).padStart(2,'0');
  return <strong aria-label={text}>{Array.from(text).map((ch,idx)=><ClockDigit key={idx} char={ch}/>)}</strong>;
}
function Monogram({className=''}) { return <span className={`monogram ${className}`} aria-label={fullCoupleName}><span className="monogram-letter monogram-s">S</span><i className="monogram-slash" aria-hidden="true"/><span className="monogram-letter monogram-a">A</span></span> }
// Deterministic layout so the shower looks composed rather than random on every render.
const PETALS=Array.from({length:14},(_,i)=>({left:(i*37+11)%100,size:9+(i*7)%9,delay:(i*.13)%1.1,duration:2.6+(i*.29)%1.4,drift:((i*53)%80)-40,spin:(i%2?1:-1)*(160+(i*41)%200)}));
function PetalShower(){return <div className="petal-shower" aria-hidden="true">{PETALS.map((p,i)=><i key={i} style={{'--left':`${p.left}%`,'--size':`${p.size}px`,'--delay':`${p.delay}s`,'--duration':`${p.duration}s`,'--drift':`${p.drift}px`,'--spin':`${p.spin}deg`}}/>)}</div>}
function nextSectionTarget(){
  const main=document.getElementById('home');if(!main)return null;
  const edge=Math.max(document.querySelector('.site-header')?.offsetHeight||0,parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)+16;
  if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-48)return null;
  return [...main.children].find(el=>el.offsetHeight>0&&el.getBoundingClientRect().top>edge)||null;
}
function NextSection({t,hidden,lifted}){
  const [hasNext,setHasNext]=useState(true); const [lift,setLift]=useState(null);
  useEffect(()=>{
    if(!lifted){setLift(null);return}
    const measure=()=>{const pop=document.querySelector('.acknowledge-popup');if(pop)setLift(pop.offsetHeight+(parseFloat(getComputedStyle(pop).bottom)||0)+10)};
    const frame=requestAnimationFrame(measure);window.addEventListener('resize',measure);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',measure)};
  },[lifted]);
  useEffect(()=>{
    let frame=0;const update=()=>{frame=0;const next=!!nextSectionTarget();setHasNext(prev=>prev===next?prev:next)};
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update();window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
    return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);cancelAnimationFrame(frame)};
  },[]);
  const [going,setGoing]=useState(false); const arrive=useRef(null); const tween=useRef(null);
  useEffect(()=>()=>{tween.current?.kill();document.documentElement.style.scrollBehavior=''},[]);
  function go(){
    const target=nextSectionTarget();if(!target)return;
    const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
    const y=Math.max(0,target.getBoundingClientRect().top+window.scrollY-pad);
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){window.scrollTo({top:y,behavior:'instant'});return}
    setGoing(true);setTimeout(()=>setGoing(false),700);
    tween.current?.kill();
    // html has scroll-behavior:smooth, which fights a frame-by-frame tween.
    document.documentElement.style.scrollBehavior='auto';
    const duration=Math.min(1.5,Math.max(.8,Math.abs(y-window.scrollY)/1400));
    tween.current=gsap.to(window,{scrollTo:{y,autoKill:true},duration,ease:'power3.inOut',onComplete:landed,onInterrupt:()=>{document.documentElement.style.scrollBehavior=''}});
    function landed(){
      document.documentElement.style.scrollBehavior='';
      const line=arrive.current;if(!line)return;
      line.style.top=`${pad}px`;
      gsap.timeline().set(line,{autoAlpha:1,scaleX:0,transformOrigin:'50% 50%'}).to(line,{scaleX:1,duration:.55,ease:'power2.out'}).to(line,{autoAlpha:0,duration:.45,ease:'power1.in'},'+=.1');
    }
  }
  const off=hidden||!hasNext;
  return <>
    <span ref={arrive} className="next-arrive" aria-hidden="true"/>
    <button type="button" className={`next-section${off?' is-hidden':''}${lift?' is-lifted':''}${going?' is-going':''}`} onClick={go} style={lift?{'--lift':`${lift}px`}:undefined} aria-label={t.nextSection} title={t.nextSection} tabIndex={off?-1:undefined} aria-hidden={off?true:undefined}>
      <span className="next-ripple" aria-hidden="true"/>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path className="next-chevron" d="m6 5.5 6 6 6-6"/><path className="next-chevron" d="m6 12.5 6 6 6-6"/></svg>
    </button>
  </>;
}
function Gate({side}) { return <div className={`gate gate-${side}`} aria-hidden="true"><img src="/art/floral-gates.webp" alt="" draggable="false" /></div> }
function FloralFrame({className=''}) { return <img className={`floral-frame ${className}`} src="/art/floral-arbour.webp" alt="" aria-hidden="true" draggable="false" decoding="async"/> }
function App(){
  const [lang,setLang]=useState('en'); const t=copy[lang];
  // Art behind the envelope waits until the opening art has loaded, so the first screen gets all the bandwidth.
  const [artLoaded,setArtLoaded]=useState(()=>document.readyState==='complete');
  const [opened,setOpened]=useState(false); const [opening,setOpening]=useState(false); const [saved,setSaved]=useState(false);
  const [scrolled,setScrolled]=useState(false); const [menuOpen,setMenuOpen]=useState(false);
  const [now,setNow]=useState(Date.now());
  const [attendanceOpen,setAttendanceOpen]=useState(false);
  const [acknowledgePopup,setAcknowledgePopup]=useState(false);
  const [replayTucked,setReplayTucked]=useState(false); const [petals,setPetals]=useState(false); const petalTimer=useRef(null);
  const [copiedVenue,setCopiedVenue]=useState(null); const copiedTimer=useRef(null);
  const [accountCopied,setAccountCopied]=useState(false); const accountTimer=useRef(null);
  const root=useRef(null), intro=useRef(null), timeline=useRef(null), openButton=useRef(null), headerRef=useRef(null), closingSection=useRef(null), acknowledgeButton=useRef(null), autoAcknowledgePrompted=useRef(false);
  const distance=Math.max(0,EVENT_TIMESTAMP-now);
  const values=countdownParts(now);
  const dayOn=dayFeaturesOn(now);
  const navLinks=[
    {href:'#invitation',label:t.invitation},
    {href:'#celebration',label:t.details},
    {href:'#rsvp',label:t.rsvp},
    {href:'#gifts',label:t.giftNav},
    {href:'#memories',label:t.memoriesNav},
    {href:'#prayers',label:t.prayersNav},
    {href:'#guest-messages',label:t.wishesNav},
  ];
  useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
  useEffect(()=>{document.documentElement.lang=lang},[lang]);
  useEffect(()=>{if(artLoaded)return;const done=()=>setArtLoaded(true);window.addEventListener('load',done,{once:true});return()=>window.removeEventListener('load',done)},[artLoaded]);
  useEffect(()=>{document.body.style.overflow=opened?'':'hidden';if(!opened)setMenuOpen(false);return()=>{document.body.style.overflow=''}},[opened]);
  useEffect(()=>{
    const onScroll=()=>{const next=window.scrollY>24;setScrolled(prev=>prev===next?prev:next)};
    onScroll(); window.addEventListener('scroll',onScroll,{passive:true});
    return()=>window.removeEventListener('scroll',onScroll);
  },[]);
  useEffect(()=>{
    if(!opened)return;
    // Tuck the replay button away over the cover card and while the guest scrolls down, so it never sits on text being read.
    let lastY=window.scrollY, idle=null, frame=0;
    const coverIsReading=()=>{const cover=document.querySelector('.invitation-cover');return !!cover&&cover.getBoundingClientRect().bottom>window.innerHeight*.6};
    const update=()=>{frame=0;const y=window.scrollY;const down=y>lastY+.5;lastY=y;
      const tuck=coverIsReading()||down;setReplayTucked(prev=>prev===tuck?prev:tuck);
      clearTimeout(idle);if(down&&!coverIsReading())idle=setTimeout(()=>setReplayTucked(false),700)};
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update(); window.addEventListener('scroll',onScroll,{passive:true});
    return()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame);clearTimeout(idle)};
  },[opened]);
  useEffect(()=>{
    if(!opened||!('IntersectionObserver' in window)||!closingSection.current)return;
    let timer=null;
    // The prompt only lives while the closing section is on screen; dismissing or opening the form retires it.
    const observer=new IntersectionObserver(([entry])=>{
      clearTimeout(timer);
      if(entry.intersectionRatio<.4||autoAcknowledgePrompted.current){setAcknowledgePopup(false);return}
      timer=setTimeout(()=>{
        if(!autoAcknowledgePrompted.current&&window.scrollY>120&&!document.querySelector('dialog[open]'))setAcknowledgePopup(true);
      },250);
    },{threshold:.4});
    observer.observe(closingSection.current);
    return()=>{clearTimeout(timer);observer.disconnect()};
  },[opened]);
  useEffect(()=>{
    if(!menuOpen)return;
    const onKey=e=>{if(e.key==='Escape')setMenuOpen(false)};
    const onPointer=e=>{if(headerRef.current&&!headerRef.current.contains(e.target))setMenuOpen(false)};
    window.addEventListener('keydown',onKey); window.addEventListener('pointerdown',onPointer);
    return()=>{window.removeEventListener('keydown',onKey);window.removeEventListener('pointerdown',onPointer)};
  },[menuOpen]);
  useEffect(()=>{
    if(!opened)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx=gsap.context(()=>{
      if(!reduced){
        gsap.timeline({defaults:{ease:'power2.out'}})
          .from('.cover-card',{opacity:0,y:16,duration:.65})
          .from('.cover-gold-arch',{opacity:0,duration:.7},.1)
          .from('.cover-bouquet-top',{opacity:0,x:14,y:-12,scale:.94,duration:.85},.12)
          .from('.cover-bouquet-bottom',{opacity:0,x:-14,y:12,scale:.94,duration:.85},.18)
          .from('.cover-main > *',{opacity:0,y:16,duration:.65,stagger:.07,clearProps:'transform,opacity'},.16)
          .from('.cover-sidebar .cover-fact',{opacity:0,x:12,duration:.55,stagger:.06,clearProps:'transform,opacity'},.26);
        gsap.to('.cover-bouquet-top img',{yPercent:7,ease:'none',scrollTrigger:{trigger:'.invitation-cover',start:'top top',end:'bottom top',scrub:.6}});
        gsap.to('.cover-bouquet-bottom img',{yPercent:-7,ease:'none',scrollTrigger:{trigger:'.invitation-cover',start:'top top',end:'bottom top',scrub:.6}});
        gsap.timeline({defaults:{ease:'power2.out'},scrollTrigger:{trigger:'.blessing',start:'top 88%',once:true}})
          .fromTo('.quran-quote .arabic',{clipPath:'inset(-30% -5% -30% 100%)',opacity:.2},{clipPath:'inset(-30% -5% -30% 0%)',opacity:1,duration:1.6,ease:'power2.inOut',clearProps:'clipPath,opacity'})
          .from('.blessing-rule',{opacity:0,scaleX:0,duration:.7,clearProps:'transform,opacity'},'-=.45')
          .from('.quran-quote blockquote, .quran-quote cite',{opacity:0,y:14,duration:.7,stagger:.14,clearProps:'transform,opacity'},'-=.4');
        // Section headings rise out of a soft mask instead of a plain fade.
        gsap.utils.toArray('main section h2').forEach(h=>gsap.fromTo(h,{clipPath:'inset(0 -10% 100% -10%)',y:28},{clipPath:'inset(0 -10% -25% -10%)',y:0,duration:1.15,ease:'power3.out',delay:.12,clearProps:'clipPath,transform',scrollTrigger:{trigger:h,start:'top 92%',once:true}}));
        // Line art draws itself: stroked shapes trace on, filled details fade in after. Continuously animated parts are left alone.
        gsap.utils.toArray('svg.ornament, .mosque-scene svg, .hall-scene svg').forEach(svg=>{
          const strokes=[],lengths=[],fills=[];
          svg.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse').forEach(el=>{
            if(el.closest('defs,.hall-guest,.mosque-lantern,.mosque-stars'))return;
            const cs=getComputedStyle(el);
            if(cs.fill==='none'&&cs.stroke!=='none'&&el.getTotalLength){strokes.push(el);lengths.push(el.getTotalLength()+2)}else fills.push(el);
          });
          const glow=svg.querySelectorAll('.mosque-lantern,.mosque-stars'),tl=gsap.timeline({scrollTrigger:{trigger:svg,start:'top 88%',once:true}});
          if(strokes.length)tl.fromTo(strokes,{strokeDasharray:i=>lengths[i],strokeDashoffset:i=>lengths[i]},{strokeDashoffset:0,duration:svg.matches('.ornament')?1.2:1.8,ease:'power1.inOut',stagger:{amount:.5},clearProps:'strokeDasharray,strokeDashoffset'});
          if(fills.length)tl.from(fills,{opacity:0,duration:.6,stagger:{amount:.3},clearProps:'opacity'},strokes.length?'-=.7':0);
          if(glow.length)tl.from(glow,{opacity:0,duration:.8,clearProps:'opacity'},'-=.4');
        });
        gsap.timeline({scrollTrigger:{trigger:'.gift-card',start:'top 88%',once:true}})
          .from('.gift-card',{opacity:0,y:60,rotateX:28,transformPerspective:900,transformOrigin:'50% 100%',duration:1.1,ease:'power3.out',clearProps:'transform,opacity'})
          .from('.gift-card-top, .gift-number, .gift-card-date, .gift-name',{opacity:0,y:10,duration:.5,stagger:.1,ease:'power2.out',clearProps:'transform,opacity'},'-=.55')
          .fromTo('.gift-sheen',{xPercent:-160},{xPercent:420,duration:1.4,ease:'power2.inOut'},'-=.3')
          .from('.gift-copy',{opacity:0,y:12,duration:.5,ease:'power2.out',clearProps:'transform,opacity'},'-=1');
        if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
          gsap.timeline({scrollTrigger:{trigger:'.gift-stage',start:'top 75%',end:'bottom 45%',scrub:.8,invalidateOnRefresh:true}})
            .fromTo('.gift-pos',{autoAlpha:0,x:-18,scale:.9,rotateY:-10},{autoAlpha:1,x:0,scale:1,rotateY:0,ease:'none'},0)
            .fromTo('.gift-card',{x:0,rotateY:0,rotateZ:0,scale:1},{x:()=>{const stage=document.querySelector('.gift-stage'),pos=document.querySelector('.gift-pos'),card=document.querySelector('.gift-card');return pos.offsetLeft+pos.offsetWidth-(stage.clientWidth-card.offsetWidth)-card.offsetWidth*.43},rotateY:6,rotateZ:-1,scale:.94,ease:'none'},.28)
            .to('.gift-card',{x:()=>{const stage=document.querySelector('.gift-stage'),pos=document.querySelector('.gift-pos'),card=document.querySelector('.gift-card');return(pos.offsetLeft+pos.offsetWidth-(stage.clientWidth-card.offsetWidth)-card.offsetWidth*.43)*.88},rotateY:2,rotateZ:0,scale:.96,ease:'none'},.82)
            .fromTo('.gift-pos-screen',{opacity:.35},{opacity:1,ease:'none'},.75)
            .fromTo('.gift-pos-idle',{autoAlpha:1},{autoAlpha:0,duration:.12,ease:'none'},1.25)
            .fromTo('.gift-pos-account',{autoAlpha:0,y:3},{autoAlpha:1,y:0,duration:.12,ease:'none'},1.25);
        }
        gsap.from('.rsvp-contact',{opacity:0,y:30,duration:.8,stagger:.15,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.rsvp-contacts',start:'top 90%',once:true}});
        gsap.from('.guest-card',{opacity:0,y:26,scale:.98,duration:.8,stagger:.1,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.guest-cards-grid',start:'top 90%',once:true}});
        if(document.querySelector('.memory-slot'))gsap.from('.memory-slot',{opacity:0,y:28,scale:.96,duration:.85,stagger:.11,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.memory-collage',start:'top 88%',once:true}});
        if(document.querySelector('.prayer-slot'))gsap.from('.prayer-slot',{opacity:0,y:24,duration:.8,stagger:.08,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:'.prayer-collage',start:'top 90%',once:true}});
        gsap.utils.toArray('.guest-message-slot').forEach((el,i)=>gsap.from(el,{opacity:0,x:i%2?36:-36,y:14,duration:.75,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
      }
      gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:reduced?0:32,opacity:0,duration:1.05,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
    },root);
    return()=>ctx.revert();
  },[opened]);
  useEffect(()=>()=>{timeline.current?.kill();clearTimeout(petalTimer.current)},[]);
  function finish(){timeline.current?.kill();setOpened(true);setOpening(false);window.scrollTo(0,0);setTimeout(()=>document.querySelector('#invitation-title')?.focus({preventScroll:true}),50)}
  function open(){if(opening)return;setOpening(true);const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){finish();return;}
    timeline.current=gsap.timeline({onComplete:finish})
      .to('.envelope-copy',{opacity:0,y:14,duration:.4,ease:'power2.in'})
      .to('.envelope-flap',{rotateX:180,duration:.95,ease:'power2.inOut'},0)
      .to('.envelope-pocket',{yPercent:112,duration:1.25,ease:'power3.inOut'},.35)
      .to('.intro-paper',{opacity:0,duration:.85,ease:'power2.out'},.75)
      .fromTo('.gate-caption',{opacity:0,y:14},{opacity:1,y:0,duration:.75,ease:'power2.out'},1.1)
      .to('.ribbon',{scale:1.07,y:20,opacity:0,duration:.9,ease:'power2.inOut'},2.6)
      .to('.gate-caption',{opacity:0,y:-10,duration:.55,ease:'power2.in'},2.85)
      .call(()=>{setPetals(true);clearTimeout(petalTimer.current);petalTimer.current=setTimeout(()=>setPetals(false),4600)},null,2.9)
      .to('.gate-left',{rotateY:-105,xPercent:-12,duration:2.05,ease:'power2.inOut'},3.0)
      .to('.gate-right',{rotateY:105,xPercent:12,duration:2.05,ease:'power2.inOut'},3.0)
      .to('.intro-garden',{scale:1.05,duration:2.2,ease:'power1.inOut'},2.95)
      .to('.intro-arbour',{scale:1.03,duration:2.2,ease:'power1.inOut'},2.95)
      .to(intro.current,{opacity:0,duration:.85,ease:'power2.inOut'},4.55);
  }
  function calendar(){
    const url=URL.createObjectURL(new Blob([calendarContent()],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='shukrat-ahmad-nikkah.ics';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);setSaved(true);setTimeout(()=>setSaved(false),3000);
  }
  async function copyText(text){
    try{await navigator.clipboard.writeText(text);return true}catch{
      // In-app browsers (e.g. WhatsApp) may block the async clipboard API.
      const field=document.createElement('textarea');field.value=text;field.setAttribute('readonly','');field.style.cssText='position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(field);field.select();let ok=false;try{ok=document.execCommand('copy')}catch{ok=false}field.remove();return ok;
    }
  }
  async function copyAddress(key){
    if(!await copyText(venueAddress(invitation[key])))return;
    clearTimeout(copiedTimer.current);setCopiedVenue(key);copiedTimer.current=setTimeout(()=>setCopiedVenue(null),2500);
  }
  async function copyAccount(){
    if(!await copyText(invitation.gift.accountNumber))return;
    navigator.vibrate?.(12);
    clearTimeout(accountTimer.current);setAccountCopied(true);accountTimer.current=setTimeout(()=>setAccountCopied(false),2500);
  }
  function replay(){clearTimeout(petalTimer.current);setPetals(false);autoAcknowledgePrompted.current=false;setAcknowledgePopup(false);setMenuOpen(false);window.scrollTo({top:0,behavior:'instant'});setOpened(false);setOpening(false);setTimeout(()=>openButton.current?.focus(),30)}
  return <div ref={root} className="nikkah-site">
    <header ref={headerRef} className={`site-header${scrolled?' is-scrolled':''}${menuOpen?' is-menu-open':''}`} inert={!opened?true:undefined}>
      <a href="#home" className="wordmark" aria-label={`${coupleName}, home`} onClick={()=>setMenuOpen(false)}>S <span>&</span> A</a>
      <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(item=><a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="header-actions">
        <div className="languages" aria-label="Language">{['en','yo'].map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div>
        <button type="button" className="mobile-menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-section-nav" aria-label={menuOpen?t.menuClose:t.menuOpen} onClick={()=>setMenuOpen(v=>!v)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            {menuOpen?<path d="M6 6l12 12M6 18L18 6"/>:<path d="M4 8.5h16M7 15.5h13"/>}
          </svg>
        </button>
      </div>
      {menuOpen&&<nav id="mobile-section-nav" className="mobile-nav-drawer" aria-label={t.sectionsLabel}>
        {navLinks.map((item,i)=><a key={item.href} href={item.href} style={{'--i':i}} onClick={()=>setMenuOpen(false)}><span>{item.label}</span><span className="mobile-nav-ornament" aria-hidden="true">✧</span></a>)}
      </nav>}
    </header>
    <main id="home" className={artLoaded||opened?'art-ready':undefined} inert={!opened?true:undefined}>
      <InvitationCover t={t} lang={lang} onCalendar={calendar} saved={saved} artReady={artLoaded||opened}/>
      {dayOn&&<section className="today section-pad" id="today" aria-labelledby="today-title"><div className="today-card reveal">
        {!IS_PRODUCTION&&<p className="today-test"><span aria-hidden="true">✧</span>{t.testMode}</p>}
        <p className="eyebrow">{t.todayEyebrow}</p><h2 id="today-title">{t.todayTitle}</h2><p className="today-text">{t.todayText}</p>
        <div className="today-actions"><a className="today-button" href="#share-photos"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>{t.todayPhotos}</a>
          <a className="today-button is-ghost" href={venueMapUrl(invitation.ceremony)} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>{t.todayDirections}</a></div>
      </div></section>}
      <section className="countdown section-pad" id="countdown" aria-labelledby="countdown-heading">
        <div className="reveal">
          <p className="eyebrow">{distance>0?t.until:t.past}</p><h2 id="countdown-heading">{distance>0?t.countdown:t.married}</h2><Ornament className="ornament"/>
          <div className="wedding-clock" role="timer" aria-live="off" aria-label={t.until}>
            {values.map((value,i)=><div className="clock-unit" key={i}>
              <div className="clock-face"><span className="clock-flourish" aria-hidden="true">✧</span><ClockDigits value={value}/></div>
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
            <div className="event-actions">
              <a className="text-button" href={venueMapUrl(invitation.ceremony)} target="_blank" rel="noopener noreferrer">{t.directions}<span>✧</span></a>
              <button type="button" className="text-button" onClick={()=>copyAddress('ceremony')}>{copiedVenue==='ceremony'?t.addressCopied:t.copyAddress}</button>
              <button type="button" className="text-button" onClick={calendar}>{saved?t.saved:t.addCalendar}</button>
            </div>
          </article>
          <article className="event-card reveal">
            <div className="illustration hall-scene"><WalimahHall label={lang==='yo'?'Gbọngàn ìtẹ́wọ́gbà kan pẹ̀lú àwọn àlejò tí wọ́n ń rìn lọ sí ẹnu-ọ̀nà ní ìdákẹ́jẹ':'A reception hall with guests gently walking toward the entrance'}/></div><p className="eyebrow">{t.reception}</p>
            <h3>{invitation.reception.name}</h3><p className="venue-address">{invitation.reception.address}</p><p>{t.receptionText}</p>
            <p className="event-time">{t.receptionTime}</p>
            <div className="event-actions">
              <a className="text-button" href={venueMapUrl(invitation.reception)} target="_blank" rel="noopener noreferrer">{t.directions}<span>✧</span></a>
              <button type="button" className="text-button" onClick={()=>copyAddress('reception')}>{copiedVenue==='reception'?t.addressCopied:t.copyAddress}</button>
            </div>
            <p className="visually-hidden" aria-live="polite">{copiedVenue?t.addressCopied:''}</p>
          </article>
        </div>
      </section>
      <section className="blessing"><div className="quran-quote">
        <p className="arabic" lang="ar" dir="rtl">{invitation.verse}</p><span className="blessing-rule" aria-hidden="true"/><blockquote>“{t.verseTranslation}”</blockquote><cite>{invitation.verseReference}</cite>
      </div></section>
      <section className="rsvp-section section-pad" id="rsvp"><div className="reveal">
        <p className="eyebrow">{t.rsvp}</p><h2>{t.rsvpTitle}</h2><p>{t.rsvpText}</p>
        <div className="rsvp-contacts">{invitation.contacts.map(contact=><div key={contact.name} className="rsvp-contact"><span>{contact.name}</span><strong>{contact.display}</strong>
          <div className="rsvp-actions">
            <a className="rsvp-action" href={`tel:${contact.telephone}`} aria-label={`${t.call} ${contact.name}: ${contact.display}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>{t.call}</a>
            <a className="rsvp-action rsvp-whatsapp" href={`https://wa.me/${contact.telephone.replace(/\D/g,'')}?text=${encodeURIComponent(t.waGreeting)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${contact.name}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/></svg>WhatsApp</a>
          </div>
        </div>)}</div>
      </div></section>
      <section className="gift-section section-pad" id="gifts" aria-labelledby="gift-heading">
        <div className="reveal"><p className="eyebrow">{t.giftEyebrow}</p><h2 id="gift-heading">{t.giftTitle}</h2><p>{t.giftText}</p></div>
        <div className="gift-stage">
          <div className="gift-pos" aria-hidden="true"><div className="gift-pos-screen"><span className="gift-pos-idle"><i/><i/><i/></span><strong className="gift-pos-account">{ACCOUNT_NUMBER_DISPLAY}</strong></div><div className="gift-pos-brand">S&nbsp; &amp; &nbsp;A</div><div className="gift-pos-pad">{['1','2','3','4','5','6','7','8','9','•','0','↵'].map(key=><i key={key}>{key}</i>)}</div><div className="gift-pos-slot"/></div>
          <div className="gift-card">
            <span className="gift-sheen" aria-hidden="true"/>
            <div className="gift-card-top"><span className="gift-card-brand"><img src="/favicon.svg" alt="" aria-hidden="true"/><span>S&amp;A</span></span><span className="gift-card-bank"><span>{invitation.gift.bank}</span><svg className="gift-contactless" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M8 8a6 6 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2a14 14 0 0 1 0 20"/></svg></span></div>
            <p className="gift-number"><strong aria-label={`${t.accountNumber}: ${invitation.gift.accountNumber.split('').join(' ')}`}>{ACCOUNT_NUMBER_DISPLAY}</strong></p>
            <p className="gift-card-date"><strong>{NIKKAH_CARD_EXPIRY}</strong></p>
            <p className="gift-name"><span>{invitation.gift.cardholderName}</span></p>
          </div>
        </div>
        <button type="button" className={`gift-copy${accountCopied?' is-copied':''}`} onClick={copyAccount}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{accountCopied?<path d="m5 12.5 4.5 4.5L19 7.5"/>:<><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></>}</svg>
          <span>{accountCopied?t.accountCopied:t.copyAccount}</span>
        </button>
        <p className="visually-hidden" aria-live="polite">{accountCopied?t.accountCopied:''}</p>
      </section>
      <section ref={closingSection} className="closing section-pad"><div className="reveal">
        <Monogram/><p className="eyebrow">{t.footer}</p><h2>{coupleName}</h2><p>{t.date} · Ede</p>
        <p className="closing-invitation">{t.closing}</p><Ornament className="ornament"/><p className="thanks">{t.thanks}</p>
        <button ref={acknowledgeButton} className="ack-cta" onClick={()=>{autoAcknowledgePrompted.current=true;setAcknowledgePopup(false);setAttendanceOpen(true)}} aria-haspopup="dialog"><span className="ack-cta-star" aria-hidden="true">✧</span><span>{t.acknowledge}</span><span className="ack-cta-star" aria-hidden="true">✧</span></button>
      </div></section>
      <GuestCards lang={lang}/>
      <MemoriesGallery lang={lang} uploadsOpen={uploadsOpenOn(now)} {...(showSampleContent?{}:{samples:[]})}/>
      <PrayerWall lang={lang} {...(showSampleContent?{}:{prayers:[]})}/>
      <GuestMessages lang={lang} {...(showSampleContent?{}:{messages:[]})}/>
    </main>
    <footer><span>S & A · NIKKAH 2027</span><span>{fullCoupleName}</span></footer>
    {opened&&acknowledgePopup&&!attendanceOpen&&<aside className="acknowledge-popup" aria-label={t.acknowledge}>
      <div className="acknowledge-popup-copy">
        <span className="acknowledge-popup-star" aria-hidden="true">✧</span>
        <p>{t.acknowledgePrompt}</p>
      </div>
      <div className="acknowledge-popup-actions">
        <button type="button" className="acknowledge-popup-btn" aria-haspopup="dialog" onClick={()=>{autoAcknowledgePrompted.current=true;setAcknowledgePopup(false);setAttendanceOpen(true)}}>
          <span>{t.acknowledge}</span><span aria-hidden="true">✧</span>
        </button>
        <button type="button" className="acknowledge-popup-close" aria-label={t.acknowledgeDismiss} onClick={()=>{autoAcknowledgePrompted.current=true;setAcknowledgePopup(false)}}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
        </button>
      </div>
    </aside>}
    {attendanceOpen&&<AttendanceForm lang={lang} fallbackFocusRef={acknowledgeButton} onClose={()=>setAttendanceOpen(false)}/>}
    <button className={`replay-button${opened&&replayTucked?' is-tucked':''}`} aria-label={t.replay} title={t.replay} onClick={replay}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2.5 8M3 4v6h6"/></svg></button>
    {opened&&<NextSection t={t} hidden={menuOpen||attendanceOpen} lifted={acknowledgePopup}/>}
    {petals&&<PetalShower/>}
    {!opened&&<div className="intro" ref={intro} role="dialog" aria-modal="true" aria-label={t.invitation}>
      <div className="intro-garden"/><FloralFrame className="intro-arbour"/>
      <div className="gate-stage"><Gate side="left"/><Gate side="right"/>
        <div className="gate-caption" aria-hidden="true"><p className="eyebrow">{t.getting}</p><span>{invitation.bride.firstName}</span><span className="caption-and">&</span><span>{invitation.groom.firstName}</span></div>
        <div className="ribbon" aria-hidden="true"><img src="/art/ivory-satin-bow.webp" alt="" draggable="false"/></div>
      </div>
      <div className="intro-paper"/><div className="envelope-flap"/><div className="envelope-pocket"/>
      <div className="envelope-copy"><p className="eyebrow">{t.envelopeTitle}</p><h2>{coupleName}</h2><p className="envelope-request">{t.envelopeRequest}</p>
        <div className="seal-stage">
          <span className="seal-ripple" aria-hidden="true"/>
          <span className="seal-ripple seal-ripple-delayed" aria-hidden="true"/>
          <button ref={openButton} className="seal" onClick={open} disabled={opening} aria-label={t.open}>S<span>&</span>A</button>
        </div>
        <button type="button" className="open-cue" onClick={open} disabled={opening} tabIndex={-1} aria-hidden="true">
          <span className="open-caption"><i/><span>{t.open}</span><i/></span>
        </button>
        <span className="envelope-date">09 {t.month} 2027 · EDE</span><p className="envelope-note">{t.welcome}</p>
      </div>
      <div className="intro-language languages">{['en','yo'].map(l=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l}>{l.toUpperCase()}</button>)}</div>
      <button className="skip" onClick={finish}>{t.skip}</button>
    </div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
