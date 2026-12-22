// Forsiden for nye besøgende: hero med animation, rigtige screenshots, features, rangliste og FAQ.
import { LangMenu } from './LangMenu';
import { ConsentLink } from './ConsentBanner';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Lang } from '../game/types';
import { LOCALE, dateFmt, getLang, setLang, t } from '../i18n';
import type { ChangelogEntry } from './changelogData';
import { fetchBoard, rankingAvailable, type RankRow } from '../online/rank';
import './landing.css';
import { shot } from './shots';
import { SupportBox } from './SupportBox';
import { KOFI_URL } from '../online/kofi';
import { track } from '../analytics';

const img = shot;

/** Elementer glider ind, når de kommer i syne */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.lp .reveal');
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.15 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/** Tal der tæller op, når de kommer i syne */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setV(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / 1400);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{v.toLocaleString(LOCALE[getLang()])}{suffix}</span>;
}

/** Skærmbillede i en browserramme der vipper let efter musen */
const JOIN_ROLES = ['developer', 'designer', 'data', 'testing', 'translation', 'community', 'other'] as const;

/** "Vil du være med?" – ansøgninger gemmes via api/admin.ts og læses i admin-interfacet (?admin=1) */
function JoinForm() {
  const [f, setF] = useState({ name: '', email: '', role: 'developer', message: '', website: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [err, setErr] = useState('');
  const live = rankingAvailable();
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const send = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setState('sending'); setErr('');
    try {
      const r = await fetch('/api/admin', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'apply', ...f, lang: getLang() }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setState('error'); setErr(t(`land.join.err.${j.error === 'email' || j.error === 'limit' || j.error === 'missing' ? j.error : 'other'}`)); return; }
      setState('sent');
    } catch { setState('error'); setErr(t('land.join.err.other')); }
  };
  return (
    <section id="join" className="lp-section lp-wrap lp-join">
      <div className="lp-join-text reveal">
        <span className="lp-kicker">{t('land.join.kicker')}</span>
        <h2>{t('land.join.title')}</h2>
        <p>{t('land.join.text')}</p>
        <ul>{[1, 2, 3].map((n) => <li key={n}>{t(`land.join.b${n}`)}</li>)}</ul>
      </div>
      <div className="lp-join-box reveal">
        {state === 'sent' ? (
          <div className="lp-join-done"><b>✓ {t('land.join.thanks')}</b><p>{t('land.join.thanksText')}</p></div>
        ) : !live ? (
          <div className="lp-join-done"><p>{t('land.join.offline')}</p><a className="lp-cta" href="https://cm0102reborn.com/#join">{t('land.join.goLive')} <span aria-hidden="true">→</span></a></div>
        ) : (
          <form onSubmit={send}>
            <label>{t('land.join.name')}<input required maxLength={80} value={f.name} onChange={set('name')} autoComplete="name" /></label>
            <label>{t('land.join.email')}<input required type="email" maxLength={120} value={f.email} onChange={set('email')} autoComplete="email" /></label>
            <label>{t('land.join.role')}
              <select value={f.role} onChange={set('role')}>{JOIN_ROLES.map((r) => <option key={r} value={r}>{t(`land.join.role.${r}`)}</option>)}</select>
            </label>
            <label>{t('land.join.message')}<textarea required minLength={10} maxLength={3000} rows={5} value={f.message} onChange={set('message')} placeholder={t('land.join.placeholder')} /></label>
            {/* honeypot – skjult for mennesker */}
            <input className="lp-hp" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden="true" />
            {err && <div className="lp-join-err">{err}</div>}
            <button className="lp-cta" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t('land.join.sending') : t('land.join.send')} <span aria-hidden="true">→</span></button>
            <small className="lp-join-privacy">{t('land.join.privacy')}</small>
          </form>
        )}
      </div>
    </section>
  );
}

/** "Nyt i spillet": de seneste versioner fra ændringsloggen (hentes først, når sektionen nærmer sig – filen er stor) */
function News() {
  const ref = useRef<HTMLElement>(null);
  const [log, setLog] = useState<ChangelogEntry[] | null>(null);
  const [shown, setShown] = useState(3);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  useEffect(() => {
    const el = ref.current;
    const load = () => { void import('./changelogData').then((m) => setLog(m.CHANGELOG)); };
    if (!el || !('IntersectionObserver' in window)) { load(); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load(); } }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const lang = getLang();
  const L = lang === 'da' ? 'da' : 'en';
  const items = log?.reduce((n, e) => n + e.items.length, 0) ?? 0;
  return (
    <section id="news" ref={ref} className="lp-section lp-wrap lp-news lp-center">
      <span className="lp-kicker reveal">{t('land.news.kicker')}</span>
      <h2 className="reveal">{t('land.news.title')}</h2>
      <p className="lp-sub reveal">{t('land.news.sub')}{log && <> <b>{t('land.news.count', { items: items.toLocaleString(LOCALE[lang]), versions: log.length })}</b></>}</p>
      {lang !== 'da' && lang !== 'en' && <p className="lp-news-note">{t('land.news.enOnly')}</p>}
      <div className="lp-news-list">
        {(log ?? []).slice(0, shown).map((e, i) => {
          const all = open[e.version], max = 5;
          return (
            <article key={e.version} className="lp-news-entry">
              <header><span className={`lp-news-ver ${i === 0 ? 'new' : ''}`}>v{e.version}</span><time dateTime={e.date}>{dateFmt(e.date)}</time></header>
              <h3>{e.title[L]}</h3>
              <ul>{(all ? e.items : e.items.slice(0, max)).map((it, k) => <li key={k}>{it[L].replace(/^⚠ /, '')}</li>)}</ul>
              {e.items.length > max && <button className="lp-news-more" onClick={() => setOpen({ ...open, [e.version]: !all })}>{all ? t('land.news.less') : t('land.news.more', { n: e.items.length - max })}</button>}
            </article>
          );
        })}
      </div>
      {log && shown < log.length && <div className="lp-news-older"><button className="lp-ghost" onClick={() => setShown(shown + 3)}>{t('land.news.older')}</button></div>}
    </section>
  );
}

const DB_CARDS: [string, string, string][] = [
  ['🗂️', 'c1', '/cm-01-02/'], ['⭐', 'c2', '/cm-01-02/lists/wonderkids/'], ['🧙', 'c3', '/cm-01-02/lists/legends/'],
  ['🆓', 'c4', '/cm-01-02/lists/free-transfers-2002/'], ['📅', 'c5', '/2026-27/'], ['📖', 'c6', '/cm-01-02-guides/'],
];

/** Databasesiderne (statiske sider uden for appen) */
function Database() {
  return (
    <section id="database" className="lp-section lp-wrap lp-center">
      <span className="lp-kicker reveal">{t('land.db.kicker')}</span>
      <h2 className="reveal">{t('land.db.title')}</h2>
      <p className="lp-sub reveal">{t('land.db.sub')}</p>
      <div className="lp-grid">
        {DB_CARDS.map(([icon, k, href], i) => (
          <a key={k} href={href} className="lp-card lp-dbcard reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
            <div className="lp-card-icon">{icon}</div>
            <h3>{t(`land.db.${k}t`)} <span aria-hidden="true">→</span></h3>
            <p>{t(`land.db.${k}x`)}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Frame({ src, alt, className = '', onOpen, eager }: { src: string; alt: string; className?: string; onOpen?: (src: string, alt: string) => void; /** hero-billederne: LCP, så de hentes med det samme */ eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
  };
  const leave = () => { ref.current?.style.removeProperty('--rx'); ref.current?.style.removeProperty('--ry'); };
  return (
    <div ref={ref} className={`lp-frame ${className}`} onMouseMove={move} onMouseLeave={leave} onClick={() => onOpen?.(src, alt)} role={onOpen ? 'button' : undefined} tabIndex={onOpen ? 0 : undefined} onKeyDown={(e) => { if (e.key === 'Enter') onOpen?.(src, alt); }}>
      <div className="lp-frame-bar"><i /><i /><i /><span>CM Reborn</span></div>
      <img src={src} alt={alt} width="1600" height="1000" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
    </div>
  );
}

const TICKER = ['tick1', 'tick2', 'tick3', 'tick4', 'tick5', 'tick6', 'tick7', 'tick8'];
const FEATURES: [string, string][] = [
  ['⚽', 'engine'], ['🌍', 'players'], ['🔎', 'scouting'], ['🗂️', 'pages'], ['💸', 'transfers'],
  ['🧠', 'ai'], ['💾', 'authentic'], ['🤝', 'online'], ['📱', 'mobile'],
];
const SHOWCASE: { key: string; imgs: string[] }[] = [
  { key: 'matchday', imgs: ['classic-match', 'classic-report'] },
  { key: 'tactics', imgs: ['classic-tactics', 'classic-squad'] },
  { key: 'career', imgs: ['classic-news', 'classic-transfer'] },
];
/** Tallene bag projektet (målt i repoet: commits, linjer i src/**.ts(x), docs/ENGINE_PORT_PLAN.md, world-filerne, build-seo) */
const STATS: [number, string, string][] = [
  [36916, '', 'players'], [1373, '', 'clubs'], [81, '', 'leagues'], [10, '', 'langs'],
  [100000, '+', 'lines'], [600, '+', 'commits'], [1300, '+', 'funcs'], [17500, '+', 'pages'],
];

export function Landing({ onPlay, onLang, onDraft }: { onPlay: () => void; onLang: (l: Lang) => void; onDraft?: () => void }) {
  useReveal();
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [top, setTop] = useState<(RankRow & { ai?: boolean })[] | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [club, setClub] = useState('');
  const start = (db: 'original' | 'modern') => {
    const q = new URLSearchParams({ play: db });
    if (club) q.set('club', club);
    history.replaceState(null, '', `?${q}`);
    track('choose_season', { db, quick: !!club });
    onPlay();
  };
  const lang = getLang();
  const title = t('land.docTitle');
  useEffect(() => { document.title = title; }, [title]);
  useEffect(() => {
    // kun rigtige managere fra den globale rangliste (AI-udfyldningen er fjernet – ejerens ønske 2026-11-10)
    if (rankingAvailable()) fetchBoard('career').then((d) => setTop((d?.rows ?? []).slice(0, 8)));
    else setTop([]);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lang]);
  useEffect(() => {
    if (!lightbox) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [lightbox]);
  const switchLang = (l: Lang) => { setLang(l); onLang(l); };
  const open = (src: string, alt: string) => setLightbox({ src, alt });
  // billeder over målet indlæses undervejs og skubber det ned – ret efter, til sektionen står under menuen
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
    let tries = 0;
    const fix = () => {
      const top = el.getBoundingClientRect().top;
      if (Math.abs(top - 84) > 12 && tries++ < 4) { el.scrollIntoView({ behavior: tries > 2 ? 'instant' : 'smooth' }); setTimeout(fix, 700); }
    };
    setTimeout(fix, 900);
  };
  const Cta = ({ big, children }: { big?: boolean; children?: ReactNode }) => (
    <button className={`lp-cta ${big ? 'big' : ''}`} onClick={onPlay}>{children ?? t('land.play')} <span aria-hidden="true">→</span></button>
  );

  return (
    <div className="lp lp-retro">
      <div className="lp-aurora" aria-hidden="true"><i /><i /><i /></div>
      <header className={`lp-nav ${scrolled ? 'solid' : ''}`}>
        <div className="lp-wrap lp-nav-in">
          <div className="lp-brand"><img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width="28" height="28" /> <b>CM</b> <span>Reborn</span></div>
          <nav className="lp-links">
            <a onClick={() => go('features')}>{t('land.nav.features')}</a>
            <a className="opt2" onClick={() => go('screens')}>{t('land.nav.screens')}</a>
            <a className="opt2" onClick={() => go('news')}>{t('land.nav.news')}</a>
            <a className="opt1" onClick={() => go('ranking')}>{t('land.nav.ranking')}</a>
            <a href="?community=1">{t('land.nav.community')}</a>
            <a onClick={() => go('join')}>{t('land.nav.join')}</a>
            <a className="opt1" onClick={() => go('faq')}>{t('land.nav.faq')}</a>
            {onDraft && <a onClick={onDraft}>Draft</a>}
          </nav>
          <div className="lp-nav-right">
            <LangMenu value={lang} onChange={switchLang} />
            <button className="lp-cta small" onClick={onPlay}>{t('land.playShort')}</button>
          </div>
        </div>
      </header>

      <section className="lp-hero">
        <div className="lp-wrap lp-hero-in">
          <div className="lp-hero-text">
            <div className="lp-pill reveal"><span className="lp-live" /> {t('land.pill')}</div>
            <h1 className="reveal">{t('land.h1a')} <span className="lp-grad">{t('land.h1b')}</span></h1>
            <p className="lp-lead">{t('land.instant')}</p>
            <div className="lp-kickoff">
              <label>{t('cxs.selectTeam')}
                <select value={club} onChange={e => setClub(e.target.value)}>
                  <option value="">{t('land.chooseLater')}</option>
                  {['Ajax', 'Arsenal', 'Barcelona', 'Benfica', 'Brøndby', 'Galatasaray', 'Leeds', 'Liverpool', 'Man Utd', 'Porto', 'Real Madrid', 'Santos'].map(c =>
                    <option key={c} value={c}>{c === 'Man Utd' ? 'Manchester United' : c}</option>)}
                </select>
              </label>
              <div className="lp-hero-ctas">
                <button className="lp-cta" onClick={() => start('original')}>▶ {t('land.playShort')} 2001/02</button>
                <button className="lp-cta" onClick={() => start('modern')}>▶ {t('land.playShort')} 2026/27</button>
              </div>
              <div className="lp-other"><button onClick={onPlay}>{t('land.menu')}</button>
                <a href="/cm-01-02-career-ideas/">{t('land.ideas')} ↗</a></div>
            </div>
            <p className="lp-donate reveal"><span className="lp-heart" aria-hidden="true">♥</span> {t('sb.msg')} <a href={KOFI_URL} target="_blank" rel="noopener noreferrer">{t('sb.btn')} →</a></p>
            <ul className="lp-checks reveal">
              {['free', 'online', 'nodl', 'beta', 'lang'].map((k) => <li key={k}>✓ {t(`land.check.${k}`)}</li>)}
            </ul>
          </div>
          <div className="lp-hero-visual reveal">
            {/* det klassiske CM 01/02-udseende med den originale 2001/02-database */}
            <Frame src={img('classic-start')} alt={t('land.alt.start')} className="lp-hero-classic" onOpen={open} eager />
            <Frame src={img('classic-match')} alt={t('land.alt.match')} className="lp-hero-main" onOpen={open} eager />
            <div className="lp-float goal">⚽ {t('land.floatGoal')}</div>
            <div className="lp-float bid">💸 {t('land.floatBid')}</div>
          </div>
        </div>
      </section>

      <div className="lp-wrap lp-newsband reveal">
        <span className="lp-newsband-tag">{t('land.new.tag')}</span>
        <div><b>{t('land.new.title')}</b><p>{t('land.new.text')}</p></div>
        <span className="lp-newsband-free">{t('land.check.free')} · {t('land.check.online')}</span>
      </div>
      <section className="lp-wrap lp-nost-wrap">
        <div className="lp-nost">
          {[1, 2, 3].map((n) => <q key={n} className="reveal">{t(`land.nost.q${n}`)}</q>)}
        </div>
        <div className="lp-nost-cta reveal"><Cta big /></div>
      </section>

      <div className="lp-ticker" aria-hidden="true">
        <div className="lp-ticker-track">
          {[...TICKER, ...TICKER].map((k, i) => <span key={i}>{t(`land.${k}`)}</span>)}
        </div>
      </div>

      <section className="lp-stats lp-wrap">
        {STATS.map(([n, s, k]) => (
          <div key={k} className="lp-stat reveal"><b><Counter to={n} suffix={s} /></b><span>{t(`land.stat.${k}`)}</span></div>
        ))}
        <p className="lp-stats-note reveal">{t('land.statsNote')}</p>
      </section>

      <section className="lp-wrap lp-beta reveal">
        <div className="lp-beta-box">
          <span className="lp-beta-tag">BETA</span>
          <div><b>{t('land.beta.title')}</b><p>{t('land.beta.text')}</p></div>
          <a className="lp-ghost" href="?community=1">{t('land.beta.cta')}</a>
        </div>
      </section>

      {onDraft && (
        <section className="lp-section lp-wrap">
          <div className="lp-promo reveal">
            <div>
              <div className="lp-pill"><span className="lp-live" /> {t('land.promoPill')}</div>
              <h2>{t('land.promoTitle')}</h2>
              <p>{t('land.promoText')}</p>
              <button className="lp-cta" onClick={onDraft}>{t('land.promoCta')} <span aria-hidden="true">→</span></button>
            </div>
            <Frame src={img('draft-live')} alt={t('dl.shot.live')} onOpen={open} />
          </div>
        </section>
      )}

      <section id="features" className="lp-section lp-wrap">
        <h2 className="reveal">{t('land.featuresTitle')}</h2>
        <p className="lp-sub reveal">{t('land.featuresSub')}</p>
        <div className="lp-grid">
          {FEATURES.map(([icon, k], i) => (
            <div key={k} className="lp-card reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <div className="lp-card-icon">{icon}</div>
              <h3>{t(`land.f.${k}.title`)}</h3>
              <p>{t(`land.f.${k}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="screens" className="lp-section lp-wrap">
        <h2 className="reveal">{t('land.screensTitle')}</h2>
        <p className="lp-sub reveal">{t('land.screensSub')}</p>
        {SHOWCASE.map((s, i) => (
          <div key={s.key} className={`lp-show ${i % 2 ? 'flip' : ''}`}>
            <div className="lp-show-text reveal">
              <span className="lp-kicker">{t(`land.s.${s.key}.kicker`)}</span>
              <h3>{t(`land.s.${s.key}.title`)}</h3>
              <p>{t(`land.s.${s.key}.text`)}</p>
              <ul>{[1, 2, 3].map((n) => <li key={n}>{t(`land.s.${s.key}.b${n}`)}</li>)}</ul>
            </div>
            <div className="lp-show-visual reveal">
              <Frame src={img(s.imgs[0])} alt={t(`land.s.${s.key}.title`)} onOpen={open} />
              <Frame src={img(s.imgs[1])} alt={t(`land.s.${s.key}.title`)} className="lp-second" onOpen={open} />
            </div>
          </div>
        ))}
      </section>

      <News />

      <section id="ranking" className="lp-section lp-wrap lp-rank">
        <div className="lp-rank-text reveal">
          <span className="lp-kicker">{t('land.rankKicker')}</span>
          <h2>{t('land.rankTitle')}</h2>
          <p>{t('land.rankText')}</p>
          <Cta>{t('land.rankCta')}</Cta>
        </div>
        <div className="lp-rank-board reveal">
          <div className="lp-rank-head">🏆 {t('land.rankBoard')}</div>
          {top && top.length > 0 ? top.map((r, i) => (
            <div key={r.id} className="lp-rank-row"><b>{i + 1}</b><span><span className="lp-rank-name">{r.name}</span><small>{r.club} · {r.league}</small></span><em>{r.points}</em></div>
          )) : (
            <div className="lp-rank-empty">{t('land.rankEmpty')}</div>
          )}
        </div>
      </section>

      <Database />

      <section className="lp-section lp-wrap">
        <h2 className="reveal">{t('land.stepsTitle')}</h2>
        <div className="lp-steps">
          {[1, 2, 3].map((n) => (
            <div key={n} className="lp-step reveal" style={{ transitionDelay: `${n * 90}ms` }}>
              <span>{n}</span><h3>{t(`land.step${n}.title`)}</h3><p>{t(`land.step${n}.text`)}</p>
            </div>
          ))}
        </div>
      </section>

      <JoinForm />

      <section id="faq" className="lp-section lp-wrap lp-faq">
        <h2 className="reveal">{t('land.faqTitle')}</h2>
        {[6, 9, 1, 7, 8, 2, 3, 4, 5].map((n) => (
          <details key={n} className="reveal">
            <summary>{t(`land.q${n}`)}</summary>
            <p>{t(`land.a${n}`)}</p>
          </details>
        ))}
      </section>

      <section className="lp-final">
        <div className="lp-wrap reveal">
          <h2>{t('land.finalTitle')}</h2>
          <p>{t('land.finalText')}</p>
          <Cta big />
        </div>
      </section>

      <section className="lp-sb lp-wrap reveal">
        <h2>{t('sb.title')}</h2>
        <SupportBox full />
      </section>

      <div className="lp-support lp-wrap">
        <span>💛 {t('land.supportLine')}</span>
        <a className="link" href="?community=1">{t('land.community')}</a>
      </div>
      <footer className="lp-footer lp-wrap">
        <div>© {new Date().getFullYear()} CM Reborn · {t('land.footerData')}</div>
        <div className="lp-disclaimer">{t('land.disclaimer')}</div>
        <nav className="lp-footer-links">
          <a href="/cm-01-02/">{t('land.foot.db')}</a>
          <a href="/2026-27/">{t('land.foot.db26')}</a>
          <a href="/cm-01-02-guides/">{t('land.foot.guides')}</a>
          <a href="/faq/">{t('land.nav.faq')}</a>
        </nav>
        <div><ConsentLink /></div>
      </footer>

      {lightbox && (
        <div className="lp-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-label={lightbox.alt}>
          <img src={lightbox.src} alt={lightbox.alt} />
          <button className="lp-close" aria-label={t('common.close')}>×</button>
        </div>
      )}
    </div>
  );
}
