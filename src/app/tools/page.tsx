import Link from "next/link";
import SiteNav from "@/components/site-nav";
import SignupForm from "@/components/signup-form";
import StructuredData from "@/components/structured-data";
import {tools} from "@/lib/tools";
import {SITE_URL,DEFAULT_SOCIAL_IMAGE} from "@/lib/site";
import s from "./tools.module.css";
const title="Free tools for founders and operators";
const description="Test an idea, price your first job, find customers, measure time saved with AI and prepare your team for a sale. Practical tools from Michael Scott Cohen.";
export const metadata={title,description,alternates:{canonical:"/tools"},openGraph:{title,description,url:SITE_URL+"/tools",images:[DEFAULT_SOCIAL_IMAGE]}};
const items=[...tools.map(t=>({...t,url:"/tools/"+t.slug})),{stage:"Price an order · Email access",title:"What does a discount cost you?",summary:"Compare four merch quotes and prepare a buyer email. Includes three pricing lessons and my Sunday newsletter.",url:"/book-resources#calculator"}];
export default function Tools(){return <><SiteNav/><StructuredData data={{"@context":"https://schema.org","@type":"CollectionPage",name:title,url:SITE_URL+"/tools",author:{"@id":SITE_URL+"/#person"},mainEntity:{"@type":"ItemList",itemListElement:items.map((v,i)=>({"@type":"ListItem",position:i+1,name:v.title,url:SITE_URL+v.url}))}}}/>
<main className={s.page}><p className={s.label}>Michael Scott Cohen &nbsp; / &nbsp; Founder tools</p><h1>What are you trying to figure out?</h1>
<p className={s.lede}>I’ve built a merchandise company and a sports drink company. The products had very little in common. In both businesses, it mattered who wrote the check, what we kept on each order and who could make a decision when I was out of the room.</p>
<p>Still looking for a business idea? <Link href="/ideas">Browse the daily series</Link> or start with <Link href="/insights/business-ideas-to-test-on-a-small-budget">three ideas to test this weekend</Link>.</p>
<div className={s.cards}>{items.map(t=><Link key={t.url} href={t.url}><span className={s.label}>{t.stage}</span><h2>{t.title}</h2><p>{t.summary}</p><strong>Open tool →</strong></Link>)}</div>
<section aria-labelledby="first-sale-examples">
  <h2 id="first-sale-examples">How would that work on a real job?</h2>
  <p>Start with a small order. <Link href="/insights/how-to-find-your-first-ten-customers#sephora">What Sephora’s first project taught me about choosing a customer</Link>.</p>
  <p>Then try the numbers yourself. <Link href="/insights/contractor-returns-business#pickup-calculator">What would you earn returning $5,000 in leftover building materials?</Link></p>
</section>
<p>Reading the book? <Link href="/book-resources#worksheets">Get the workbook, AI prompts and sources without signing up.</Link></p>
<div className={s.end}><h2>The Operator’s Note</h2><p>Every Sunday I write about a decision you’ll face building a business.</p><SignupForm id="tools" label="Get the Sunday note"/></div></main></>}
