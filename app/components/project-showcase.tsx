"use client";

import { useState } from "react";
import { useSiteContent } from "./content";
import { FeaturedProject } from "./site";
import { Icon } from "./icons";
import styles from "./project-showcase.module.css";

const views = [
  { id: "home", label: "Storefront", alt: "Salman Traders homepage with its solar products and brand navigation", description: "Introduces the business and gives visitors a clear way into the catalogue." },
  { id: "catalogue", label: "Catalogue", alt: "Salman Traders catalogue showing products and filters", description: "Helps shoppers narrow the catalogue by product category and brand." },
  { id: "product", label: "Product detail", alt: "A GoodWe inverter page showing product information and enquiry actions", description: "Puts product information and the enquiry action together on one page." },
  { id: "documents", label: "Documents", alt: "Salman Traders product documents section", description: "Keeps technical documents available on the product page." },
] as const;

export function ProjectShowcase() {
  const { portfolio } = useSiteContent();
  const item = portfolio.find((project) => project.published && project.slug === "salman-traders");
  const [index, setIndex] = useState(0);
  const view = views[index];
  if (!item) return <FeaturedProject />;

  return (
    <article className={styles.layout} aria-labelledby="featured-project-title">
      <div className={styles.copy}>
        <span className={styles.kicker}>01 / SELECTED WORK</span>
        <h3 id="featured-project-title">{item.title}</h3>
        <p>{item.summary}</p>
        <ul className={styles.tags} aria-label="Project scope">
          {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="button button-white" href="/work/salman-traders">
          Read the case study <Icon name="diagonal" size={18} />
        </a>
      </div>
      <div className={styles.stage}>
        <div className={styles.frame}>
          <div className={styles.bar}><span aria-hidden="true">● ● ●</span><span>salmantraders.com</span><span aria-hidden="true">0{index + 1} / 0{views.length}</span></div>
          <div className={styles.screen} id="project-preview">
            {/* The browser only requests the selected view; all files are real project captures. */}
            <img key={view.id} src={`/salman-traders-${view.id}.jpg`} width={1280} height={860} alt={view.alt} loading="lazy" decoding="async" />
          </div>
        </div>
        <div className={styles.controls} role="group" aria-label="Project screenshots">
          {views.map((option, i) => (
            <button key={option.id} type="button" aria-pressed={i === index} aria-controls="project-preview" onClick={() => setIndex(i)}>
              {option.label}
            </button>
          ))}
        </div>
        <p className={styles.caption} aria-live="polite">{view.description}</p>
        <small className={styles.date}>Website captures from November 2026</small>
      </div>
    </article>
  );
}
