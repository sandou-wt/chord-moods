import { T } from "@/lib/i18n";

export function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Breadcrumbs({ items, label = "Breadcrumb" }) {
  return (
    <nav className="crumbs" aria-label={label}>
      {items.map((it, i) => (
        <span key={`${it.name}-${i}`}>
          {i > 0 && <span aria-hidden="true"> › </span>}
          {it.href ? <a href={it.href}>{it.name}</a> : <span>{it.name}</span>}
        </span>
      ))}
    </nav>
  );
}

export function SeoIntro({ children }) {
  return <p className="seo-intro">{children}</p>;
}

export function FaqList({ lang, keyword, items }) {
  const t = T[lang];
  return (
    <section className="faq" aria-labelledby="faq-h">
      <h2 id="faq-h">{t.faqTitle(keyword)}</h2>
      {items.map((x) => (
        <details key={x.q}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </section>
  );
}

export function RelatedList({ lang, items }) {
  const t = T[lang];
  return (
    <section className="related" aria-labelledby="rel-h">
      <h2 id="rel-h">{t.relatedTitle}</h2>
      <ul>
        {items.map((p) => (
          <li key={p.id}>
            <a href={p.href}>
              <span className="rel-name">{p.name}</span>
              <span className="rel-nums">{p.nums}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
