import React from "react";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Menu, X, Sparkles, Instagram, Phone, Mail, MapPin, ChevronDown } from "lucide-react";

const collections = [
  {
    id: "rings", title: "انگشترها", en: "Rings",
    desc: "جزئیاتی ظریف برای لحظه‌هایی که ماندگار می‌شوند.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
    tag: "ظرافت در جزئیات"
  },
  {
    id: "necklaces", title: "گردنبندها", en: "Necklaces",
    desc: "درخشش آرامی که همیشه همراه شماست.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
    tag: "همراه همیشگی"
  },
  {
    id: "earrings", title: "گوشواره‌ها", en: "Earrings",
    desc: "ترکیبی از فرم، نور و زیبایی بی‌زمان.",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85",
    tag: "درخشش ظریف"
  },
  {
    id: "bracelets", title: "دستبندها", en: "Bracelets",
    desc: "لمسی مینیمال برای کامل کردن استایل شما.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85",
    tag: "زیبایی روزمره"
  },
  {
    id: "sets", title: "سرویس جواهر", en: "Jewelry Sets",
    desc: "هماهنگی چشم‌نواز قطعات در یک مجموعه.",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
    tag: "هماهنگی کامل"
  },
  {
    id: "pearls", title: "مرواریدها", en: "Pearls",
    desc: "سادگی اصیل با جلوه‌ای همیشه تازه.",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1000&q=85",
    tag: "اصالت و آرامش"
  }
];

const features = [
  ["01", "انتخاب با دقت", "هر قطعه با توجه به فرم، تناسب و ظرافت انتخاب شده است."],
  ["02", "زیبایی ماندگار", "نگاهی فراتر از ترندهای زودگذر؛ برای سلیقه‌هایی که زمان را تاب می‌آورند."],
  ["03", "توجه به جزئیات", "از درخشش سنگ‌ها تا خطوط ظریف طراحی، هر جزئیات اهمیت دارد."]
];

function App() {
  const [active, setActive] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const visible = useMemo(() => active === "all" ? collections : collections.filter(x => x.id === active), [active]);

  const goTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <div className="top-note">زیبایی، در ساده‌ترین جزئیات معنا پیدا می‌کند</div>
      <header className="header">
        <button className="mobile-menu icon-button" aria-label="باز کردن منو" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">م</span>
          <span><strong>ماه‌تاب</strong><small>گالری جواهرات</small></span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>خانه</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>گالری جواهرات</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>داستان ما</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>ارتباط با ما</a>
        </nav>
        <a className="header-link" href="#collections">مشاهده مجموعه <ArrowLeft size={15}/></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> هنرِ درخششِ بی‌تکلف</div>
            <h1>هر درخشش،<br/><em>داستانی</em> برای گفتن دارد.</h1>
            <p>در جهان ماه‌تاب، جواهر تنها یک زیور نیست؛ نشانی از سلیقه، احساس و لحظه‌هایی‌ست که دوست داریم همیشه به یاد بمانند.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => goTo("collections")}>کشف مجموعه‌ها <ArrowLeft size={17}/></button>
              <a className="text-link" href="#story">با ماه‌تاب آشنا شوید <ArrowUpLeft size={16}/></a>
            </div>
            <div className="hero-foot"><span>EST. MMXXIV</span><span className="foot-line"></span><span>TIMELESS · ELEGANT · PERSONAL</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1400&q=90" alt="نمایی هنری از جواهرات ظریف طلایی" />
            </div>
            <div className="image-caption"><span>01 / 06</span><span>THE ART OF JEWELRY</span></div>
            <div className="round-stamp"><Sparkles size={18}/><span>زیبایی<br/>بی‌زمان</span></div>
          </div>
          <div className="hero-side-label">MAHTAB JEWELRY HOUSE — COLLECTION</div>
        </section>

        <section className="intro-strip">
          <span className="strip-kicker">MAHTAB / 01</span>
          <p>جواهرات، زبان بی‌کلام زیبایی‌اند؛<br/><strong>آرام، اصیل و همیشه درخشان.</strong></p>
          <span className="strip-symbol">✳</span>
        </section>

        <section className="collections section-pad" id="collections">
          <div className="section-heading">
            <div><div className="eyebrow"><span></span> گالری منتخب</div><h2>جهانی از <em>درخشش</em></h2></div>
            <p>از طراحی‌های مینیمال تا قطعات چشمگیر؛<br/>هر مجموعه، روایتی مستقل از زیبایی است.</p>
          </div>
          <div className="filter-row" aria-label="فیلتر دسته‌بندی جواهرات">
            <button className={active === "all" ? "filter active" : "filter"} onClick={() => setActive("all")}>همه مجموعه‌ها</button>
            {collections.map(item => <button key={item.id} className={active === item.id ? "filter active" : "filter"} onClick={() => setActive(item.id)}>{item.title}</button>)}
          </div>
          <div className="collection-grid">
            {visible.map((item, index) => (
              <article className="collection-card" key={item.id} onClick={() => setSelected(item)} tabIndex="0" onKeyDown={e => e.key === "Enter" && setSelected(item)}>
                <div className="card-image">
                  <img src={item.image} alt={item.title} loading="lazy"/>
                  <span className="card-number">0{collections.findIndex(c => c.id === item.id) + 1}</span>
                  <button className="card-open" aria-label={`مشاهده ${item.title}`}><ArrowUpLeft size={19}/></button>
                </div>
                <div className="card-meta"><span>{item.en}</span><span>{item.tag}</span></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="story">
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1200&q=85" alt="جزئیات مروارید و جواهرات" loading="lazy"/>
            <span className="story-image-note">THE BEAUTY OF DETAILS</span>
          </div>
          <div className="story-copy">
            <div className="eyebrow"><span></span> فلسفه ماه‌تاب</div>
            <h2>زیبایی، همیشه<br/><em>در جزئیات</em> است.</h2>
            <p>ماه‌تاب با الهام از زیبایی‌های ماندگار شکل گرفته است؛ جایی که فرم‌های ظریف، درخشش سنگ‌ها و هنر طراحی در کنار هم قرار می‌گیرند تا تصویری آرام و متمایز از جواهرات بسازند.</p>
            <p>ما باور داریم انتخاب یک قطعه زیبا، بیش از آن‌که به چشم بیاید، باید با احساس شما همراه شود.</p>
            <a className="text-link" href="#contact">بیشتر با ما آشنا شوید <ArrowLeft size={16}/></a>
            <div className="story-sign">MAHTAB <span>—</span> A QUIET KIND OF LUXURY</div>
          </div>
        </section>

        <section className="values section-pad">
          <div className="section-heading compact">
            <div><div className="eyebrow"><span></span> آنچه برای ما اهمیت دارد</div><h2>فراتر از <em>زیور</em></h2></div>
            <span className="values-mark">✳</span>
          </div>
          <div className="value-grid">
            {features.map(([num, title, desc]) => <div className="value-item" key={num}><span>{num}</span><h3>{title}</h3><p>{desc}</p></div>)}
          </div>
        </section>

        <section className="quote-band">
          <span>“</span>
          <p>بعضی درخشش‌ها،<br/><em>نیازی به توضیح ندارند.</em></p>
          <small>MAHTAB JEWELRY HOUSE</small>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-main">
            <div className="eyebrow"><span></span> در ارتباط باشیم</div>
            <h2>زیبایی، با یک<br/><em>گفت‌وگو</em> آغاز می‌شود.</h2>
            <p>برای آشنایی بیشتر با دنیای ماه‌تاب، از راه‌های ارتباطی زیر با ما در تماس باشید.</p>
          </div>
          <div className="contact-details">
            <a href="tel:+980000000000"><Phone size={18}/><span><small>تلفن</small>۰۲۱ — ۰۰۰۰ ۰۰۰۰</span><ArrowUpLeft size={16}/></a>
            <a href="mailto:hello@mahtab-jewelry.example"><Mail size={18}/><span><small>ایمیل</small>hello@mahtab-jewelry.example</span><ArrowUpLeft size={16}/></a>
            <div><MapPin size={18}/><span><small>نشانی</small>نشانی گالری — قابل ویرایش</span></div>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram size={18}/><span><small>اینستاگرام</small>ما را دنبال کنید</span><ArrowUpLeft size={16}/></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">م</span><span><strong>ماه‌تاب</strong><small>گالری جواهرات</small></span></a>
        <span className="footer-note">© ۱۴۰۵ — تمامی حقوق محفوظ است.</span>
        <span className="designer-credit">طراحی وب‌سایت: <strong>gholami_106</strong></span>
      </footer>

      <div className="portfolio-credit">این وب‌سایت یک پروژه نمونه‌کار است که توسط <strong>gholami_106</strong> طراحی و پیاده‌سازی شده است.</div>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}>
        <div className="detail-modal" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelected(null)} aria-label="بستن"><X size={20}/></button>
          <img src={selected.image} alt={selected.title}/>
          <div><span className="eyebrow"><span></span> {selected.en}</span><h2>{selected.title}</h2><p>{selected.desc}</p><p className="modal-extra">هر قطعه با نگاهی به تناسب، ظرافت و زیبایی ماندگار انتخاب شده است؛ برای سلیقه‌هایی که به جزئیات اهمیت می‌دهند.</p></div>
        </div>
      </div>}
    </div>
  );
}

export default App;
