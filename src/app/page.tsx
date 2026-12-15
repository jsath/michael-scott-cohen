import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SignupForm from "@/components/signup-form";
import VideoFacade from "@/components/video-facade";
import { companies, featuredIn, linkedInPosts, press, profile, proof, socials, watch } from "@/lib/content";
import { insights } from "@/lib/insights";
import { BOOK_AMAZON_URL } from "@/lib/book";

const Arrow = () => <span aria-hidden="true">↗</span>;
const Shell = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`shell ${className}`}>{children}</div>;


export default function Home() {
  return <>
    <SiteNav />
    <main>
      <header id="top" className="hero">
        <Shell className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Michael Scott Cohen</p>
            <h1>Serial entrepreneur <em>and operator.</em></h1>
            <p className="intro">{profile.intro}</p>
            <p>When someone tells me about a business they want to start, I have two questions. Who would you call first? What would you make on that first sale?</p>
            <div className="hero-resources" aria-label="Founder resources">
              <Link href="/ideas">Browse my daily business ideas <Arrow /></Link>
              <Link href="/tools">Explore my founder tools <Arrow /></Link>
              <Link href="/tools/start-with-500">How I’d start with $500 <Arrow /></Link>
              <Link href="/insights/how-to-find-your-first-ten-customers">Find your first ten customers <Arrow /></Link>
              <Link href="/book-resources#calculator">Free merch pricing calculator <Arrow /></Link>
            </div>
            <div className="hero-signup" aria-labelledby="signup-title">
              <div className="signup-intro">
                <p className="kicker">The Operator’s Note</p>
                <h2 id="signup-title">What I’d do on Monday.</h2>
                <p>Every Sunday I write about finding customers, building companies and deciding when to sell.</p>
              </div>
              <SignupForm id="hero-email" />
              <small>Free. Free every Sunday. Unsubscribe anytime.</small>
              <Link className="hero-issues-link" href="/newsletter#selected-issues">Read selected issues <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className="hero-rail">
            <figure className="hero-portrait">
              <div className="hero-portrait-frame">
                <Image
                  src="/images/michael-hero-latest.jpg"
                  alt="Michael Scott Cohen"
                  width={1092}
                  height={1440}
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 800px) calc(100vw - 32px), 390px"
                />
              </div>
            </figure>
            <div className="featured-in" aria-label="Featured in">
              <span>Featured in</span>
              {featuredIn.map((item) => <a key={item.publication} href={item.href} target="_blank" rel="noopener noreferrer">{item.publication} <Arrow /></a>)}
            </div>
            <div className="hero-socials" aria-label="Michael's social profiles">
              <span>Follow</span>
              {socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">{social.label} <Arrow /></a>)}
            </div>
          </div>
        </Shell>
      </header>

      <section className="proof-strip" aria-label="Career milestones">
        <Shell>
          {proof.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <div>
                <h2><a href={item.href}>{item.label} <Arrow /></a></h2>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </Shell>
      </section>

      <section className="receipts" aria-labelledby="company-receipts"><Shell>
        <div className="receipts-head"><p className="kicker">Companies I’ve built or invested in</p><h2 id="company-receipts">From merchandise to sports drinks to AI.</h2></div>
        <div className="receipt-grid">{companies.map((company) => <article key={company.name}><p>{company.category}</p><h3><Link href={company.href}>{company.name}</Link></h3><p>{company.detail}</p></article>)}</div>
      </Shell></section>

      <section className="section home-insights"><Shell>
        <div className="section-head"><p className="kicker">Tools for founders</p><h2>Pick a decision you’re facing.</h2></div>
        <div className="press-grid">
          <Link href="/tools/test-an-idea"><span>Starting out</span><h3>Will anyone pay for this idea?</h3><span>Plan the first test →</span></Link>
          <Link href="/tools/where-to-use-ai"><span>Running a team</span><h3>Does AI save time once someone checks the work?</h3><span>Run the numbers →</span></Link>
          <Link href="/tools/ready-to-sell"><span>Thinking about selling</span><h3>Could the company run without you?</h3><span>Find the next handoff →</span></Link>
        </div>
        <p className="home-insights-all"><Link href="/tools">See all founder tools →</Link></p>
        <p>Reading <Link href="/book"><em>So You Want to Sell Branded Merch</em></Link>? <Link href="/book-resources">Get the free book resources →</Link> &nbsp; <a href={BOOK_AMAZON_URL}>Buy on Amazon →</a></p>
      </Shell></section>

      <section id="watch" className="section watch-section">
        <Shell>
          <div className="section-head"><p className="kicker">Watch Michael</p><h2>Recent conversations and short videos.</h2></div>
          <div className="video-grid">
            {watch.filter((item) => "embed" in item).map((item) => <article className="video-card" key={item.href}>
              <VideoFacade embed={item.embed} platform={item.platform} title={item.title} />
              <div className="card-copy"><p className="platform">{item.platform}</p><h3>{item.title}</h3><p>{item.detail}</p><a href={item.href} target="_blank" rel="noopener noreferrer">Watch original <Arrow /></a></div>
            </article>)}
          </div>
          <div className="short-grid">
            {watch.slice(2).map((item) => <a className="short-card" href={item.href} target="_blank" rel="noopener noreferrer" key={item.href}><span className="play" aria-hidden="true">▶</span><div><p className="platform">{item.platform}</p><h3>{item.title}</h3><span>{item.detail} <Arrow /></span></div></a>)}
          </div>
          <div className="context-cta"><div><p className="kicker">Prefer email?</p><h2>Get Michael’s next note.</h2></div><SignupForm id="context-email" variant="button" label="Get the next note" /></div>
        </Shell>
      </section>

      <section className="section home-insights">
        <Shell>
          <div className="section-head"><p className="kicker">Inside the work</p><h2>Practical ideas for founders and operators.</h2></div>
          <div className="press-grid">
            {insights.filter(item => item.slug !== "contractor-returns-business").slice(0, 3).map((insight) => <Link href={`/insights/${insight.slug}`} key={insight.slug}><span>{insight.eyebrow}</span><h3>{insight.title}</h3><span>Read insight <Arrow /></span></Link>)}
          </div>
          <p className="home-insights-all"><Link href="/insights">Explore all insights <Arrow /></Link></p>
        </Shell>
      </section>

      <section id="read" className="section read-section">
        <Shell>
          <div className="section-head"><p className="kicker">Read Michael</p><h2>Selected posts from LinkedIn.</h2></div>
          <div className="post-list">{linkedInPosts.map((post, index) => <a href={post.href} target="_blank" rel="noopener noreferrer" key={post.href}><span className="post-number">0{index + 1}</span><blockquote>“{post.excerpt}”</blockquote><span className="post-link">Read on LinkedIn <Arrow /></span></a>)}</div>
        </Shell>
      </section>

      <section id="follow" className="section follow-section">
        <Shell>
          <div className="section-head"><p className="kicker">Follow Michael</p><h2>Pick your feed.</h2></div>
          <div className="channel-grid">{socials.map((social) => <a href={social.href} target="_blank" rel="noopener noreferrer" key={social.label}><span>{social.label}</span><strong>{social.handle}</strong><Arrow /></a>)}</div>
        </Shell>
      </section>

      <section className="section press-section">
        <Shell>
          <div className="section-head compact"><p className="kicker">Selected press</p><h2>Coverage and interviews.</h2></div>
          <div className="press-grid">{press.map((item) => <a href={item.href} target="_blank" rel="noopener noreferrer" key={item.href}><span>{item.publication}</span><h3>{item.title}</h3><span>Read source <Arrow /></span></a>)}</div>
        </Shell>
      </section>

      <section id="subscribe" className="closing"><Shell><p className="kicker">The Operator’s Note</p><h2>Get my next note<br />on Sunday.</h2><SignupForm id="closing-email" variant="button" /><small>Free every Sunday. Unsubscribe anytime.</small></Shell></section>
    </main>
    <footer><Shell><strong>MSC.</strong><span>Michael Scott Cohen · New York</span><a href="#top">Back to top ↑</a></Shell></footer>
  </>;
}
