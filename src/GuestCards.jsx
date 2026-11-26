import React from 'react';
import { guestCards } from './guest-cards.js';
import './guest-cards.css';

export default function GuestCards({lang}) {
  return <section className="guest-cards-section section-pad" aria-labelledby="guest-cards-title">
    <div className="guest-cards-heading reveal">
      <p className="eyebrow">{lang==='de'?'MIT EUCH WIRD ES BESONDERS':'SWEETER WITH YOU'}</p>
      <h2 id="guest-cards-title">{lang==='de'?'Ein Teil unserer Geschichte':'Be part of our story'}</h2>
    </div>
    <div className="guest-cards-grid">
      {guestCards.map(card=>{
        const content=<><img src={card.image} alt="" loading="lazy" decoding="async"/><span className="guest-card-shade" aria-hidden="true"/><h3>{card.label[lang]||card.label.en}</h3></>;
        return card.href
          ? <a key={card.id} className={`guest-card guest-card-${card.id} reveal`} href={card.href} target="_blank" rel="noopener noreferrer">{content}</a>
          : <article key={card.id} className={`guest-card guest-card-${card.id} reveal`}>{content}</article>;
      })}
    </div>
  </section>;
}
