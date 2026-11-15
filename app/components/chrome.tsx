"use client";
import { SiteText, ContentImage } from "./content";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Icon } from "./icons";
import { useSiteContent } from "./content";

const nav = [["/services", "Services"], ["/work", "Our work"], ["/about", "About"], ["/contact", "Contact"]];
export function Header() { const {settings}=useSiteContent();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return <header className="site-header"><div className="container header-inner">
    <a href="/" className="brand brand-logo" aria-label="WackeyTech home" onClick={() => setOpen(false)}><Image className="brand-image" src={settings.headerLogo} alt="" width={1252} height={183} unoptimized loading="eager" /></a>
    <nav aria-label="Main navigation" className="desktop-nav">{nav.map(([href, label]) => <a key={href} href={href} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}><SiteText fallback={label} /></a>)}</nav>
    <a className="button button-blue header-cta" href="/contact"><SiteText fallback={"Start a project "} /><Icon name="diagonal" size={17} /></a>
    <button type="button" className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
  </div>{open ? <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{nav.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}><SiteText fallback={label} /><Icon name="diagonal" /></a>)}<a href="/contact" className="button button-blue" onClick={() => setOpen(false)}><SiteText fallback={"Discuss your project"} /></a></nav> : null}</header>;
}
export function Footer() { const {settings,services}=useSiteContent(); const EMAIL_ADDRESS=settings.email,EMAIL_URL=`mailto:${settings.email}`,WHATSAPP_DISPLAY_NUMBER=settings.whatsapp,WHATSAPP_URL=`https://wa.me/${settings.whatsapp.replace(/\D/g,"")}`;
  return <footer className="footer"><div className="container"><div className="footer-top"><div><a className="brand brand-logo" href="/" aria-label="WackeyTech home"><Image className="brand-image" src={settings.footerLogo} alt="" width={1252} height={224} unoptimized /></a><p><SiteText fallback={"Thoughtful websites. Useful systems."} /><br /><SiteText fallback={"A stronger digital presence."} /></p><a className="footer-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><SiteText fallback={"WhatsApp · "} /><SiteText fallback={WHATSAPP_DISPLAY_NUMBER} /><Icon name="diagonal" size={13} /></a><a className="footer-email" href={EMAIL_URL}><span><SiteText fallback={"Email · "} /><SiteText fallback={EMAIL_ADDRESS} /></span><Icon name="diagonal" size={13} /></a></div><div className="footer-links"><div><span className="small-label"><SiteText fallback={"EXPLORE"} /></span>{nav.map(([href, label]) => <a key={href} href={href}><SiteText fallback={label} /></a>)}</div><div><span className="small-label"><SiteText fallback={"WHAT WE DO"} /></span>{services.map(service=><a key={service.slug} href={`/services/${service.slug}`}>{service.slug==="seo"?"SEO":service.name}</a>)}</div></div><a href="/contact" className="footer-invite"><SiteText fallback={"Have something"} /><br /><SiteText fallback={"in mind? "} /><Icon name="diagonal" size={31} /></a></div><div className="footer-wordmark footer-logo-display" aria-hidden="true"><Image src={settings.headerLogo} alt="" width={1252} height={183} unoptimized /></div><div className="footer-bottom"><span><SiteText fallback={"© 2026 WackeyTech. All rights reserved."} /></span><span><SiteText fallback={"Built with purpose."} /></span><a href="/privacy"><SiteText fallback={"Privacy notice "} /><Icon name="diagonal" size={12} /></a></div></div></footer>;
}
