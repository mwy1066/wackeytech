"use client";
import { useState } from "react";
import { Icon } from "./icons";
import { useSiteContent } from "./content";

const stages = [
  { label: "Build", eyebrow: "THOUGHTFULLY DESIGNED", title: <>Your business.<br /><em>Only better.</em></>, badge: "Clarity, in every click.", code: "idea → design → experience", description: "Websites and applications that turn good ideas into useful experiences." },
  { label: "Connect", eyebrow: "MADE TO WORK TOGETHER", title: <>Less friction.<br /><em>More flow.</em></>, badge: "Everything, connected.", code: "interface → API → database", description: "Connected systems that make your daily workflow easier to manage." },
  { label: "Grow", eyebrow: "BUILT FOR YOUR NEXT CHAPTER", title: <>Get found.<br /><em>Stay relevant.</em></>, badge: "A presence with purpose.", code: "content → discovery → enquiry", description: "Search and social strategies that help your business show up clearly." },
];

export function HeroCanvas() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <div className="hero-visual"><div className="canvas-topline"><span>IDEAS INTO IMPACT</span><span>WT / 01—03</span></div><div className="canvas-grid" aria-hidden="true" /><div className="orbit orbit-one" aria-hidden="true" /><div className="orbit orbit-two" aria-hidden="true" />
    <div className="art-label art-label-top"><span className="tiny-cross">+</span> A considered digital experience</div>
    <div className="browser-shadow" aria-hidden="true" /><div className="browser-art"><div className="browser-toolbar"><span className="browser-dots"><i /><i /><i /></span><span>wackeytech / your next chapter</span><Icon name="diagonal" size={12} /></div><div className="browser-body"><div className="mini-navigation"><b>YOUR BRAND<span>↗</span></b><span>Built around you <Icon name="diagonal" size={10} /></span></div><div className="browser-copy" key={active}><span className="mini-eyebrow">{stage.eyebrow}</span><h2>{stage.title}</h2><span className="mini-button">Make your next move <Icon name="diagonal" size={11} /></span></div><div className="sculpture" aria-hidden="true"><div className="sculpture-arm arm-one" /><div className="sculpture-arm arm-two" /><div className="sculpture-arm arm-three" /><div className="sculpture-arm arm-four" /><div className="sculpture-shadow" /></div><div className="mini-bottom"><span>DESIGN WITH INTENTION.</span><span>BUILD WITH PURPOSE.</span></div></div></div>
    <div className="code-card"><div><span className="code-dot" /><span>BEHIND THE EXPERIENCE</span><Icon name="code" size={14} /></div><p><span>const</span> nextChapter = <b>yourBusiness</b>;</p><p className="code-comment">// {stage.code}</p></div>
    <div className="canvas-stamp"><Icon name="spark" size={18} /><span>{stage.badge}</span></div>
    <div className="canvas-controls"><div role="group" aria-label="Explore what we do">{stages.map((item, i) => <button type="button" key={item.label} aria-pressed={i === active} onClick={() => setActive(i)}><span>0{i + 1}</span>{item.label}</button>)}</div><p aria-live="polite">{stage.description}</p></div>
  </div>;
}

const startingPoints = [
  { name: "A new website", service: "web-development", title: "Make a confident first impression.", text: "A clear, responsive website that explains your business and turns interest into a conversation." },
  { name: "A custom application", service: "full-stack-development", title: "Make your everyday work simpler.", text: "An application or dashboard that connects your data, your people, and the way your business works." },
  { name: "Better search visibility", service: "seo", title: "Help the right people find you.", text: "A practical review of your website’s content and technical foundations, followed by a focused plan." },
  { name: "A stronger social presence", service: "social-media-marketing", title: "Give your brand a clearer voice.", text: "A purposeful content and campaign plan for the platforms and audiences that matter to your business." },
];
export function StartingPoint() { const {services}=useSiteContent();
  const [active, setActive] = useState(0);
  const item = startingPoints[active];
  return <div className="starting-point"><div className="starting-options" role="group" aria-label="What does your business need?">{startingPoints.map((point, i) => <button type="button" key={point.service} aria-pressed={i === active} onClick={() => setActive(i)}>{point.name}<Icon name="arrow" size={18} /></button>)}</div><div className="starting-answer" aria-live="polite"><Icon name={services[active].icon} size={32} /><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href={`/contact?service=${item.service}`}>Let’s discuss it <Icon name="diagonal" size={18} /></a></div></div>;
}

export function EnquiryForm({ initialService = "" }: { initialService?: string }) { const {services}=useSiteContent();
  const [selected, setSelected] = useState<string[]>(services.some(s => s.slug === initialService) ? [initialService] : []);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [preview, setPreview] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;
    if (!selected.length) { setError("Please choose at least one service so we can understand your project."); setState("error"); return; }
    const data = new FormData(event.currentTarget);
    const payload = { name: data.get("name"), email: data.get("email"), company: data.get("company"), services: selected, timeline: data.get("timeline"), message: data.get("message"), website: data.get("website") };
    setError(""); setState("submitting");
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json() as { error?: string; reference?: string; preview?: boolean };
      if (!response.ok || !result.reference) throw new Error(result.error || "We couldn’t save your enquiry. Please try again.");
      setReference(result.reference); setPreview(result.preview === true); setState("success");
    } catch (e) { setError(e instanceof Error ? e.message : "A connection issue interrupted your enquiry. Please try again."); setState("error"); }
  }
  if (state === "success") return <div className="form-success" role="status"><span className="success-check"><Icon name="check" size={30} /></span><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>{preview ? "Demo complete." : <>Brief received.<br />Thank you.</>}</h2><p>{preview ? "This is a test. No enquiry was saved or sent." : "Your project enquiry has been saved. Keep your reference below for any follow-up."}</p><div className="enquiry-reference">{reference}</div>{!preview && <p className="fine-print">We’ll use the email address you provided to discuss your project.</p>}<button className="button button-dark" type="button" onClick={() => { setState("idle"); setSelected([]); }}>Send another enquiry <Icon name="arrow" size={17} /></button></div>;
  return <form className="enquiry-form" onSubmit={submit}><div className="form-heading"><span className="small-label">A FEW DETAILS. A BETTER CONVERSATION.</span><span>01 / PROJECT BRIEF</span></div><div className="field-row"><div className="field"><label htmlFor="name">Your name <span>*</span></label><input id="name" name="name" placeholder="How should we address you?" autoComplete="name" maxLength={100} required /></div><div className="field"><label htmlFor="email">Email address <span>*</span></label><input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={254} required /></div></div><div className="field"><label htmlFor="company">Business or organisation <span className="optional">optional</span></label><input id="company" name="company" autoComplete="organization" maxLength={150} placeholder="Tell us who you’re building for" /></div><fieldset className="service-fieldset"><legend>What can we help with? <span>*</span></legend><div className="service-choices">{services.map(service => <label className={selected.includes(service.slug) ? "choice is-selected" : "choice"} key={service.slug}><input type="checkbox" value={service.slug} checked={selected.includes(service.slug)} onChange={() => setSelected(current => current.includes(service.slug) ? current.filter(v => v !== service.slug) : [...current, service.slug])} /><span>{service.slug === "seo" ? "SEO" : service.name}</span><Icon name={selected.includes(service.slug) ? "check" : "plus"} size={15} /></label>)}</div></fieldset><div className="field"><label htmlFor="timeline">When would you like to start?</label><select id="timeline" name="timeline" defaultValue="Exploring options"><option>Exploring options</option><option>As soon as possible</option><option>Within a month</option><option>In 1–3 months</option><option>I have a specific deadline</option></select></div><div className="field"><label htmlFor="message">A little about your project <span>*</span></label><textarea id="message" name="message" rows={5} minLength={20} maxLength={5000} required placeholder="What do you want to build or improve? Tell us about your goals, current website, and anything we should know." /><span className="field-help">A few sentences is a great start. Minimum 20 characters.</span></div><div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div><label className="consent"><input type="checkbox" required name="consent" /><span>I agree to be contacted about this enquiry and have read the <a href="/privacy">privacy notice</a>.</span></label>{error ? <p className="form-error" role="alert">{error}</p> : null}<button className="button button-blue submit-button" type="submit" disabled={state === "submitting"}>{state === "submitting" ? "Sending your brief…" : "Send project enquiry"}<Icon name="diagonal" size={19} /></button><p className="fine-print">No commitment. We’ll review your brief before recommending next steps.</p></form>;
}
