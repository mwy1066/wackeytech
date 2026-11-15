import { pageMetadata, getSiteContent } from "../../../lib/site-content";
import { SiteText, ContentImage } from "../../components/content";
import { EnquiryForm } from "../../components/interactive";
import { Eyebrow } from "../../components/site";
import { Icon } from "../../components/icons";

export function generateMetadata() { return pageMetadata("/contact"); }
export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const params = await searchParams; const {settings}=await getSiteContent();const EMAIL_ADDRESS=settings.email,EMAIL_URL=`mailto:${settings.email}`,WHATSAPP_DISPLAY_NUMBER=settings.whatsapp,WHATSAPP_URL=`https://wa.me/${settings.whatsapp.replace(/\D/g,"")}`;
  return <main id="main" className="contact-main">
    <section className="contact-section">
      <div className="container contact-grid">
        <div className="contact-intro">
          <div className="breadcrumbs"><a href="/"><SiteText fallback={"Home"} /></a><span><SiteText fallback={"/"} /></span><span><SiteText fallback={"Contact"} /></span></div>
          <Eyebrow light><SiteText fallback={"LET’S START WITH HELLO"} /></Eyebrow>
          <h1><SiteText fallback={"What are"} /><br /><SiteText fallback={"you building"} /><span><SiteText fallback={"?"} /></span></h1>
          <p><SiteText fallback={"A new idea. An existing challenge. A bigger ambition. Tell us a little about it, and we’ll work out the right next step together."} /></p>
          <div className="contact-whatsapp">
            <span className="small-label"><SiteText fallback={"PREFER A DIRECT CONVERSATION?"} /></span>
            <a className="button button-outline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <span><SiteText fallback={"Chat on WhatsApp"} /><span className="contact-whatsapp-number"><SiteText fallback={WHATSAPP_DISPLAY_NUMBER} /></span></span>
              <Icon name="diagonal" size={18} />
            </a>
            <a className="text-link contact-email" href={EMAIL_URL}><span><SiteText fallback={"Email · "} /><SiteText fallback={EMAIL_ADDRESS} /></span><Icon name="diagonal" size={16} /></a>
          </div>
          <div className="contact-next">
            <span className="small-label"><SiteText fallback={"WHAT HAPPENS NEXT"} /></span>
            {[["01", "We review your brief", "To understand your goals and where we can help."], ["02", "We start a conversation", "To clarify the scope, priorities, and timing."], ["03", "You receive a clear proposal", "With deliverables, milestones, and costs."]].map(([n, title, text]) => <div key={n}><span><SiteText fallback={n} /></span><div><h3><SiteText fallback={title} /></h3><p><SiteText fallback={text} /></p></div></div>)}
          </div>
          <div className="contact-note"><Icon name="globe" size={19} /><span><SiteText fallback={"Built for businesses. Wherever your next chapter takes you."} /></span></div>
        </div>
        <div className="contact-form-panel"><EnquiryForm initialService={typeof params.service === "string" ? params.service : ""} /></div>
      </div>
    </section>
  </main>;
}
