import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "@/components/site-nav";
import SignupForm from "@/components/signup-form";
import StructuredData from "@/components/structured-data";
import PickupCalculator from "@/components/pickup-calculator";
import ResourceLink from "@/components/resource-link";
import { getInsight, insights } from "@/lib/insights";
import { DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/lib/site";
import "../guides.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  const url = `${SITE_URL}/insights/${insight.slug}`;
  return {
    title: insight.title,
    description: insight.description,
    alternates: { canonical: `/insights/${insight.slug}` },
    openGraph: { title: insight.title, description: insight.description, url, type: "article", publishedTime: insight.published, modifiedTime: insight.updated, authors: [SITE_URL], images: [DEFAULT_SOCIAL_IMAGE] },
    twitter: { card: "summary_large_image", title: insight.title, description: insight.description, images: [DEFAULT_SOCIAL_IMAGE] },
  };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();
  const isGuide = Boolean(insight.download || insight.sourceNote || insight.slug === "contractor-returns-business");
  const url = `${SITE_URL}/insights/${insight.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      url,
      headline: insight.title,
      description: insight.description,
      image: DEFAULT_SOCIAL_IMAGE,
      datePublished: insight.published,
      dateModified: insight.updated ?? insight.published,
      author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Michael Scott Cohen", url: `${SITE_URL}/about` },
      publisher: { "@id": `${SITE_URL}/#person` },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${SITE_URL}/insights` },
        { "@type": "ListItem", position: 3, name: insight.title, item: url },
      ],
    },
  ];

  return (
    <>
      <SiteNav />
      <StructuredData data={schema} />
      <main className={`content-page article-page${isGuide ? " guide-page" : ""}`}>
        <article>
          <header className="content-shell content-hero article-hero">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/insights">Insights</Link></nav>
            <p className="content-kicker">{insight.eyebrow}</p>
            <h1>{insight.title}</h1>
            <p className="content-deck">{insight.lede}</p>
            <div className="content-meta"><Link href="/about" rel="author">By Michael Scott Cohen</Link><time dateTime={insight.published}>{insight.published}</time><span>{insight.readTime}</span></div>
            {isGuide && <nav className="guide-toc" aria-label="In this guide"><strong>In this guide</strong><ol>{insight.sections.map((section, i) => <li key={section.heading}><a href={`#section-${i + 1}`}>{section.heading}</a></li>)}</ol></nav>}
          </header>
          <div className="article-body content-shell">
            {insight.download && <div className="guide-tools"><p>{insight.download.intro ?? "Use this with your next brief or sample review. No signup required."}</p><ResourceLink href={insight.download.href} label={insight.download.label} resource={insight.download.id} /></div>}
            {insight.sections.map((section, i) => (
              <section className="guide-section" id={`section-${i + 1}`} key={section.heading}>
                <h2 id={section.anchor}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.anchor === "pickup-calculator" && <PickupCalculator />}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
                {section.table && <><p className="guide-table-hint">Swipe the table to see all columns.</p><div className="guide-table-wrap" role="region" aria-label={section.table.caption} tabIndex={0}><table className="guide-table"><caption>{section.table.caption}</caption><thead><tr>{section.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, c) => c === 0 ? <th key={c} scope="row">{cell}</th> : <td key={c}>{cell}</td>)}</tr>)}</tbody></table></div></>}
                {section.links?.map((link) => (
                  <p key={link.href}><a className="text-link" href={link.href}>{link.label} <span aria-hidden="true">↗</span></a></p>
                ))}
              </section>
            ))}
            {insight.slug==="how-to-find-your-first-ten-customers"&&<p><Link className="text-link" href="/tools/first-ten-customers">Plan your first ten calls and download your notes →</Link></p>}
            {insight.series === "would-you-build-it" && <aside className="guide-author" aria-label="About the series"><p><Link href="/about">Michael Scott Cohen</Link> co-founded Harper+Scott and Local Weather. In <Link href="/ideas">Would You Build It?</Link> he shares a business idea a day and how he’d test it with a first customer.</p></aside>}
            {insight.sourceNote && <aside className="guide-author" aria-label="About the author"><p><strong>Michael Scott Cohen</strong> is the co-founder of <Link href="/companies/harper-scott">Harper+Scott</Link>, acquired by BDA in September 2025, and the author of <Link href="/book">So You Want to Sell Branded Merch</Link>.</p><p>{insight.sourceNote} <Link href="/book-resources">Explore the book’s free reader resources.</Link></p><p><Link href="/media">Author biography and media resources →</Link></p></aside>}
            {insight.related && <section className="guide-related"><h2>Keep reading</h2><ul>{insight.related.map((slug) => { const related = getInsight(slug); return related ? <li key={slug}><Link href={`/insights/${slug}`}>{related.title}</Link></li> : null; })}</ul></section>}
          </div>
        </article>
        <section className="content-shell inline-cta">
          <div><p className="content-kicker">The Operator’s Note</p><h2>Get my next note on Sunday.</h2><p>I write about finding customers, building companies and deciding when to sell.</p></div>
          <SignupForm id={`article-${insight.slug}-email`} variant="button" label="Subscribe free" />
        </section>
      </main>
    </>
  );
}
