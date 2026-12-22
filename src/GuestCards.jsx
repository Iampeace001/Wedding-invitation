import React from 'react';
import { guestCards } from './guest-cards.js';
import './guest-cards.css';

const publicNotice = {
  en: 'Please note: Photos you upload and messages or prayers you share may be displayed publicly on this website.',
  yo: 'Ẹ jọ̀wọ́ ẹ kíyè sí i: Àwọn fọ́tò tí ẹ bá gbé sórí ẹ̀rọ àti àwọn ọ̀rọ̀ tàbí àdúrà tí ẹ bá pín lè hàn ní gbangba lórí ojúewé wẹ́ẹ̀bù yìí.',
};

export default function GuestCards({lang}) {
  return <section className="guest-cards-section section-pad" aria-labelledby="guest-cards-title">
    <div className="guest-cards-heading reveal">
      <p className="eyebrow">{lang==='yo'?'PẸ̀LÚ YÍN LÓ DÚN JÙ':'SWEETER WITH YOU'}</p>
      <h2 id="guest-cards-title">{lang==='yo'?'Ẹ jẹ́ apá kan nínú ìtàn wa':'Be part of our story'}</h2>
    </div>
    <div className="guest-cards-grid">
      {guestCards.map(card=>{
        const content=<><img src={card.image} alt="" loading="lazy" decoding="async"/><span className="guest-card-shade" aria-hidden="true"/><h3>{card.label[lang]||card.label.en}</h3></>;
        return card.href
          ? <a key={card.id} className={`guest-card guest-card-${card.id}`} href={card.href} {...(card.href.startsWith('#')?{}:{target:'_blank',rel:'noopener noreferrer'})}>{content}</a>
          : <article key={card.id} className={`guest-card guest-card-${card.id}`}>{content}</article>;
      })}
    </div>
    <p className="guest-public-notice reveal"><span aria-hidden="true">✧</span><span>{publicNotice[lang]||publicNotice.en}</span></p>
  </section>;
}
