import Image from "next/image";
import { SiteText } from "../../../components/content";
import styles from "./screenshot-evidence.module.css";

const evidence = [
  {key:"home",width:1280,height:860,title:"Storefront and product categories",imageAlt:"Salman Traders homepage with brand navigation and product category introduction",href:"https://salmantraders.com/",link:"View the live storefront"},
  {key:"catalogue",width:1280,height:560,title:"Catalogue search and filters",imageAlt:"The Salman Traders catalogue narrowed to one GoodWe inverter by brand, phase and capacity",href:"https://salmantraders.com/products/",link:"Browse the live catalogue"},
  {key:"product",width:1280,height:920,title:"Product details and enquiry",imageAlt:"The GoodWe ES Uniq product page showing the exact model, information and enquiry controls",href:"https://salmantraders.com/product/goodwe-6kw-es-uniq-hybrid-inveter/",link:"Explore the product page"},
  {key:"documents",width:1265,height:523,title:"Manufacturer resources",imageAlt:"The official datasheet, manual and battery compatibility links on the sampled product page",href:"https://salmantraders.com/product/goodwe-6kw-es-uniq-hybrid-inveter/#documents",link:"See the live document section"},
];

export function ScreenshotEvidence() {
  return <section aria-labelledby="case-screenshots-title" className={styles.section}>
    <div className={styles.heading}>
      <h2 id="case-screenshots-title"><SiteText fallback="See the working website" /></h2>
      <p><SiteText fallback="Screenshots captured 21 November 2026. The live catalogue, pricing, and layout can change." /></p>
    </div>
    <div className={styles.gallery}>{evidence.map((shot,index)=>{
      const src=`/salman-traders-${shot.key}.jpg`;
      return <figure className={styles.card} key={shot.key}>
        <Image className={styles.image} src={src} width={shot.width} height={shot.height} alt={shot.imageAlt} sizes="(max-width: 720px) 92vw, (max-width: 1280px) 46vw, 570px" loading={index===0?"eager":"lazy"} />
        <figcaption className={styles.caption}>
          <strong><SiteText fallback={shot.title} /></strong>
          <div className={styles.links}>
            <a href={shot.href} target="_blank" rel="noopener noreferrer"><SiteText fallback={shot.link} /></a>
            <a href={src} download aria-label={`Download screenshot: ${shot.title}`}><SiteText fallback="Download screenshot" /></a>
          </div>
        </figcaption>
      </figure>;
    })}</div>
  </section>;
}
