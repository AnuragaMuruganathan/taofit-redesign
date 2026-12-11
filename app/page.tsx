import Pic from "@/components/Pic";
import SiteHeader from "@/components/SiteHeader";
import Disciplines from "@/components/Disciplines";
import Reviews from "@/components/Reviews";
import DepthStage from "@/components/DepthStage";
import PathsDeck from "@/components/PathsDeck";
import Faq from "@/components/Faq";
import ContactForm from "@/components/ContactForm";
import Motion from "@/components/Motion";
import FooterHeight from "@/components/FooterHeight";
import { Arrow, Facebook, Instagram, MapPin, WhatsApp, YinYang, Youtube } from "@/components/Icons";
import {
  CERTS,
  CLASSES,
  CLASS_INCLUDES,
  FLOW,
  NAV,
  PILLARS,
  PRACTICES,
  PRACTICE_GAINS,
  RETREAT_INCLUDES,
  SCHEDULE,
  SOCIAL,
  STAGE_ENERGY,
  STAGE_INTENT,
  STAY,
  TITLES,
  wa,
} from "@/lib/content";

const BOOK = wa("Hello Lucas, I would like to book the next retreat in Bali (December 13 – 19).");

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section id="home" className="sec frame hero" aria-label="Qi Gong, Yi Quan and Kung Fu in Bali">
          <div className="hero__media">
            <Pic name="hero" widths={[768, 1280, 1440, 1920]} alt="Lucas Galliot practising Yi Quan in a Bali rice field" priority position="30% 50%" sizes="(max-width: 1023px) calc((100vh - 64px) * 1.5), 100vw" />
          </div>
          <div className="hero__shade" />
          <div className="hero__copy">
            <h1 className="h1">
              <span className="hero__line"><span>Qi Gong, Yi Quan</span></span>
              <span className="hero__line"><span>&amp; Kung Fu in Bali</span></span>
            </h1>
            <p className="hero__lead" data-hero-fade>
              Train with Lucas Galliot, 2x European Champion in Kung Fu &amp; Tai Chi.
            </p>
            <p className="hero__text" data-hero-fade>
              Structural alignment, a calmer nervous system and real internal strength, through immersive retreats and precise private training.
            </p>
            <div className="btns" data-hero-fade>
              <a href="#retreat" className="btn btn--pink">
                Join a retreat <Arrow />
              </a>
              <a href="#classes" className="btn btn--ghost">
                Private training
              </a>
            </div>
          </div>
        </section>

        {/* ── Depth stage: intention ───────────────────────── */}
        <DepthStage tone="yang" lines={["Where intention goes,", "energy", "flows"]} shots={STAGE_INTENT} />

        {/* ── Method ───────────────────────────────────────── */}
        <section id="method" className="sec frame yang" aria-labelledby="method-h">
          <div className="lat method">
            <div className="panel method__text">
              <h2 id="method-h" className="h2" data-r>
                Calm and <em>challenge</em>, at the same time
              </h2>
              <p className="body" data-r>
                Traditional martial arts joined with meditation, breathing and mental training, for any age and any level of fitness.
              </p>
              <ul className="pillars">
                {PILLARS.map((p) => (
                  <li key={p.title} data-r>
                    <YinYang className="pillars__icon" />
                    <div>
                      <h3 className="h3">{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn btn--ink" data-r>
                Talk to Lucas <Arrow />
              </a>
            </div>
            <figure className="tile method__a">
              <Pic name="teacher" widths={[560, 960]} alt="Lucas Galliot correcting a student’s Qi Gong posture" sizes="(min-width: 1024px) calc((100vh - 72px) * 0.74), 55vw" position="50% 30%" />
            </figure>
            <figure className="tile method__b">
              <Pic name="shili" widths={[560, 900]} alt="Shi Li slow-power practice in an open-air studio in Bali" sizes="(min-width: 1024px) calc((100vh - 72px) * 0.74), 55vw" position="50% 40%" />
            </figure>
          </div>
        </section>

        {/* ── About Lucas ──────────────────────────────────── */}
        <section id="about" className="sec frame yin" aria-labelledby="about-h">
          <div className="lat about">
            <figure className="tile about__media">
              <Pic name="lucas" widths={[560, 1000]} alt="Lucas Galliot, founder and head coach of Taofitcoaching" sizes="(min-width: 1024px) calc((100vh - 72px) * 1.02), 125vw" position="50% 30%" />
            </figure>
            <div className="panel panel--ink about__text">
              <h2 id="about-h" className="h2" data-r>
                Lucas Galliot
              </h2>
              <p className="lead" data-r>
                Founder &amp; head coach, practising since the age of 13.
              </p>
              <p className="body" data-r>
                Trained in Paris under Master Ilias Calimintzos and in Beijing under Grand Master Cui Rui Bin. Coach to athletes, artists and teams, from Desa Seni to corporate programmes for Nike, Dior and Cartier.
              </p>
              <ul className="ledger" data-r>
                {TITLES.map((t) => (
                  <li key={t.t}>
                    <span>{t.t}</span>
                    <span className="ledger__y">{t.y}</span>
                  </li>
                ))}
              </ul>
              <div className="about__foot" data-r>
                <ul className="certs" aria-label="Certifications">
                  {CERTS.map((c) => (
                    <li key={c.name} style={{ ["--r" as string]: c.r } as React.CSSProperties}>
                      <Pic name={c.name} alt={c.alt} fit="contain" />
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="btn btn--pink">
                  Train with Lucas <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Disciplines ──────────────────────────────────── */}
        <section id="disciplines" className="sec frame yang" aria-label="Yi Quan, Qi Gong and Kung Fu Wu Shu">
          <Disciplines />
        </section>

        {/* ── Depth stage: energy ───────────────────────────── */}
        <DepthStage tone="yin" lines={["Fill up", "your energy", "today"]} shots={STAGE_ENERGY} />

        {/* ── Retreat ──────────────────────────────────────── */}
        <section id="retreat" className="sec frame yin" aria-labelledby="retreat-h">
          <div className="lat retreat">
            <div className="panel panel--ink retreat__text">
              <h2 id="retreat-h" className="h2" data-r>
                Qi Gong retreat in Bali
              </h2>
              <p className="body" data-r>
                A deeply personal path of standing meditation, slow movement, natural breath and nervous system reset, limited to five guests in Canggu.
              </p>
              <div className="dates" data-r>
                <p className="dates__when">December 13 → 19, 2026</p>
                <p className="dates__left">Only 3 places left for the next retreat</p>
              </div>
              <ul className="ticks ticks--light" data-r>
                {RETREAT_INCLUDES.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="btns" data-r>
                <a href={BOOK} target="_blank" rel="noopener" className="btn btn--pink">
                  Book your retreat <Arrow />
                </a>
                <a href="#paths" className="btn btn--ghost">
                  Compare retreats
                </a>
              </div>
            </div>
            {FLOW.map((f) => (
              <figure key={f.title} className="tile retreat__step">
                <Pic name={f.img} widths={[480, 800]} alt={f.alt} sizes="(min-width: 1024px) calc((100vh - 72px) * 0.88), 100vw" position={f.pos} />
                <figcaption className="cap">
                  <h3 className="h3">{f.title}</h3>
                  <ul>
                    {f.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Retreat paths: 3D card deck ───────────────────── */}
        <PathsDeck />

        {/* ── Core practices ───────────────────────────────── */}
        <section id="practices" className="sec frame yin" aria-labelledby="practices-h">
          <div className="lat practices">
            <div className="panel panel--ink practices__text">
              <h2 id="practices-h" className="h2" data-r>
                The Yang Sheng Qi Gong foundation
              </h2>
              <p className="body" data-r>
                Ancient Chinese internal arts refined by modern movement science. You train not only the body, but perception itself.
              </p>
              <ul className="ticks ticks--light" data-r>
                {PRACTICE_GAINS.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="quote-line" data-r>
                Simple in appearance, this is where real transformation begins.
              </p>
              <a href={BOOK} target="_blank" rel="noopener" className="btn btn--pink" data-r>
                Book your retreat <Arrow />
              </a>
            </div>
            {PRACTICES.map((p, k) => (
              <figure key={p.title} className={`tile practices__${k === 0 ? "main" : k === 1 ? "top" : "bottom"}`}>
                <Pic name={p.img} widths={k === 1 ? [480, 746] : [480, 800]} alt={p.alt} sizes={k === 0 ? "(min-width: 1024px) calc((100vh - 72px) * 0.88), 100vw" : "(min-width: 1024px) 36vw, (max-width: 640px) 100vw, 55vw"} position="50% 35%" />
                <figcaption className="cap">
                  <h3 className="h3">
                    {p.title} {p.sub !== "Breath" && <em>({p.sub})</em>}
                  </h3>
                  <p>{p.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Schedule ─────────────────────────────────────── */}
        <section id="schedule" className="sec frame yang" aria-labelledby="schedule-h">
          <div className="lat schedule">
            <figure className="tile schedule__wide">
              <Pic name="day-pavilion" widths={[800, 1400]} alt="Standing practice in the bamboo pavilion" sizes="(min-width: 1024px) 58vw, 100vw" position="50% 45%" />
            </figure>
            <figure className="tile schedule__s1">
              <Pic name="day-group" widths={[480, 800]} alt="Group morning practice in the bamboo pavilion" sizes="(min-width: 1024px) 20vw, 50vw" position="50% 40%" />
            </figure>
            <figure className="tile schedule__s2">
              <Pic name="day-reset" widths={[480, 800]} alt="Guided nervous system reset lying on the studio floor" sizes="(min-width: 1024px) calc((100vh - 72px) * 0.53), 50vw" />
            </figure>
            <figure className="tile schedule__s3">
              <Pic name="day-beach" widths={[480, 800]} alt="Martial arts training on the beach in Canggu" sizes="(min-width: 1024px) 22vw, 100vw" position="50% 55%" />
            </figure>
            <div className="panel schedule__text">
              <h2 id="schedule-h" className="h2" data-r>
                Your retreat days
              </h2>
              <ol className="timeline">
                {SCHEDULE.map((s) => (
                  <li key={s.when} data-r>
                    <h3 className="h3">{s.when}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Stay & recovery ──────────────────────────────── */}
        <section id="stay" className="sec frame yin" aria-labelledby="stay-h">
          <div className="lat stay">
            <div className="panel panel--pink stay__head">
              <h2 id="stay-h" className="h2" data-r>
                Premium stay &amp; recovery
              </h2>
              <p className="body" data-r>
                Fully guided, fully supported. Every place is chosen for focused practice and deep regeneration.
              </p>
              <a href="#paths" className="link" data-r>
                See what each retreat includes <Arrow />
              </a>
            </div>
            {STAY.map((s) => (
              <figure key={s.key} className={`tile stay__${s.key}`}>
                <Pic name={s.img} widths={s.w} alt={s.alt} sizes={s.key === "suom" ? "(min-width: 1024px) calc((100vh - 72px) * 1.1), 100vw" : "(min-width: 1024px) 27vw, 55vw"} position="50% 50%" />
                <figcaption className="cap">
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* ── Classes ──────────────────────────────────────── */}
        <section id="classes" className="sec frame yang" aria-labelledby="classes-h">
          <div className="lat classes">
            <figure className="tile classes__media">
              <Pic name="class-daily" widths={[640, 1000]} alt="Daily Qi Gong training with Lucas in the garden studio" sizes="(min-width: 1024px) calc((100vh - 72px) * 0.88), 100vw" position="50% 40%" />
            </figure>
            <div className="panel classes__head">
              <h2 id="classes-h" className="h2" data-r>
                Private &amp; online classes
              </h2>
              <p className="body" data-r>
                In the Berawa studio from January to July, online all year. Beginner or advanced, every plan is built around your goals.
              </p>
              <ul className="chips" data-r>
                {CLASS_INCLUDES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <a href={SOCIAL.maps} target="_blank" rel="noopener" className="link" data-r>
                <MapPin /> Yi Quan &amp; Qi Gong Center, Berawa, Canggu
              </a>
            </div>
            {CLASSES.map((c) => (
              <div key={c.name} className="panel price">
                <h3 className="h3" data-r>
                  {c.name}
                </h3>
                <p className="price__text" data-r>
                  {c.text}
                </p>
                <dl className="price__rows" data-r>
                  {c.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href={wa(c.msg)} target="_blank" rel="noopener" className="btn btn--ink" data-r>
                  Register <Arrow />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ── Reviews ──────────────────────────────────────── */}
        <Reviews />

        {/* ── FAQ ──────────────────────────────────────────── */}
        <section id="faq" className="sec frame yang" aria-labelledby="faq-h">
          <div className="lat faq">
            <div className="panel faq__panel">
              <h2 id="faq-h" className="h2" data-r>
                Before you come
              </h2>
              <Faq />
              <div className="faq__more" data-r>
                <p>Another question?</p>
                <a href={wa("Hello Lucas, I have a question about the retreat.")} target="_blank" rel="noopener" className="btn btn--ink">
                  <WhatsApp /> Ask Lucas
                </a>
              </div>
            </div>
            <figure className="tile faq__media">
              <Pic name="faq" widths={[560, 960]} alt="Lucas guiding a student’s internal alignment during a private retreat" sizes="(min-width: 1024px) 44vw, 100vw" position="50% 30%" />
            </figure>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────── */}
        <section id="contact" className="sec frame yin contact" aria-labelledby="contact-h">
          <div className="lat contact__lat">
            <figure className="tile contact__media">
              <Pic name="lucas-heart" widths={[640, 1200]} alt="Lucas Galliot making a heart with his hands" sizes="(min-width: 1024px) calc((100vh - 200px) * 1.65), 200vw" position="45% 40%" />
            </figure>
            <div className="panel panel--ink contact__panel">
              <div className="contact__intro">
                <h2 id="contact-h" className="h2" data-r>
                  Is Taofitcoaching right for you?
                </h2>
                <p className="body" data-r>
                  Message Lucas for a free chat today. He replies personally.
                </p>
                <a href={wa("Hello Lucas, I would like a free chat about training with you.")} target="_blank" rel="noopener" className="link link--light" data-r>
                  <WhatsApp /> +33 6 63 91 93 62
                </a>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="ftr">
        <div className="ftr__in">
          <a href="#home" className="brand brand--light" aria-label="Taofitcoaching, back to top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo-96.webp" srcSet="/img/logo-96.webp 1x, /img/logo-192.webp 2x" width={44} height={44} alt="" className="brand__seal" loading="lazy" />
            <span className="brand__name" translate="no">
              Taofitcoaching
            </span>
          </a>
          <nav className="ftr__nav" aria-label="Footer">
            {NAV.filter((n) => n.id !== "home").map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="ftr__social">
            <a href={SOCIAL.instagram} target="_blank" rel="noopener" aria-label="Instagram">
              <Instagram />
            </a>
            <a href={SOCIAL.youtube} target="_blank" rel="noopener" aria-label="YouTube">
              <Youtube />
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener" aria-label="Facebook">
              <Facebook />
            </a>
          </div>
        </div>
        <p className="ftr__copy">© {new Date().getFullYear()} Taofitcoaching. Holistic fitness in Canggu, Bali.</p>
      </footer>
      <Motion />
      <FooterHeight />
    </>
  );
}
