/**
 * Copy for the studio's "Research directions" section (under the pipeline film on /). Plain, calm, specific: where
 * the research is heading, then the mission behind it. Copy rule (as for the film and the evidence page): present
 * directions as investigations, never as solved capabilities. The four direction cards are kept close in length
 * (about 48 words each), and so are the two browsing lanes (about 31 words each), so each row reads evenly.
 */

export const PROSPECTS = {
  eyebrow: "Current Goals",
  title: "Expanding the boundaries of visual intelligence",
  lede:
    "Every mockup on this page is made on free, low-token APIs: a few small model calls, curated visual knowledge " +
    "and code that checks the result. Working inside that limit shapes how the system thinks, and these are the " +
    "concrete directions we are building next as foundational research.",
  status: "Ongoing Updates",
  items: [
    {
      name: "Motion with intent",
      body:
        "We review pages with graphic and motion designers to evaluate motion in structure and layout. Those " +
        "reviews build a library of motion components and static interactions—scored by visual domain, frequency " +
        "and placement—so movement is weighed alongside type, colour and layout rather than added at random.",
    },
    {
      name: "Relevance at the source",
      body:
        "Search gathering brings off-brief pages that CLIP clustering currently filters out after the fact. We are " +
        "investigating AI page parsing in the style of Firecrawl so the system reads each gathered page at the " +
        "source and keeps only relevant visual knowledge.",
    },
    {
      name: "Style-aware agents",
      body:
        "Each routed visual domain can carry reusable skills alongside the mockup so connected agents apply your " +
        "design language in their own work, while a specialised inspector checks your product component by " +
        "component—buttons, cards and typography—against deterministic rules.",
    },
    {
      name: "Culturally rooted design",
      body:
        "Regional and niche styles lose the most when AI averages everything together. We are expanding our " +
        "visual domains—keeping design language separate from personalisation—to preserve local print traditions, " +
        "craft, signage and seasonal or street palettes as distinct visual domains instead of blending them away.",
    }
  ],
  goal: {
    tag: "Our mission",
    lead: "Transitioning to World Watercolour Web",
    body:
      "Good designs should be cheap, quick and measurably effective, not a luxury gated behind large teams or " +
      "expensive tools. When every small business, studio and side project can afford real visual direction, the " +
      "web gets richer—more sites that look like themselves, distinct and purposeful instead of converging on the " +
      "same averaged AI template.",
    split:
      "The modern web is splitting in two: structured data for agents and visual experiences for humans. As AI " +
      "generates more of the internet, we are building for the human side—combining curated visual knowledge with " +
      "deterministic checks so creative diversity and cultural identity survive at scale.",
    lanes: [
      {
        name: "Browsing for agents",
        body:
          "Pages read by machines: structured, fast and plain, built for extraction and action. Here visual knowledge " +
          "should travel as reusable context, so AI systems stop reconstructing design from scratch.",
        ours: false,
      },
      {
        name: "Browsing for humans",
        body:
          "The pages people choose to visit. As AI shapes more of the web, these should stay distinctive, culturally " +
          "relevant and visually diverse, never averaged into one safe look.",
        ours: true,
      },
    ],
    closing: "A more capable AI. A way more expressive web. A more dynamically creative future.",
  },
} as const;
