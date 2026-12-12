import React, { useEffect, useMemo, useState } from "react";
import "./style.css";

const products = [{"name": "انگشتر آوید", "cat": "انگشتر", "gold": "طلای سفید", "karat": "۱۸ عیار · ۷۵۰", "stone": "نگین زیرکونیا", "style": "مینیمال", "desc": "ترکیب ظرافت و درخشش؛ مناسب استایل‌های روزمره و رسمی."}, {"name": "گردنبند مهتاب", "cat": "گردنبند", "gold": "طلای زرد", "karat": "۱۸ عیار · ۷۵۰", "stone": "مروارید پرورشی", "style": "کلاسیک", "desc": "آویز مرواریدی با زنجیر ظریف و جلوه‌ای آرام و زنانه."}, {"name": "گوشواره رُزا", "cat": "گوشواره", "gold": "طلای رزگلد", "karat": "۱۸ عیار · ۷۵۰", "stone": "سنگ کریستالی", "style": "مدرن", "desc": "فرمی الهام‌گرفته از گلبرگ با پرداخت براق."}, {"name": "دستبند آترین", "cat": "دستبند", "gold": "طلای زرد", "karat": "۱۸ عیار · ۷۵۰", "stone": "بدون نگین", "style": "ظریف", "desc": "زنجیر سبک با جزئیات هندسی کوچک."}, {"name": "حلقه آریانا", "cat": "حلقه", "gold": "طلای سفید", "karat": "۱۸ عیار · ۷۵۰", "stone": "نگین‌های کریستالی", "style": "لوکس", "desc": "ردیفی از نگین‌های درخشان با طراحی یکدست."}, {"name": "نیم‌ست لاله", "cat": "نیم‌ست", "gold": "طلای رزگلد", "karat": "۱۸ عیار · ۷۵۰", "stone": "سنگ صورتی", "style": "رمانتیک", "desc": "هماهنگی گوشواره و گردنبند با رنگی لطیف."}, {"name": "دستبند مروارید", "cat": "دستبند", "gold": "طلای سفید", "karat": "۱۸ عیار · ۷۵۰", "stone": "مروارید", "style": "کلاسیک", "desc": "ترکیب مرواریدهای روشن با اتصال‌های طلایی."}, {"name": "گردنبند آذر", "cat": "گردنبند", "gold": "طلای زرد", "karat": "۱۸ عیار · ۷۵۰", "stone": "سنگ قرمز", "style": "شاخص", "desc": "آویز مرکزی با رنگی عمیق و چشمگیر."}, {"name": "انگشتر نیلا", "cat": "انگشتر", "gold": "طلای رزگلد", "karat": "۱۸ عیار · ۷۵۰", "stone": "سنگ بنفش", "style": "هنری", "desc": "تراش مرکزی با الهام از جواهرات معاصر."}, {"name": "گوشواره ونوس", "cat": "گوشواره", "gold": "طلای زرد", "karat": "۱۸ عیار · ۷۵۰", "stone": "مروارید", "style": "مینیمال", "desc": "فرمی کشیده و سبک برای درخشش ظریف."}, {"name": "النگو سپیده", "cat": "النگو", "gold": "طلای زرد", "karat": "۱۸ عیار · ۷۵۰", "stone": "بدون نگین", "style": "مدرن", "desc": "سطح صیقلی و خطوط ساده با حس معماری."}, {"name": "ست آوینا", "cat": "ست", "gold": "طلای سفید", "karat": "۱۸ عیار · ۷۵۰", "stone": "نگین کریستالی", "style": "مجلسی", "desc": "مجموعه‌ای هماهنگ با جزئیات درخشان."}];
const cats = ["همه", "انگشتر", "گردنبند", "گوشواره", "دستبند", "النگو", "نیم‌ست", "ست", "حلقه"];
const art = ["ring","necklace","earrings","bracelet","ring2","set","pearl","ruby","amethyst","drop","bangle","set2"];

function JewelryArt({index}) {
  const kind = art[index % art.length];
  return <div className={"jewel-art " + kind}>
    <div className="glow" />
    <svg viewBox="0 0 320 220" role="img" aria-label="تصویر تزئینی جواهر">
      <defs>
        <linearGradient id={"gold"+index} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0bd"/><stop offset=".35" stopColor="#b98943"/><stop offset=".7" stopColor="#f5d58b"/><stop offset="1" stopColor="#765020"/></linearGradient>
        <radialGradient id={"gem"+index}><stop stopColor="#fff"/><stop offset=".4" stopColor="#e8d9c7"/><stop offset="1" stopColor="#8d6b6b"/></radialGradient>
      </defs>
      {kind.includes("necklace") || kind==="drop" || kind==="set" || kind==="set2" ?
        <><path d="M80 20 Q160 220 240 20" fill="none" stroke={"url(#gold"+index+")"} strokeWidth="4"/><path d="M160 150 L160 173" stroke={"url(#gold"+index+")"} strokeWidth="4"/><path d="M160 170 L177 188 L160 210 L143 188Z" fill={"url(#gem"+index+")"} stroke={"url(#gold"+index+")"} strokeWidth="3"/></> :
        kind==="earrings" ? <><g fill="none" stroke={"url(#gold"+index+")"} strokeWidth="5"><path d="M105 50 Q65 90 105 140 Q145 90 105 50Z"/><path d="M215 50 Q175 90 215 140 Q255 90 215 50Z"/></g><circle cx="105" cy="148" r="18" fill={"url(#gem"+index+")"}/><circle cx="215" cy="148" r="18" fill={"url(#gem"+index+")"}/></> :
        kind==="bracelet" || kind==="bangle" ? <><ellipse cx="160" cy="112" rx="105" ry="58" fill="none" stroke={"url(#gold"+index+")"} strokeWidth="12"/><ellipse cx="160" cy="112" rx="87" ry="42" fill="none" stroke="#f4dfb4" strokeWidth="2" opacity=".5"/></> :
        <><ellipse cx="160" cy="126" rx="88" ry="49" transform="rotate(-18 160 126)" fill="none" stroke={"url(#gold"+index+")"} strokeWidth="13"/><path d="M160 65 L177 82 L160 99 L143 82Z" fill={"url(#gem"+index+")"} stroke={"url(#gold"+index+")"} strokeWidth="3"/><path d="M160 99 L160 113" stroke={"url(#gold"+index+")"} strokeWidth="5"/></>}
      <circle cx="160" cy="82" r="5" fill="#fff4d4" opacity=".8"/>
    </svg>
  </div>;
}


function OpeningAnimation({ onFinish }) {
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(onFinish, reduced ? 900 : 5200);
    return () => window.clearTimeout(timer);
  }, [onFinish]);

  return <div className="opening-scene" role="dialog" aria-label="معرفی ماه‌تاب" aria-modal="true">
    <div className="opening-grain" />
    <div className="opening-caption"><span>MAHTAB JEWELRY</span><i /> <small>AN INVITATION TO SHINE</small></div>
    <div className="gift-stage" aria-hidden="true">
      <div className="gift-shadow" />
      <div className="jewel-envelope">
        <div className="envelope-back" />
        <div className="envelope-pocket" />
        <div className="envelope-flap" />
        <div className="envelope-seal">☾</div>
        <div className="hero-ring">
          <svg viewBox="0 0 220 230" role="img" aria-label="انگشتر نگین‌دار طلایی">
            <defs>
              <linearGradient id="introGold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff2c9"/><stop offset=".28" stopColor="#b78642"/><stop offset=".56" stopColor="#f8dda0"/><stop offset=".82" stopColor="#8b5e2e"/><stop offset="1" stopColor="#f7d994"/></linearGradient>
              <linearGradient id="introStone" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".45" stopColor="#dce7e8"/><stop offset="1" stopColor="#82949a"/></linearGradient>
              <filter id="introGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            </defs>
            <ellipse cx="110" cy="150" rx="65" ry="34" transform="rotate(-17 110 150)" fill="none" stroke="url(#introGold)" strokeWidth="15"/>
            <ellipse cx="110" cy="150" rx="65" ry="34" transform="rotate(-17 110 150)" fill="none" stroke="#fff0c8" strokeWidth="2" opacity=".8"/>
            <path d="M91 103 L110 76 L129 103 L122 119 L98 119Z" fill="url(#introGold)"/>
            <path d="M110 35 L137 65 L110 96 L83 65Z" fill="url(#introStone)" stroke="#f8e6bf" strokeWidth="3" filter="url(#introGlow)"/>
            <path d="M110 35 L110 96 M83 65 L137 65 M92 47 L128 83 M128 47 L92 83" stroke="#fff" strokeWidth="1.5" opacity=".75"/>
            <path d="M110 24 L114 33 L124 37 L114 41 L110 51 L106 41 L96 37 L106 33Z" fill="#fff8df" className="ring-star"/>
          </svg>
        </div>
      </div>
    </div>
    <div className="opening-title"><span>ماه‌تاب</span><small>درخشش، از یک لحظه آغاز می‌شود</small></div>
    <button className="opening-skip" onClick={onFinish}>ورود به گالری <b>←</b></button>
    <div className="opening-foot">A MOMENT OF ELEGANCE <span>✦</span> EST. 2026</div>
  </div>;
}

export default function App(){
 const [cat,setCat]=useState("همه"), [query,setQuery]=useState(""), [selected,setSelected]=useState(null);
 const [showOpening,setShowOpening]=useState(true);
 const finishOpening=React.useCallback(()=>setShowOpening(false),[]);
 const shown=useMemo(()=>products.filter((p)=> (cat==="همه"||p.cat===cat) && (p.name+p.cat+p.gold+p.stone).includes(query.trim())),[cat,query]);
 return <div className="site" dir="rtl">
  {showOpening&&<OpeningAnimation onFinish={finishOpening}/>}
  <header className="topbar"><a className="brand" href="#home"><span className="moon">☾</span><span>ماه‌تاب</span><small>MAHTAB JEWELRY</small></a>
   <nav><a href="#collection">مجموعه جواهرات</a><a href="#knowledge">شناخت طلا</a><a href="#about">درباره ماه‌تاب</a></nav>
   <a className="nav-cta" href="#collection">گشت‌وگذار در مجموعه <b>↙</b></a>
  </header>
  <main>
   <section className="hero" id="home">
    <div className="hero-photo"></div><div className="hero-shade"></div>
    <div className="hero-content"><span className="eyebrow"><i/> هنرِ ماندگار، در جزئیات</span>
     <h1>زیبایی،<br/><em>در جزئیات</em> ماندگار می‌شود.</h1>
     <p>روایتی از درخشش و ظرافت؛ مجموعه‌ای الهام‌گرفته از زیبایی‌های بی‌زمان.</p>
     <a className="gold-button" href="#collection">کشف مجموعه <span>←</span></a>
    </div>
    <div className="hero-index">۰۱ <span/> ۰۳</div><div className="hero-note">MAHTAB · THE ART OF DETAILS</div>
    <div className="hero-bottom"><span>کالکشن منتخب ماه‌تاب</span><span>SCROLL TO DISCOVER ↓</span></div>
   </section>
   <section className="intro" id="about"><div className="intro-mark">✳</div><div><span className="eyebrow">THE MAHTAB STORY</span><h2>هر قطعه، <em>روایتی برای درخشیدن</em></h2></div><p>در ماه‌تاب، زیبایی در ظرافتِ انتخاب‌هاست؛ از خطوط ساده تا درخشش سنگ‌ها، هر طراحی برای ماندن در خاطره شکل می‌گیرد.</p></section>
   <section className="collection" id="collection">
    <div className="section-head"><div><span className="eyebrow">THE COLLECTION / 2026</span><h2>گالری <em>جواهرات</em></h2></div><span className="count">۰۱۲ — PIECES</span></div>
    <div className="tools"><div className="filters">{cats.map(c=><button key={c} className={cat===c?"active":""} onClick={()=>setCat(c)}>{c}</button>)}</div><label className="search">⌕ <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جست‌وجوی جواهر..." /></label></div>
    <div className="products">{shown.map(p=>{const index=products.indexOf(p);return <button className="product" key={p.name} onClick={()=>setSelected(p)}><JewelryArt index={index}/><div className="product-meta"><span>{p.cat} / {p.gold}</span><b>↗</b></div><h3>{p.name}</h3><p>{p.style} · {p.karat}</p></button>})}</div>
    {shown.length===0&&<div className="empty">موردی با این مشخصات پیدا نشد.</div>}
   </section>
   <section className="knowledge" id="knowledge"><div className="knowledge-title"><span className="eyebrow">A LITTLE KNOWLEDGE</span><h2>زیبایی را <em>بشناسیم</em></h2><p>جزئیاتی کوچک که انتخاب و شناخت جواهرات را دلنشین‌تر می‌کنند.</p></div>
    <div className="knowledge-grid"><article><span>۰۱</span><h3>طلای زرد</h3><p>رنگی گرم و کلاسیک که از ترکیب طلا با فلزاتی مانند مس و نقره به دست می‌آید.</p><i className="swatch yellow"/></article><article><span>۰۲</span><h3>طلای سفید</h3><p>ظاهری روشن و مدرن؛ معمولاً با فلزات سفیدرنگ آلیاژ می‌شود و ممکن است روکش رودیوم داشته باشد.</p><i className="swatch white"/></article><article><span>۰۳</span><h3>طلای رزگلد</h3><p>ته‌رنگ صورتی و گرم آن از سهم بیشتر مس در ترکیب آلیاژ ایجاد می‌شود.</p><i className="swatch rose"/></article><article><span>۰۴</span><h3>عیار ۱۸</h3><p>در طلای ۱۸ عیار، ۷۵ درصد وزن آلیاژ از طلای خالص تشکیل شده است؛ نشان رایج آن ۷۵۰ است.</p><i className="swatch gold"/></article></div>
   </section>
   <section className="quote"><span>“</span><p>درخشش واقعی، همیشه در جزئیات پنهان است.</p><small>MAHTAB JEWELRY · EST. 2026</small></section>
  </main>
  <footer><a className="brand" href="#home"><span className="moon">☾</span><span>ماه‌تاب</span><small>MAHTAB JEWELRY</small></a><p>این وب‌سایت یک نمونه‌کار نمایشی است و فروشگاه واقعی نیست.</p><small>طراحی وب‌سایت: gholami_106</small></footer>
  {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><JewelryArt index={products.indexOf(selected)}/><div className="modal-copy"><span className="eyebrow">MAHTAB SIGNATURE PIECE</span><h2>{selected.name}</h2><p>{selected.desc}</p><dl><div><dt>نوع طلا</dt><dd>{selected.gold}</dd></div><div><dt>عیار</dt><dd>{selected.karat}</dd></div><div><dt>سنگ / متریال</dt><dd>{selected.stone}</dd></div><div><dt>سبک</dt><dd>{selected.style}</dd></div></dl><small>مشخصات این قطعه صرفاً جهت نمایش در نمونه‌کار درج شده‌اند.</small></div></div></div>}
 </div>
}
