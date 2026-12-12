import React, { useMemo, useState } from 'react';

const products = [
  { name:'انگشتر آوید', type:'انگشتر', metal:'طلای سفید ۱۸ عیار', stone:'الماس تراش برلیان', detail:'انگشتری با نگین مرکزی درخشان و ردیفی از سنگ‌های ظریف در دو سوی حلقه؛ طراحی‌ای چشمگیر برای لحظه‌های خاص.', code:'R-018', shape:'ring' },
  { name:'گردنبند الارا', type:'گردنبند', metal:'طلای زرد ۱۸ عیار', stone:'یاقوت سرخ', detail:'آویز ظریف با سنگ سرخ مرکزی؛ ترکیبی از گرمای طلا و عمق رنگ یاقوت.', code:'N-024', shape:'necklace' },
  { name:'گوشواره رُزا', type:'گوشواره', metal:'طلای رزگلد ۱۸ عیار', stone:'مروارید و زیرکونیا', detail:'فرمی لطیف و متقارن با مرواریدهای روشن و جزئیات درخشان؛ مناسب استایل رسمی و روزانه.', code:'E-011', shape:'earrings' },
  { name:'دستبند آترین', type:'دستبند', metal:'طلای زرد ۱۸ عیار', stone:'بدون نگین', detail:'دستبندی مینیمال با حلقه‌های پیوسته و پرداخت آینه‌ای؛ ساده، شیک و ماندگار.', code:'B-032', shape:'bracelet' },
  { name:'حلقه جاودان', type:'حلقه', metal:'طلای سفید ۱۸ عیار', stone:'نگین‌های برلیان', detail:'حلقه‌ای با ردیف پیوسته نگین‌ها و درخشش یکدست در تمام محیط حلقه.', code:'R-026', shape:'band' },
  { name:'آویز ماه‌رخ', type:'گردنبند', metal:'طلای رزگلد ۱۸ عیار', stone:'سنگ آمیتیست', detail:'سنگ بنفش با تراش قطره‌ای در قاب رزگلد؛ قطعه‌ای ظریف با جلوه‌ای هنری.', code:'N-019', shape:'pendant' },
  { name:'النگو مهرا', type:'النگو', metal:'طلای زرد ۱۸ عیار', stone:'بدون نگین', detail:'النگوی صیقلی با خطوط برجسته و فرم مجسمه‌وار؛ جلوه‌ای مدرن و لوکس.', code:'A-007', shape:'bangle' },
  { name:'نیم‌ست لاله', type:'نیم‌ست', metal:'طلای رزگلد ۱۸ عیار', stone:'سنگ صورتی', detail:'هماهنگی گوشواره و گردنبند با سنگ‌های صورتی و جزئیات ظریف طلایی.', code:'S-014', shape:'set' },
  { name:'انگشتر آذر', type:'انگشتر', metal:'طلای زرد ۱۸ عیار', stone:'یاقوت سرخ', detail:'یاقوت سرخ در مرکز یک قاب طلایی ظریف؛ انتخابی جسورانه و کلاسیک.', code:'R-031', shape:'ruby' },
  { name:'گوشواره ونوس', type:'گوشواره', metal:'طلای سفید ۱۸ عیار', stone:'مروارید پرورشی', detail:'مرواریدهای آویز با اتصالاتی باریک و درخشان؛ ساده و همیشه‌زیبا.', code:'E-021', shape:'pearl' },
  { name:'دستبند نوا', type:'دستبند', metal:'طلای سفید ۱۸ عیار', stone:'نگین کریستالی', detail:'زنجیری ظریف با ردیفی از نگین‌های کوچک که نور را به‌آرامی بازتاب می‌دهند.', code:'B-016', shape:'tennis' },
  { name:'ست آوینا', type:'ست', metal:'طلای زرد ۱۸ عیار', stone:'زیرکونیا', detail:'مجموعه‌ای هماهنگ از گردنبند و گوشواره با فرم هندسی و درخشش کلاسیک.', code:'S-028', shape:'set2' },
];
const categories = ['همه','انگشتر','گردنبند','گوشواره','دستبند','النگو','نیم‌ست','ست','حلقه'];

function Gem({ color = '#f9f2e7' }) {
  return <g className="gem"><path d="M0 -19 L15 -7 L11 12 L0 20 L-11 12 L-15 -7Z" fill={color} stroke="#f8e6bd" strokeWidth="1.5"/><path d="M0 -19 L0 20 M-15 -7 L15 -7 M-11 12 L11 12 M-15 -7 L0 2 L15 -7 M0 2 L-11 12 M0 2 L11 12" fill="none" stroke="#fff" strokeOpacity=".72" strokeWidth="1.2"/></g>;
}
function JewelDrawing({ shape, id='jewel' }) {
  const gold = `url(#gold-${id})`;
  return <svg className="jewel-svg" viewBox="0 0 320 230" role="img" aria-label="تصویر نمایشی جواهر">
    <defs>
      <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0c8"/><stop offset=".22" stopColor="#b27a37"/><stop offset=".48" stopColor="#fff0bd"/><stop offset=".72" stopColor="#93602e"/><stop offset="1" stopColor="#f3d28b"/></linearGradient>
      <radialGradient id={`stone-${id}`}><stop stopColor="#fff"/><stop offset=".45" stopColor="#dce6ed"/><stop offset="1" stopColor="#71818d"/></radialGradient>
      <filter id={`shadow-${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <ellipse cx="160" cy="190" rx="80" ry="9" fill="#000" opacity=".55" filter={`url(#shadow-${id})`}/>
    {shape==='necklace' || shape==='pendant' ? <>
      <path d="M73 15 Q160 240 247 15" fill="none" stroke={gold} strokeWidth="5"/><path d="M160 145 L160 165" stroke={gold} strokeWidth="4"/><g transform="translate(160 178) scale(1.05)"><Gem color={shape==='pendant'?'#9a5d9c':'#a52c3b'}/></g>
    </> : null}
    {shape==='earrings' || shape==='pearl' ? <g fill="none" stroke={gold} strokeWidth="5"><path d="M102 42 C70 60 75 112 104 127 C133 112 137 60 102 42Z"/><path d="M218 42 C187 60 190 112 218 127 C247 112 250 60 218 42Z"/><path d="M102 127 L102 150 M218 127 L218 150"/>{shape==='pearl' ? <><circle cx="102" cy="166" r="17" fill="#f4eee3" stroke="#bcae9a"/><circle cx="218" cy="166" r="17" fill="#f4eee3" stroke="#bcae9a"/></> : <><g transform="translate(102 157) scale(.8)"><Gem/></g><g transform="translate(218 157) scale(.8)"><Gem/></g></>}</g> : null}
    {shape==='bracelet' || shape==='bangle' || shape==='tennis' ? <><ellipse cx="160" cy="115" rx="104" ry="54" fill="none" stroke={gold} strokeWidth={shape==='tennis'?12:9}/><ellipse cx="160" cy="115" rx="91" ry="43" fill="none" stroke="#fff0ca" strokeOpacity=".35" strokeWidth="1.5"/>{shape==='tennis' ? Array.from({length:18},(_,i)=><circle key={i} cx={160+100*Math.cos(i*Math.PI/9)} cy={115+50*Math.sin(i*Math.PI/9)} r="4" fill="#e9e9e5" stroke="#fff" strokeWidth="1"/>) : null}</> : null}
    {shape==='set' || shape==='set2' ? <><path d="M82 12 Q160 205 238 12" fill="none" stroke={gold} strokeWidth="4"/><g transform="translate(160 155) scale(.8)"><Gem color="#d58b9b"/></g><g transform="translate(90 70) scale(.58)"><Gem color="#d58b9b"/></g><g transform="translate(230 70) scale(.58)"><Gem color="#d58b9b"/></g></> : null}
    {['ring','band','ruby'].includes(shape) ? <g>
      <ellipse cx="160" cy="139" rx="77" ry="39" transform="rotate(-17 160 139)" fill="none" stroke={gold} strokeWidth={shape==='band'?18:13}/>
      <ellipse cx="160" cy="139" rx="67" ry="30" transform="rotate(-17 160 139)" fill="none" stroke="#fff1c8" strokeOpacity=".45" strokeWidth="1.6"/>
      {shape!=='band' ? <><path d="M160 103 L160 78 M145 99 L133 87 M175 99 L187 87" stroke={gold} strokeWidth="5" strokeLinecap="round"/><g transform={`translate(160 ${shape==='ruby'?65:69}) scale(${shape==='ruby'?1.2:1.05})`}><Gem color={shape==='ruby'?'#9d2537':'#e9edf0'}/></g></> : null}
    </g> : null}
  </svg>;
}

function RotatingShowpiece() {
  return <div className="showcase" aria-label="انگشتر متحرک روی سینی چرخان">
    <div className="showcase-halo"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/>
    <div className="turntable"><div className="tray-rim"><div className="tray-top"><div className="tray-inset"/><div className="tray-mark">MAHTAB · 18K</div></div></div></div>
    <div className="hero-ring"><JewelDrawing shape="ring" id="hero-ring"/></div>
    <span className="spark spark-a">✦</span><span className="spark spark-b">✧</span><span className="spark spark-c">✦</span>
  </div>;
}

export default function App() {
  const [category, setCategory] = useState('همه');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => products.filter(p => (category==='همه'||p.type===category) && `${p.name} ${p.type} ${p.metal} ${p.stone}`.includes(search.trim())), [category,search]);
  return <div className="site" dir="rtl">
    <div className="demo-ribbon"><span>نمایش مفهومی</span><i/> این وب‌سایت صرفاً نمونه‌کار طراحی است و فروش واقعی ندارد <i/><span>DEMO PROJECT</span></div>
    <header className="header">
      <a className="logo" href="#home"><span className="logo-moon">☾</span><span className="logo-fa">ماه‌تاب</span><small>MAHTAB JEWELRY</small></a>
      <nav><a href="#collection">گالری جواهرات</a><a href="#story">درباره ماه‌تاب</a><a href="#details">جزئیات طراحی</a></nav>
      <a className="header-cta" href="#collection">مشاهده مجموعه <span>↙</span></a>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-grain"/><div className="hero-copy">
          <div className="kicker"><span/> THE ART OF FINE JEWELRY</div>
          <p className="hero-overline">درخشش خاص، برای تو...</p>
          <h1>زیبایی،<br/><em>در جزئیات</em><br/>ماندگار می‌شود.</h1>
          <p className="hero-desc">روایتی از ظرافت و شکوه؛ مجموعه‌ای از جواهرات چشم‌نواز با الهام از زیبایی‌های بی‌زمان.</p>
          <a className="outline-button" href="#collection">تماشای مجموعه <b>←</b></a>
          <div className="hero-footnote"><span>01 / 12</span><i/> THE MAHTAB COLLECTION</div>
        </div>
        <div className="hero-stage"><RotatingShowpiece/><div className="stage-caption"><span>MAHTAB SIGNATURE</span><b>18K GOLD · FINE JEWELRY</b></div></div>
        <div className="side-vertical">TIMELESS · ELEGANCE · DETAILS</div>
        <div className="scroll-hint"><span/> برای کشف مجموعه اسکرول کنید</div>
      </section>
      <section className="collection" id="collection">
        <div className="section-top"><div><span className="eyebrow">CURATED WITH ELEGANCE / 2026</span><h2>گالری <em>جواهرات</em></h2><p>هر قطعه، یک امضای درخشان برای استایل تو.</p></div><div className="collection-count"><b>۱۲</b><span>قطعه منتخب<br/>MAHTAB PIECES</span></div></div>
        <div className="gallery-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search-box"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="جست‌وجوی جواهر..."/></label></div>
        <div className="product-grid">{filtered.map((p)=>{const index=products.indexOf(p);return <button className="product-card" key={p.code} onClick={()=>setSelected(p)}>
          <div className={`product-visual visual-${p.shape}`}><div className="visual-light"/><JewelDrawing shape={p.shape} id={`product-${index}`}/><span className="view-label">مشاهده جزئیات <b>↗</b></span><span className="sample-stamp">نمونه</span></div>
          <div className="product-info"><div className="product-type"><span>{p.type}</span><span>{p.code}</span></div><h3>{p.name}</h3><p>{p.metal} <i/> {p.stone}</p></div>
        </button>})}</div>
        {!filtered.length&&<div className="empty">جواهری با این مشخصات پیدا نشد.</div>}
        <div className="gallery-disclaimer"><span>✦</span> تمام تصاویر و مشخصات این گالری برای نمایش توانایی طراحی وب درج شده‌اند؛ این صفحه فروشگاه واقعی نیست.</div>
      </section>
      <section className="story" id="story"><div className="story-symbol">☾</div><div><span className="eyebrow">THE MAHTAB STORY</span><h2>درخشش، فراتر از <em>زمان</em></h2><p>ماه‌تاب، روایتی تصویری از هنر جواهرسازی است؛ جایی که هر فرم، هر سنگ و هر انعکاس نور، بخشی از یک داستان ظریف و ماندگار می‌شود.</p></div><div className="story-number">M<span>·</span>2026</div></section>
      <section className="details" id="details"><span className="eyebrow">THE DETAILS MATTER</span><h2>زیبایی را <em>بشناسیم</em></h2><div className="detail-grid"><article><b>18K</b><h3>طلای ۱۸ عیار</h3><p>در ترکیب طلای ۱۸ عیار، ۷۵ درصد وزن آلیاژ از طلای خالص تشکیل شده است.</p></article><article><b>Au</b><h3>طلای سفید</h3><p>آلیاژی با ظاهر روشن و مدرن که در برخی جواهرات با روکش رودیوم پرداخت می‌شود.</p></article><article><b>✧</b><h3>سنگ‌های قیمتی</h3><p>تراش، شفافیت و رنگ سنگ، در جلوه نهایی هر قطعه نقش مهمی دارند.</p></article></div></section>
    </main>
    <footer><a className="logo footer-logo" href="#home"><span className="logo-moon">☾</span><span className="logo-fa">ماه‌تاب</span><small>MAHTAB JEWELRY</small></a><p>یک تجربه نمایشی از طراحی فروشگاه آنلاین جواهرات</p><span className="footer-copy">© 2026 MAHTAB · DEMO ONLY</span></footer>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><section className="product-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="بستن">×</button><div className="modal-art"><div className="modal-glow"/><JewelDrawing shape={selected.shape} id="modal-selected"/><span>MAHTAB SIGNATURE PIECE</span></div><div className="modal-content"><span className="eyebrow">{selected.code} / {selected.type}</span><h2>{selected.name}</h2><p className="modal-description">{selected.detail}</p><dl><div><dt>نوع طلا</dt><dd>{selected.metal}</dd></div><div><dt>سنگ / متریال</dt><dd>{selected.stone}</dd></div><div><dt>شناسه طرح</dt><dd>{selected.code}</dd></div></dl><div className="modal-demo-note">این قطعه و مشخصات آن صرفاً جهت نمایش نمونه‌کار طراحی شده‌اند.</div><button className="modal-back" onClick={()=>setSelected(null)}>بازگشت به گالری <span>←</span></button></div></section></div>}
  </div>;
}
