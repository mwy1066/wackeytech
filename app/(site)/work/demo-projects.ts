type ProductCapture = { slug: string; name: string };
type DemoProject = {
  slug: string;
  title: string;
  category: string;
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  proof: string;
  products: ProductCapture[];
  feature?: { file: string; caption: string };
};

export const demoProjects: readonly DemoProject[] = [
  {
    slug: "vespermere", title: "Vespermere", category: "Skincare commerce",
    headline: "Shop by routine, not by shelf",
    summary: "A skincare store that makes it easy to build a three-step routine without leaving the catalogue.",
    challenge: "Shoppers need to know which product comes first and whether they need all three steps. A flat catalogue leaves that decision entirely to them.",
    approach: "The collection groups essentials by routine step. Shoppers can inspect each product or add the three-step set in one action. The test checkout creates a single order reference, even when the same request is retried.",
    proof: "We tested the three-item bag on mobile and desktop, then moved its order through delivery in the demo desk and checked that the original reference and history remained visible after reload.",
    products: [{ slug: "soft-reset", name: "Soft Reset" }, { slug: "quiet-light", name: "Quiet Light" }, { slug: "still-cream", name: "Still Cream" }],
  },
  {
    slug: "treadform", title: "Treadform", category: "Footwear commerce",
    headline: "Make the right size easy to choose",
    summary: "A footwear store with size availability and fit details built into the purchase flow.",
    challenge: "Shoppers need to know whether a size is available before they commit. The cart also needs to keep two sizes of the same shoe separate.",
    approach: "Product details put fit notes beside EU size selection and make availability clear. Each selected size becomes its own cart line. The order desk keeps the same model and size that the buyer chose.",
    proof: "We checked that unavailable sizes cannot be ordered, two sizes of one model remain separate, and checkout and delivery tracking work on mobile and desktop.",
    products: [{ slug: "forma-01", name: "Forma 01" }, { slug: "pace-02", name: "Pace 02" }, { slug: "ground-03", name: "Ground 03" }],
  },
  {
    slug: "cairn-studio", title: "Cairn Studio", category: "Apparel commerce",
    headline: "Keep the editorial feel through checkout",
    summary: "An apparel storefront pairing collection-led browsing with clear colour and size choices.",
    challenge: "An expressive collection page is useful only if shoppers can turn what they see into a precise purchase.",
    approach: "The storefront separates browsing from variant selection. A buyer can filter the collection, pick a colour and size, and see that exact variant on the bag and order screens.",
    proof: "We selected the Ink/L variant, checked its price and label in the bag, and followed the same order to delivered across desktop and mobile runs.",
    products: [{ slug: "field-jacket", name: "Field Jacket" }, { slug: "drift-trouser", name: "Drift Trouser" }, { slug: "form-tee", name: "Form Tee" }],
  },
  {
    slug: "fieldline-solar", title: "Fieldline Solar", category: "Solar equipment commerce",
    headline: "Compare first, confirm the quote second",
    summary: "A technical catalogue with model comparisons, demo quotes and order follow-up.",
    challenge: "Selecting an inverter involves checking more than its price. Buyers need to compare output, connection type and battery compatibility before requesting a quote.",
    approach: "The catalogue filters by system type and puts model specifications side by side. An accepted demo quote becomes an order without silently recalculating the quoted amount.",
    proof: "We tested model filtering and comparison, quote acceptance, and the order timeline from received to delivered. This is an independent concept, not a replacement for the Salman Traders site.",
    feature: { file: "comparison", caption: "Arc 6 and Arc 12 shown side by side in the model comparison." },
    products: [{ slug: "arc-6", name: "Arc 6" }, { slug: "arc-12", name: "Arc 12" }, { slug: "grid-20", name: "Grid 20" }],
  },
  {
    slug: "stillroom", title: "Stillroom", category: "Homeware commerce",
    headline: "Make a bundle as easy to buy as a single item",
    summary: "A homeware storefront that pairs curated sets with a short guest checkout.",
    challenge: "Customers should be able to buy individual pieces or a complete table setting without doing the maths themselves.",
    approach: "Category filters keep the catalogue browsable. The Table for Two Set is a separate product with its own price, so shoppers see the bundle price before checkout and the order desk sees the same item.",
    proof: "We verified bundle pricing and guest checkout, then followed the order through all delivery stages on mobile and desktop.",
    products: [{ slug: "sunday-oak-board", name: "Sunday Oak Board" }, { slug: "dune-stoneware-cups", name: "Dune Stoneware Cups" }, { slug: "olive-linen-napkins", name: "Olive Linen Napkins" }, { slug: "table-for-two-set", name: "Table for Two Set" }],
  },
];

export function getDemoProject(slug: string) {
  return demoProjects.find(project => project.slug === slug);
}

export function demoImage(project: DemoProject, name: string) {
  return `/work/demo-stores/${project.slug}/${name}.webp`;
}
