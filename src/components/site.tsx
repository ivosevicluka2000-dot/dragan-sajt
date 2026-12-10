import { content, contact, type Locale } from "@/lib/content";
import Image from "next/image";
import { Hero } from "./hero";
import { BrandLogo } from "./brand-logo";

const galleryImages = [
  "pregled-planova",
  "koordinacija-tima",
  "izgradnja",
  "tehnicki-crtezi",
  "oplata-i-armatura",
  "betonski-enterijer",
] as const;
const number = (index: number) => String(index + 1).padStart(2, "0");

function GalleryImage({ caption, index }: { caption: string; index: number }) {
  return <figure>
    <Image className="ct-gallery-image" src={`/construction/${galleryImages[index]}.webp`} alt="" fill sizes={index < 2 ? "(max-width: 800px) 100vw, 43vw" : "(max-width: 800px) 50vw, 22vw"} />
    <figcaption><span>{number(index)}</span>{caption}</figcaption>
  </figure>;
}

export function Site({ locale }: { locale: Locale }) {
  const t = content[locale];
  return <main className="ct-cinematic ct-theme-consulting">
    <a className="skip-link" href="#pristup">{t.nav.skip}</a>
    <Hero locale={locale} hero={t.hero} nav={t.nav} action={t.action} />
    <section className="ct-facts" aria-label={t.factsLabel}>
      {t.facts.map((fact) => <div key={fact.title}><strong>{fact.title}</strong><span>{fact.detail}</span></div>)}
    </section>
    <section className="ct-statement" id="pristup" tabIndex={-1}>
      <p className="ct-eyebrow">{t.statement.kicker}</p>
      <h2>{t.statement.title.map((line) => <span key={line}>{line}</span>)}</h2>
      <p className="ct-statement-body">{t.statement.body}</p>
    </section>
    <section className="ct-founder" id="osnivac">
      <div className="ct-founder-image-wrap">
        <Image src="/founder/dragan.jpg" alt={t.founder.imageAlt} fill sizes="(max-width: 800px) 100vw, 42vw" />
      </div>
      <div className="ct-founder-copy">
        <p className="ct-eyebrow">{t.founder.kicker}</p>
        <h2>{t.founder.title}</h2>
        <p>{t.founder.body}</p>
        <p className="ct-founder-signature">{t.founder.signature}</p>
      </div>
    </section>
    <section className="ct-gallery-lead">
      <header><p className="ct-eyebrow">{t.gallery.kicker}</p><h2>{t.gallery.title}</h2></header>
      <div>{t.gallery.captions.slice(0, 2).map((caption, index) => <GalleryImage key={caption} caption={caption} index={index} />)}</div>
    </section>
    <section className="ct-services" id="usluge">
      <div className="ct-section-title"><p className="ct-eyebrow">{t.services.kicker}</p><h2>{t.services.title}</h2></div>
      <ol>{t.services.items.map((service, index) => <li key={service.title}><span>{number(index)}</span><h3>{service.title}</h3><p>{service.detail}</p></li>)}</ol>
    </section>
    <section className="ct-process" id="proces">
      <div className="ct-process-intro"><p className="ct-eyebrow">{t.process.kicker}</p><h2>{t.process.title}</h2><p>{t.process.body}</p></div>
      <ol>{t.process.steps.map((step, index) => <li key={step.title}><span>{number(index)}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></li>)}</ol>
    </section>
    <section className="ct-feature">
      <div><p className="ct-eyebrow">{t.feature.kicker}</p><h2>{t.feature.title}</h2><p className="ct-feature-body">{t.feature.body}</p></div>
      <ul>{t.feature.points.map((point, index) => <li key={point}><span>{number(index)}</span>{point}</li>)}</ul>
    </section>
    <section className="ct-gallery-more" aria-label={t.gallery.label}>
      {t.gallery.captions.slice(2).map((caption, index) => <GalleryImage key={caption} caption={caption} index={index + 2} />)}
    </section>
    <section className="ct-quote-block"><div className="ct-quote-mark" aria-hidden="true">“</div><blockquote>{t.quote.text}</blockquote><p>{t.quote.by}</p></section>
    <section className="ct-faq">
      <div><p className="ct-eyebrow">{t.faq.kicker}</p><h2>{t.faq.title}</h2></div>
      <div className="ct-faq-list">{t.faq.items.map((faq, index) => <details key={faq.question} open={index === 0}><summary><span>{faq.question}</span><i aria-hidden="true">+</i></summary><p>{faq.answer}</p></details>)}</div>
    </section>
    <section className="ct-contact" id="kontakt">
      <p className="ct-eyebrow">{t.contact.location}</p><h2>{t.contact.title}</h2>
      <form className="ct-contact-form" action={`https://formsubmit.co/${contact.email}`} method="post">
        <input type="hidden" name="_subject" value="DJC Projects — novi upit sa sajta" />
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />
        <label>
          {t.contact.form.name}
          <input name="name" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          {t.contact.form.email}
          <input type="email" name="email" autoComplete="email" maxLength={254} required />
        </label>
        <label className="ct-contact-message">
          {t.contact.form.message}
          <textarea name="message" rows={5} maxLength={4000} required />
        </label>
        <button type="submit">{t.contact.form.submit}</button>
      </form>
      <div className="ct-contact-meta"><p>{t.contact.address}</p><p><a href={`mailto:${contact.email}`}>{contact.email}</a></p><p><a href={`tel:${contact.phoneHref}`}>{contact.phone}</a></p></div>
    </section>
    <footer className="ct-footer"><BrandLogo placement="footer" /><p>{t.footer}</p><a href="#top">{t.nav.top} ↑</a></footer>
  </main>;
}
