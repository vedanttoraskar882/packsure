export type EngineStatus =
  | "Prototype available"
  | "Prototype model · full workflow planned"
  | "Planned · Growth"
  | "Planned · 3PL Network";

export interface NavItem {
  label: string;
  href: string;
}

export interface Founder {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  focusAreas: string[];
  portraitUrl?: string;
}

export interface Engine {
  id: "E1" | "E2" | "E3" | "E4" | "E5" | "E6";
  slug: string;
  name: string;
  shortLabel: string;
  status: EngineStatus;
  stageBadge: "Working prototype" | "Partial prototype" | "Planned";
  summary: string;
  detail: string;
  whatsToday: string;
  whatsPlanned: string;
  tierAvailability: string;
  keyOutputs: string[];
}

export interface WorkflowStep {
  number: string;
  id: string;
  title: string;
  summary: string;
  detail: string;
  prototypeNote?: string;
  engines: Array<"E1" | "E2" | "E3" | "E4" | "E5" | "E6">;
}

export interface CustomerSegment {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  challenges: string[];
  examples: string[];
  stage: "Primary UK segment" | "Later EU expansion";
}

export interface PricingTier {
  id: "evidence" | "growth" | "3pl-network";
  name: string;
  priceAmount: string;
  billingUnit: string;
  onboardingFee: string;
  limits: string[];
  rolloutLabel: string;
  summary: string;
  includedFeatures: string[];
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
  links?: Array<{ label: string; href: string; external?: boolean }>;
}

export const SITE_CONFIG = {
  brandName: "PackSure AI",
  tagline: "Make packaging decisions with evidence.",
  description:
    "PackSure AI is building a packaging decision platform for UK online brands and their fulfilment partners. It brings damage evidence and packaging costs together to help teams decide which pack to use for each product and delivery route.",
  publicEmail: "packsureaiuk@outlook.com",
  locale: "en_GB",
  // Confirmed prototype link supplied by the owner for review; override via NEXT_PUBLIC_PROTOTYPE_URL.
  defaultPrototypeUrl:
    process.env.NEXT_PUBLIC_PROTOTYPE_URL?.trim() ||
    "https://claude.ai/code/artifact/b9a30ee7-d928-440f-a89f-7d7115d4c4a9",
  officialReferences: {
    epr: "https://www.gov.uk/government/collections/extended-producer-responsibility-for-packaging",
    ppt: "https://www.gov.uk/government/collections/plastic-packaging-tax",
    icoRegister:
      "https://ico.org.uk/about-the-ico/what-we-do/register-of-fee-payers/",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Platform", href: "/platform" },
  { label: "Market", href: "/market" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const HOME_CONTENT = {
  heroEyebrow: "Evidence-led packaging decisions · UK",
  h1: "Make packaging decisions with evidence.",
  intro:
    "PackSure AI is building a packaging decision platform for UK online brands and their fulfilment partners. It brings damage evidence and packaging costs together to help teams decide which pack to use for each product and delivery route.",
  primaryCta: { label: "Book a Demo", href: "/contact" },
  secondaryCta: { label: "Explore Platform", href: "/platform" },
  dashboardLabel: "Prototype preview · illustrative data",
  dashboardCaption:
    "Representative E1 and E5 inputs and outputs only. All values shown are illustrative samples and do not reflect live customer data or performance counters.",
  problemSection: {
    eyebrow: "The problem",
    title: "Most packaging decisions still happen without the full picture.",
    intro:
      "Online brands and fulfilment partners often see only part of the damage story, while packaging cost decisions are split across spreadsheets, supplier quotes, and carrier charges.",
    cards: [
      {
        id: "fragmented",
        title: "Fragmented damage evidence",
        body: "Refunds, replacements, support tickets, and carrier claims sit in separate systems. Without order-linked evidence, teams struggle to tell whether damage belongs to the pack, the product, or the route.",
      },
      {
        id: "incomplete",
        title: "Incomplete reporting",
        body: "Not every damaged delivery becomes a formal claim or complaint. Relying on raw ticket counts alone can understate true breakage rates and lead teams to under-protect fragile items.",
      },
      {
        id: "tradeoff",
        title: "Protection versus total cost",
        body: "Adding extra void fill and heavier cartons raises material, dimensional-weight carriage, and applicable packaging fees. Choosing a lighter pack without evidence increases replacement cost and customer friction.",
      },
    ],
  },
  statusSection: {
    eyebrow: "Current stage",
    title: "Clear about what works today and what is planned.",
    intro:
      "PackSure AI is in active product development. We separate working prototype models from roadmap capabilities so teams know exactly what they can review in a walkthrough today.",
    todayTitle: "What works today",
    todayItems: [
      "E1 working two-list prototype: accepts two uploaded lists of damaged order IDs and estimates a reporting-corrected damage rate with a 90% statistical interval.",
      "E5 working cost model prototype: recalculates total landed packaging cost, tests the damage ceiling, and updates the candidate pack recommendation as inputs change.",
      "Guided demo walkthroughs covering prototype inputs, assumptions, and roadmap scope.",
    ],
    plannedTitle: "What’s planned",
    plannedItems: [
      "Broader channel connections and the one-tap delivery probe for E1.",
      "E2 Hazard-Fragility Field Twin, E3 Guarded Adaptive Pack Trials, and E4 Protection Sufficiency Certificate (planned from Month 8 on Growth).",
      "E6 3PL and Packer Variance Scorecard, warehouse management integration, and client sub-accounts (planned from Month 12 on 3PL Network).",
      "Full Evidence-tier workflow, onboarding automation, and future EU expansion for UK brands shipping to Germany and the Netherlands.",
    ],
  },
};

export const ILLUSTRATIVE_PREVIEW = {
  skuLabel: "Sample SKU · Ceramic mug set (illustrative)",
  routeLabel: "UK standard parcel · 48h tracked",
  e1: {
    listAName: "Support & refund tickets (List A)",
    listACount: 38,
    listBName: "Carrier & warehouse logs (List B)",
    listBCount: 26,
    overlapCount: 11,
    estimatedRate: "4.6%",
    intervalRange: "3.4% – 6.2%",
    note: "90% statistical interval expressing uncertainty around the estimate, not an accuracy claim.",
  },
  e5: {
    damageCeiling: "3.0%",
    candidates: [
      {
        name: "Single-wall box + kraft wrap",
        materials: "£0.68",
        carriage: "£3.45",
        feesAndTax: "£0.09*",
        expectedDamage: "£1.12",
        landedCost: "£5.34",
        ceilingStatus: "Above ceiling",
        recommended: false,
      },
      {
        name: "Double-wall mailer + moulded pulp",
        materials: "£0.96",
        carriage: "£3.55",
        feesAndTax: "£0.11*",
        expectedDamage: "£0.48",
        landedCost: "£5.10",
        ceilingStatus: "Within ceiling",
        recommended: true,
      },
      {
        name: "Heavy outer carton + air pillows",
        materials: "£1.24",
        carriage: "£3.95",
        feesAndTax: "£0.18*",
        expectedDamage: "£0.34",
        landedCost: "£5.71",
        ceilingStatus: "Within ceiling",
        recommended: false,
      },
    ],
    footnote:
      "*Illustrative placeholders for applicable UK packaging fees and tax. Rates and obligations are not modelled as regulatory advice.",
  },
};

export const FOUNDERS: Founder[] = [
  {
    id: "kaushal-bobade",
    name: "Kaushal Bobade",
    initials: "KB",
    role: "Co-founder, Product, Data and Risk Governance",
    bio: "Kaushal leads product requirements and commercial governance. He oversees evidence controls for the planned Protection Sufficiency Certificate (E4), including protocol sign-off, audit trails, and change control.",
    focusAreas: [
      "Product requirements",
      "Commercial governance",
      "E4 evidence controls",
      "Protocol sign-off & audit trails",
    ],
  },
  {
    id: "harshal-jadhav",
    name: "Harshal Jadhav",
    initials: "HJ",
    role: "Co-founder, Customer Operations and Commercial",
    bio: "Harshal leads customer onboarding, customer success, and the 3PL partner channel. He oversees the complaint channels that feed the Silent-Damage Estimator (E1).",
    focusAreas: [
      "Customer onboarding",
      "Customer success",
      "3PL partner channel",
      "E1 complaint channels",
    ],
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About PackSure AI",
  title: "Built around evidence-led packaging decisions.",
  intro:
    "PackSure AI is founded by two co-founders combining product, data, and risk governance with customer operations and fulfilment-channel experience. Our mission is to help UK online brands and fulfilment partners replace guesswork with traceable packaging evidence and total-cost clarity.",
  missionTitle: "Our mission",
  missionBody:
    "Every parcel balances two risks: under-packing that causes avoidable damage, and over-packing that inflates material spend, carriage charges, and packaging fees. PackSure AI exists to bring reporting-corrected damage evidence, structured pack testing, and landed-cost comparison into one disciplined decision workflow.",
  principles: [
    {
      title: "Evidence over assumption",
      body: "Packaging choices should be tied to recorded damage evidence, explicit statistical uncertainty, and documented decision criteria.",
    },
    {
      title: "Transparent stage labels",
      body: "We clearly distinguish what runs in our working E1 and E5 prototypes today from capabilities scheduled for future releases.",
    },
    {
      title: "Governance built in",
      body: "From protocol sign-off to change control and aggregate-level reporting, evidence integrity is treated as a core product requirement.",
    },
  ],
};

export const ENGINES: Engine[] = [
  {
    id: "E1",
    slug: "e1",
    name: "Silent-Damage Estimator",
    shortLabel: "E1",
    status: "Prototype available",
    stageBadge: "Working prototype",
    summary:
      "Estimates damage missing from reporting channels using two uploaded lists of damaged order IDs.",
    detail:
      "The working two-list prototype accepts two uploaded lists of damaged order IDs and estimates a reporting-corrected damage rate with a 90% statistical interval. The 90% interval expresses statistical uncertainty around the estimate and should not be read as an accuracy claim. Broader channel connections and the one-tap probe are planned.",
    whatsToday:
      "Working two-list prototype accepting two damaged order ID lists and returning a reporting-corrected damage rate with a 90% statistical interval.",
    whatsPlanned:
      "Broader reporting-channel connections and the one-tap delivery probe (planned on Evidence from Month 3).",
    tierAvailability: "Evidence (planned from Month 3)",
    keyOutputs: [
      "Reporting-corrected damage rate estimate",
      "90% statistical interval (uncertainty range)",
      "Overlap comparison across two order-ID lists",
    ],
  },
  {
    id: "E2",
    slug: "e2",
    name: "Hazard-Fragility Field Twin",
    shortLabel: "E2",
    status: "Planned · Growth",
    stageBadge: "Planned",
    summary:
      "Designed to estimate how untried packaging could perform on a route using staircase drop tests and shock-tag data.",
    detail:
      "Rather than guessing how a new pack specification might behave in transit, E2 is designed to combine structured staircase drop-test observations with route shock-tag data to inform which candidate packs are worth testing in live orders. Planned for Growth.",
    whatsToday: "No live release yet. Available for roadmap walkthroughs.",
    whatsPlanned:
      "Staircase drop-test and shock-tag modelling to screen untried candidate packs (planned on Growth from Month 8).",
    tierAvailability: "Growth (planned from Month 8)",
    keyOutputs: [
      "Route hazard profile summary",
      "Candidate pack screening inputs",
      "Test prioritisation before live trials",
    ],
  },
  {
    id: "E3",
    slug: "e3",
    name: "Guarded Adaptive Pack Trials",
    shortLabel: "E3",
    status: "Planned · Growth",
    stageBadge: "Planned",
    summary:
      "Designed to compare candidate packs on live orders using a pre-agreed harm budget and automatic stopping rules.",
    detail:
      "E3 is designed to run structured comparisons between candidate packs on live shipments with explicit guardrails. Teams agree the trial scope, harm budget, and stopping rules in advance so underperforming packs can be halted early. Planned for Growth.",
    whatsToday: "No live release yet. Trial governance design available to discuss.",
    whatsPlanned:
      "Monitored live-order trials with up to three concurrent trials on Growth (planned from Month 8).",
    tierAvailability: "Growth (planned from Month 8)",
    keyOutputs: [
      "Pre-agreed harm budget and stopping rules",
      "Concurrent candidate pack comparisons",
      "Structured trial status log",
    ],
  },
  {
    id: "E4",
    slug: "e4",
    name: "Protection Sufficiency Certificate",
    shortLabel: "E4",
    status: "Planned · Growth",
    stageBadge: "Planned",
    summary:
      "Designed to record the scope, evidence, decision, and reproducibility details of a concluded trial.",
    detail:
      "E4 is a PackSure AI evidence record designed to capture the protocol scope, supporting evidence, final packaging decision, and reproducibility details once a trial concludes. It includes protocol sign-off, audit trail, and change control — it is not a regulatory or third-party compliance certificate. Planned for Growth.",
    whatsToday:
      "Evidence-control framework in product design. Not yet issued for live trials.",
    whatsPlanned:
      "Structured PackSure AI evidence record with audit trail and change control (planned on Growth from Month 8).",
    tierAvailability: "Growth (planned from Month 8)",
    keyOutputs: [
      "Trial scope and protocol sign-off",
      "Linked evidence and decision summary",
      "Audit trail and reproducibility details",
    ],
  },
  {
    id: "E5",
    slug: "e5",
    name: "Total Landed Packaging Cost Optimiser",
    shortLabel: "E5",
    status: "Prototype model · full workflow planned",
    stageBadge: "Partial prototype",
    summary:
      "Compares packaging choices using materials, carriage, applicable packaging fees and tax, and expected damage.",
    detail:
      "The working prototype model recalculates total landed packaging cost, tests the damage ceiling, and updates its candidate pack recommendation as inputs change. Where relevant, it is designed to consider applicable UK packaging fees and tax without providing tax advice or filing guarantees. The cost model works in the prototype; the full Evidence-tier workflow is planned.",
    whatsToday:
      "Working prototype cost model that recalculates landed cost, checks the damage ceiling, and updates the recommendation as inputs change.",
    whatsPlanned:
      "Full Evidence-tier workflow linking landed-cost comparisons directly to reporting-corrected damage inputs (planned from Month 3).",
    tierAvailability: "Evidence (planned from Month 3)",
    keyOutputs: [
      "Total landed packaging cost breakdown",
      "Damage-ceiling pass or fail check",
      "Updated candidate pack recommendation",
    ],
  },
  {
    id: "E6",
    slug: "e6",
    name: "3PL and Packer Variance Scorecard",
    shortLabel: "E6",
    status: "Planned · 3PL Network",
    stageBadge: "Planned",
    summary:
      "Designed to estimate the effects of site, station, and shift separately from the effect of the packaging.",
    detail:
      "For multi-client fulfilment operations, packaging changes can be masked by operational differences across sites, packing stations, and shifts. E6 is designed to separate those operational effects from the packaging itself and present results at an aggregate level. Planned for 3PL Network.",
    whatsToday: "No live release yet. Available for 3PL discovery discussions.",
    whatsPlanned:
      "Aggregate-level site, station, and shift variance scorecard with warehouse management integration (planned on 3PL Network from Month 12).",
    tierAvailability: "3PL Network (planned from Month 12)",
    keyOutputs: [
      "Aggregate site, station, and shift comparisons",
      "Separation of operational and pack effects",
      "Shared context for multi-client reviews",
    ],
  },
];

export const MARKET_SEGMENTS: CustomerSegment[] = [
  {
    id: "growth-brands",
    title: "Growth-stage UK online brands",
    subtitle: "Scaling order volume with fragile or higher-value SKUs",
    description:
      "Direct-to-consumer brands moving past ad-hoc packing decisions. As order volumes rise, unrecorded breakages, reshipment costs, and rising material bills become harder to absorb.",
    challenges: [
      "Damage reports split across email, helpdesk tickets, and carrier portals",
      "Rising parcel volumes across fragile homeware, beauty products, food and drink, or electronics accessories",
      "Limited internal time to run structured packaging comparisons",
    ],
    examples: [
      "Ceramic and glass homeware",
      "Skincare, fragrance, and cosmetics",
      "Speciality food, drinks, and gift hampers",
      "Consumer electronics accessories",
    ],
    stage: "Primary UK segment",
  },
  {
    id: "mid-sized-brands",
    title: "Mid-sized UK online brands",
    subtitle: "Managing broader SKU catalogues, carriers, and cost pressure",
    description:
      "Established e-commerce teams balancing customer experience with unit economics across multiple pack formats, courier services, and applicable UK packaging fee obligations.",
    challenges: [
      "Over-packing expensive SKUs because true damage rates are uncertain",
      "Difficulty comparing total landed cost across materials, carriage, and expected damage",
      "Need for repeatable decision records across product and operations teams",
    ],
    examples: [
      "Multi-SKU home and kitchen retailers",
      "Health, beauty, and subscription box brands",
      "Ambient and fragile food and beverage sellers",
      "Branded tech and audio accessory stores",
    ],
    stage: "Primary UK segment",
  },
  {
    id: "3pl-providers",
    title: "Multi-client 3PL and fulfilment providers",
    subtitle: "Supporting multiple brands across sites, stations, and shifts",
    description:
      "Third-party logistics providers handling fragile goods for several online brands who need clear, aggregate-level visibility separating operational variance from pack choice.",
    challenges: [
      "Disagreements with brand clients over whether damage stems from packing or pack spec",
      "Variation across fulfilment sites, packing stations, and shift patterns",
      "Need for consistent packaging evidence across client accounts",
    ],
    examples: [
      "UK multi-client fulfilment warehouses",
      "Specialist fragile-goods pick-and-pack operators",
      "Regional 3PLs serving DTC homeware and beauty brands",
    ],
    stage: "Primary UK segment",
  },
  {
    id: "eu-expansion",
    title: "UK brands shipping to Germany and the Netherlands",
    subtitle: "Planned later segment aligned with the EU release",
    description:
      "Cross-border UK online brands selling into Germany and the Netherlands face longer transit routes, additional handling touches, and distinct packaging fee considerations. This segment is positioned for a later release after core UK capabilities.",
    challenges: [
      "Longer cross-border parcel routes increasing exposure to handling damage",
      "Higher cost of international returns and replacements",
      "Comparing packaging specs across domestic UK and EU lanes",
    ],
    examples: [
      "UK DTC brands expanding into DE and NL",
      "Cross-border homeware, beauty, and accessory sellers",
    ],
    stage: "Later EU expansion",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    id: "connect",
    title: "Connect",
    summary: "Bring together order-linked information and damage evidence.",
    detail:
      "Gather order references alongside available damage records from customer support, warehouse logs, and carrier claims so evidence can be linked back to specific SKUs and delivery routes.",
    prototypeNote:
      "Today: the E1 prototype accepts two uploaded lists of damaged order IDs manually. Automated channel connections are planned.",
    engines: ["E1"],
  },
  {
    number: "02",
    id: "baseline",
    title: "Baseline",
    summary:
      "Estimate missing damage and establish the total landed packaging cost baseline using the relevant E1 and E5 capabilities.",
    detail:
      "Use E1 to estimate a reporting-corrected damage rate with a 90% statistical interval, and E5 to model materials, carriage, applicable packaging fees and tax, and expected damage for the current pack.",
    prototypeNote:
      "Today: both the E1 two-list estimator and the E5 landed-cost model can be explored in our working prototype. The integrated Evidence-tier workflow is planned.",
    engines: ["E1", "E5"],
  },
  {
    number: "03",
    id: "candidates",
    title: "Candidates",
    summary: "Identify alternative pack configurations for comparison or testing.",
    detail:
      "Define candidate pack specifications and use the cost model—and later E2 route screening—to prioritise realistic options before committing live order volume.",
    prototypeNote:
      "Today: candidate cost comparisons can be tested in the E5 prototype. E2 staircase drop-test and shock-tag screening is planned for Growth.",
    engines: ["E2", "E5"],
  },
  {
    number: "04",
    id: "protocol",
    title: "Protocol",
    summary:
      "Agree the trial scope, decision criteria, harm budget, and stopping rules.",
    detail:
      "Before testing on live orders, teams document which SKUs and routes are in scope, the maximum tolerable damage risk (harm budget), the damage ceiling, and the conditions for stopping early.",
    engines: ["E3", "E4"],
  },
  {
    number: "05",
    id: "trial",
    title: "Trial",
    summary: "Run monitored live-order trials under the agreed protocol.",
    detail:
      "Planned E3 workflows compare candidate packs on live orders with automatic stopping rules, while future E6 reporting helps 3PL sites distinguish operational variance from packaging effects.",
    engines: ["E3", "E6"],
  },
  {
    number: "06",
    id: "decide",
    title: "Decide",
    summary:
      "Use the evidence and cost comparison to select a pack and record the decision.",
    detail:
      "Combine trial outcomes with landed packaging cost to choose the appropriate pack. Under the planned Growth tier, E4 records the scope, evidence, decision, and reproducibility details as a PackSure AI evidence record.",
    engines: ["E4", "E5"],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "evidence",
    name: "Evidence",
    priceAmount: "£249",
    billingUnit: "/month per brand account",
    onboardingFee: "£450 one-off onboarding",
    limits: ["Up to 3,000 orders/month", "Up to 3 users"],
    rolloutLabel: "Planned from Month 3",
    summary:
      "Planned starting tier for UK online brands establishing reporting-corrected damage baselines and landed packaging cost comparisons.",
    includedFeatures: [
      "Planned connectors",
      "E1 Silent-Damage Estimator",
      "Delivery probe",
      "E5 Total Landed Packaging Cost Optimiser",
      "Hidden-damage report",
    ],
    ctaLabel: "Enquire about Evidence",
  },
  {
    id: "growth",
    name: "Growth",
    priceAmount: "£590",
    billingUnit: "/month per brand account",
    onboardingFee: "£1,100 one-off onboarding",
    limits: ["Up to 15,000 orders/month", "Up to 10 users"],
    rolloutLabel: "Planned from Month 8",
    summary:
      "Planned tier for brands ready to screen untried packs, run monitored live-order trials, and record concluded trial evidence.",
    includedFeatures: [
      "Everything in Evidence",
      "E2 Hazard-Fragility Field Twin",
      "E3 Guarded Adaptive Pack Trials (up to 3 concurrent trials)",
      "E4 Protection Sufficiency Certificate (evidence record)",
      "Packing app",
    ],
    ctaLabel: "Enquire about Growth",
  },
  {
    id: "3pl-network",
    name: "3PL Network",
    priceAmount: "£1,450",
    billingUnit: "/site/month",
    onboardingFee: "£1,200 one-off onboarding",
    limits: ["One multi-client 3PL site", "Unlimited users & client logins"],
    rolloutLabel: "Planned from Month 12",
    summary:
      "Planned tier for multi-client third-party logistics sites separating operational variance from packaging performance.",
    includedFeatures: [
      "Everything in Growth",
      "E6 3PL and Packer Variance Scorecard",
      "Warehouse management integration",
      "Client sub-accounts",
    ],
    ctaLabel: "Enquire about 3PL Network",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "prototype-today",
    question: "What can I see in the prototype today?",
    answer: [
      "Today, you can walk through two working prototype components: the E1 Silent-Damage Estimator two-list prototype and the E5 Total Landed Packaging Cost Optimiser cost model.",
      "The E1 prototype accepts two uploaded lists of damaged order IDs and estimates a reporting-corrected damage rate alongside a 90% statistical interval (which represents statistical uncertainty around the estimate, not an accuracy claim). The E5 cost model recalculates landed packaging cost, tests the damage ceiling, and updates its candidate pack recommendation as inputs change.",
    ],
  },
  {
    id: "capabilities-planned",
    question: "Which capabilities are planned?",
    answer: [
      "Broader channel connections, the one-tap delivery probe, the hidden-damage report, and the full Evidence-tier workflow are planned from Month 3.",
      "E2 Hazard-Fragility Field Twin, E3 Guarded Adaptive Pack Trials (with up to three concurrent trials), E4 Protection Sufficiency Certificate, and the packing app are planned for Growth from Month 8. E6 3PL and Packer Variance Scorecard, warehouse management integration, and client sub-accounts are planned for 3PL Network from Month 12.",
    ],
  },
  {
    id: "data-needed",
    question: "What data does PackSure AI need?",
    answer: [
      "For a demo enquiry via this website, we only ask for basic contact details—never upload order files or personal shipment data through the contact form.",
      "In the working E1 prototype, the input is two lists of damaged order IDs. In the E5 cost model, inputs cover packaging material costs, carriage costs, applicable packaging fee assumptions, and expected damage. Future integrations are planned to connect order-linked damage evidence without storing unnecessary personal details.",
    ],
  },
  {
    id: "request-demo",
    question: "How do I request a demo?",
    answer: [
      "Use the Contact page to request a walkthrough demo. Share your name, work email, and optionally your company, business type, and the planned tier you are most interested in.",
      "When you click a pricing card button, the Contact form prefills that plan for convenience. Submitting the form sends a demo enquiry only—it does not start a checkout or subscription.",
    ],
  },
  {
    id: "subscriptions-onboarding",
    question: "How do the subscriptions and onboarding fees work?",
    answer: [
      "Our published pricing shows planned subscription tiers aligned with business-plan rollout milestones: Evidence at £249/month per brand account (£450 one-off onboarding, planned from Month 3), Growth at £590/month per brand account (£1,100 one-off onboarding, planned from Month 8), and 3PL Network at £1,450/site/month (£1,200 one-off onboarding, planned from Month 12).",
      "Onboarding is a planned one-off fee covering initial setup for the corresponding tier. No checkout, immediate availability, annual discount, or pilot fee is offered through this website; final commercial terms will be confirmed before any subscription begins.",
    ],
  },
  {
    id: "e4-certificate",
    question: "What does a Protection Sufficiency Certificate record?",
    answer: [
      "The planned E4 Protection Sufficiency Certificate is a PackSure AI evidence record designed to document the scope, protocol sign-off, supporting evidence, final packaging decision, audit trail, change control, and reproducibility details of a concluded trial.",
      "It is an internal and commercial evidence record generated within PackSure AI—it is not a statutory, regulatory, or third-party certification.",
    ],
  },
  {
    id: "3pl-billing",
    question: "How is the 3PL Network plan billed?",
    answer: [
      "The planned 3PL Network tier is priced at £1,450/site/month with a £1,200 one-off onboarding fee, planned from Month 12.",
      "Each site subscription covers one multi-client 3PL site with unlimited users and client logins, plus planned client sub-accounts and warehouse management integration.",
    ],
  },
  {
    id: "uk-packaging-fees",
    question:
      "How does the proposed cost model account for applicable UK packaging fees?",
    answer: [
      "The proposed E5 cost model is designed to include relevant UK packaging fees and tax—such as Extended Producer Responsibility (EPR) for packaging and Plastic Packaging Tax (PPT)—where applicable to a brand's packaging materials and volumes, alongside materials, carriage, and expected damage.",
      "PackSure AI supports packaging decisions only. It does not publish specific tax rates, provide tax or legal advice, or file regulatory submissions. Producers remain responsible for their own applicable reporting and tax obligations.",
    ],
    links: [
      {
        label: "GOV.UK: Extended producer responsibility for packaging",
        href: SITE_CONFIG.officialReferences.epr,
        external: true,
      },
      {
        label: "GOV.UK: Plastic Packaging Tax",
        href: SITE_CONFIG.officialReferences.ppt,
        external: true,
      },
    ],
  },
];

export const BUSINESS_TYPE_OPTIONS = [
  "Growth-stage UK online brand",
  "Mid-sized UK online brand",
  "Multi-client 3PL / fulfilment provider",
  "UK brand shipping to Germany / Netherlands",
  "Other",
] as const;

export const PLAN_OPTIONS = [
  "Evidence (£249/month per brand account)",
  "Growth (£590/month per brand account)",
  "3PL Network (£1,450/site/month)",
  "Not sure yet / General walkthrough",
] as const;

export function getPlanOptionFromQuery(param?: string | null): string {
  if (!param) return "";
  const normalized = param.trim().toLowerCase();
  if (normalized === "evidence") return PLAN_OPTIONS[0];
  if (normalized === "growth") return PLAN_OPTIONS[1];
  if (
    normalized === "3pl-network" ||
    normalized === "3pl" ||
    normalized === "3pl_network"
  ) {
    return PLAN_OPTIONS[2];
  }
  return "";
}
