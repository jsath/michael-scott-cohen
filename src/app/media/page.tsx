import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import StructuredData from "@/components/structured-data";
import ResourceLink from "@/components/resource-link";
import { DEFAULT_SOCIAL_IMAGE, SHORT_BIO, SITE_URL } from "@/lib/site";
import { BOOK_AMAZON_URL } from "@/lib/book";
import "../insights/guides.css";

const title = "Entrepreneur and Podcast Guest | Media Resources";
const description = "Interview Michael Scott Cohen about finding a first customer and building two companies in different industries. Biography, photos and sources for podcast hosts.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/media" },
  openGraph: { title, description, url: `${SITE_URL}/media`, type: "website", images: [DEFAULT_SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [DEFAULT_SOCIAL_IMAGE] },
};

export default function MediaPage() {
  return <><SiteNav /><StructuredData data={{
    "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE_URL}/media#page`,
    url: `${SITE_URL}/media`, name: title, description,
    about: { "@id": `${SITE_URL}/#person` }, isPartOf: { "@id": `${SITE_URL}/#website` },
  }} /><main className="content-page article-page media-page">
    <header className="content-shell content-hero article-hero"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/about">About</Link></nav><p className="content-kicker">For editors and hosts</p><h1>Michael Scott Cohen</h1><p className="content-deck">Founder biography, photographs and interview topics on starting, operating and selling companies.</p></header>
    <div className="article-body content-shell">
      <section><h2>Short biography</h2><p>{SHORT_BIO} BDA acquired Harper+Scott in 2025. Blue Monkey Beverage acquired Local Weather in 2026. Michael shares a daily business idea in <Link href="/ideas">Would You Build It?</Link> and publishes The Operator’s Note every Sunday.</p><ResourceLink href="/downloads/media/michael-scott-cohen-biography.txt" label="Download the biography and book notes" resource="author-biography" /></section>
      <section><h2>Background</h2><p>Michael co-founded Harper+Scott with Jon Alagem in 2014. The two were named Counselor’s 2023 Distributor Entrepreneurs of the Year by ASI. Read the history of <Link href="/companies/harper-scott">Harper+Scott</Link> and the acquisition of <Link href="/companies/local-weather">Local Weather</Link>.</p><p>His book covers the practical work of merchandise sales: understanding the assignment, choosing products, building proposals, pricing an order, delivering the work, and earning the next opportunity. The companion resources include worksheets and AI prompts.</p><p><a className="text-link" href={BOOK_AMAZON_URL}>Available now — buy on Amazon →</a></p><p><Link className="text-link" href="/book">Explore the book →</Link></p></section>
      <section><h2>Two conversations for a founder podcast</h2>
        <p><strong>What changes when you sell a different kind of company?</strong> BDA acquired <Link href="/companies/harper-scott">Harper+Scott</Link>, a merchandise business, in 2025. Blue Monkey Beverage acquired <Link href="/companies/local-weather">Local Weather</Link>, a sports drink brand, in 2026. Ask Michael how he’d compare a corporate buyer who orders once a year with someone who could buy a second drink tomorrow. <Link href="/insights/how-to-keep-running-your-business-while-selling-it">Read his guide to running a company during a sale.</Link></p>
        <p><strong>Can a listener get a first customer this weekend?</strong> Pick one of <Link href="/insights/business-ideas-to-test-on-a-small-budget">three low-budget ideas</Link> and make the case for or against it on air. Start with <Link href="/insights/contractor-returns-business">returning leftover materials for a contractor</Link>. How much would have to go back to make the trip worthwhile?</p>
      </section>
      <section><h2>Portrait and cover</h2><div className="media-assets">
        <figure><Image src="/images/michael-hero-latest.jpg" width={971} height={1280} alt="Michael Scott Cohen" sizes="(max-width: 650px) 100vw, 360px" /><figcaption><ResourceLink href="/images/michael-hero-latest.jpg" label="Download website portrait" resource="author-portrait" /></figcaption></figure>
        <figure><Image src="/images/book/cover.webp" width={1008} height={1440} alt="Cover of So You Want to Sell Branded Merch by Michael Scott Cohen" sizes="(max-width: 650px) 100vw, 360px" /><figcaption><ResourceLink href="/images/book/cover.webp" label="Download the book cover" resource="book-cover" /></figcaption></figure>
      </div><p>Caption: Michael Scott Cohen, co-founder of Harper+Scott and Local Weather and author of <em>So You Want to Sell Branded Merch</em>. Please confirm any required photography credit before publication.</p></section>
      <section><h2>Interview topics</h2><ul><li><Link href="/insights/how-to-find-your-first-ten-customers">How to find your first ten customers</Link> when the person using the product and the person paying for it are different.</li><li>What changes when you build a sports drink after building a merchandise company.</li><li>How to tell whether a company could run without its founder.</li><li>Where to try AI first and how to measure the time spent checking its work.</li><li>Why asking better questions changes a product recommendation.</li><li>How packaging, delivery, and follow-through shape the recipient’s experience.</li><li>Practical uses of AI in sales preparation, with human judgment and verification.</li></ul></section>
      <section><h2>Writing</h2><p><Link href="/newsletter">Read The Operator’s Note</Link>, Michael’s free Sunday newsletter.</p></section>
      <section><h2>Recent buyer guides</h2><ul><li><Link href="/insights/who-can-build-a-company-merch-store">Who Can Build and Run a Company Merch Store?</Link></li><li><Link href="/insights/how-to-choose-branded-merchandise-company">How to Choose a Branded Merchandise Company</Link></li><li><Link href="/insights/what-makes-branded-merchandise-high-quality">What Makes Branded Merchandise High Quality?</Link></li><li><Link href="/insights/luxury-corporate-gifting">Luxury Corporate Gifting</Link></li></ul></section>
      <section><h2>Public sources</h2><ul className="source-list"><li><a href="https://members.asicentral.com/news/web-exclusive/july-2023/distributor-entrepreneurs-of-the-year-2023-jon-alagem-michael-scott-cohen-harper-plus-scott/">ASI: 2023 Distributor Entrepreneurs of the Year</a></li><li><a href="https://members.asicentral.com/news/industry-news/september-2025/bda-acquires-harper-plus-scott/">ASI: BDA acquires Harper+Scott</a></li></ul><p>Official personal website: <Link href="/">michaelscottcohen.com</Link>. Company background: <Link href="/companies/harper-scott">Harper+Scott public record</Link>.</p></section>
    </div>
  </main></>;
}
