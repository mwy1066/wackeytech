import Link from "next/link";
import { demoImage, demoProjects, getDemoProject } from "./demo-projects";
import { Eyebrow } from "../../components/site";
import styles from "./demo-gallery.module.css";

type Project = NonNullable<ReturnType<typeof getDemoProject>>;

export function DemoGallery() {
  return <section id="commerce-concepts" className={`section section-light ${styles.section}`} aria-labelledby="commerce-concepts-title">
    <div className="container">
      <div className={styles.intro}>
        <Eyebrow>INDEPENDENT PORTFOLIO PROJECTS</Eyebrow>
        <h2 id="commerce-concepts-title">Five ways to build an online store.</h2>
        <p>From product discovery to delivery tracking, each concept solves a different buying problem. Explore the actual storefronts, product screens and test order workflows.</p>
      </div>
      <div className={styles.grid}>{demoProjects.map(project => <article className={styles.card} key={project.slug}>
        <Link className={styles.cardLink} href={`/work/${project.slug}`}>
          <img className={styles.cover} src={demoImage(project, "storefront")} alt="" width={1360} height={860} loading="lazy" decoding="async" />
          <div className={styles.cardBody}>
            <p className={styles.kicker}>{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.headline}</p>
            <span className={styles.cardAction}>Read case study <span aria-hidden="true">↗</span></span>
          </div>
        </Link>
      </article>)}</div>
    </div>
  </section>;
}

function WideCapture({ project, name, caption, eager = false }: { project: Project; name: string; caption: string; eager?: boolean }) {
  return <figure className={styles.wideFigure}>
    <img className={styles.wideImage} src={demoImage(project, name)} alt={caption} width={name === "comparison" ? 1198 : 1360} height={name === "comparison" ? 323 : 860} loading={eager ? "eager" : "lazy"} decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>;
}

export function DemoCaseStudy({ project }: { project: Project }) {
  return <section className={`section section-white ${styles.section}`}>
    <div className="container">
      <div className={styles.meta}>
        <Link href="/work#commerce-concepts" className="text-link">← Back to Work</Link>
        <span>Portfolio concept · Sample products and test orders</span>
      </div>
      <WideCapture project={project} name="storefront" caption={`${project.title} storefront and catalogue entry point.`} eager />
      <div className={styles.story}>
        {[["The challenge", project.challenge], ["What we built", project.approach], ["What we verified", project.proof]].map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}
      </div>
      <section className={styles.evidence} aria-labelledby="product-screens">
        <h2 id="product-screens">Product screenshots</h2>
        <p>Every product in the demo collection, captured from the working storefront.</p>
        <div className={styles.products}>{project.products.map(({ slug, name }) => <figure key={slug} className={slug === "table-for-two-set" ? styles.fullProduct : undefined}>
          <img src={demoImage(project, slug)} alt={`${name} product card in the ${project.title} storefront`} width={slug === "table-for-two-set" ? 1200 : 440} height={slug === "table-for-two-set" ? 294 : 410} loading="lazy" decoding="async" />
          <figcaption>{name}</figcaption>
        </figure>)}</div>
      </section>
      {project.feature && <section className={styles.evidence} aria-labelledby="feature-screen">
        <h2 id="feature-screen">Model comparison</h2>
        <WideCapture project={project} name={project.feature.file} caption={project.feature.caption} />
      </section>}
      <section className={styles.evidence} aria-labelledby="order-screen">
        <h2 id="order-screen">From order to delivery</h2>
        <WideCapture project={project} name="order-desk" caption={`${project.title} demo order desk showing the delivered test order and its status history.`} />
        <p className={styles.scope}>The order desk is a simulated staff view. No real payments, shipments or customer records are shown.</p>
      </section>
    </div>
  </section>;
}
