export interface JournalArticle {
  slug: string;
  category: "Surfing Culture" | "Board Care" | "Destinations" | "Surfing Guides";
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  body: string[];
  isSample: true;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "reading-morning-wind-and-tide",
    category: "Surfing Guides",
    title: "Reading Morning Wind and Tide Windows",
    excerpt:
      "How subtle shifts in offshore breeze and mid-tide push shape cleaner faces before midday.",
    readTime: "4 min read",
    date: "Sample Issue · Autumn",
    isSample: true,
    body: [
      "Sample editorial content: Most memorable sessions begin long before waxing a rail. Watching how a low-tide sandbar responds to an incoming push reveals where peaks will form twenty minutes later.",
      "Pair lighter glassed shortboards with crisp offshore mornings, and keep a higher-volume fish or mid-length ready when cross-shore texture softens the shoulder.",
    ],
  },
  {
    slug: "caring-for-hand-glassed-rails",
    category: "Board Care",
    title: "Caring for Hand-Glassed Rails Between Swells",
    excerpt:
      "Simple storage, sun-protection, and ding-check habits that keep your quiver responsive for seasons.",
    readTime: "3 min read",
    date: "Sample Issue · Workshop",
    isSample: true,
    body: [
      "Sample editorial content: Prolonged heat inside a parked car or direct midday UV degrades resin clarity faster than heavy surf. Rinse salt crystals with fresh water and store boards in breathable canvas sleeves.",
      "Before putting a board away, run your fingertips along the tail and fin boxes—catching a hairline fracture early prevents water intrusion and preserves core weight.",
    ],
  },
  {
    slug: "cold-water-point-breaks-north-coast",
    category: "Destinations",
    title: "Cold-Water Point Breaks Along the Northern Headlands",
    excerpt:
      "Notes from a quiet week chasing long, fog-laced rights with a single-fin longboard and a twin fish.",
    readTime: "5 min read",
    date: "Sample Issue · Field Notes",
    isSample: true,
    body: [
      "Sample editorial content: Dawn arrives slowly beneath coastal mist. With fewer footsteps on the trail and long-period swell wrapping around basalt points, patience rewards those who pack two distinct outlines.",
      "A 9'2\" single fin turns waist-high walls into unhurried canvas, while a twin-fin fish unlocks speed when the tide drops and the inside section steepens.",
    ],
  },
  {
    slug: "why-volume-distribution-matters",
    category: "Surfing Culture",
    title: "Why Volume Distribution Matters More Than Total Liters",
    excerpt:
      "Understanding foam placement under your chest versus a refined tail foil for effortless paddling.",
    readTime: "4 min read",
    date: "Sample Issue · Shaping",
    isSample: true,
    body: [
      "Sample editorial content: Two boards with identical liter numbers can feel worlds apart in the water. Carrying subtle thickness forward under the sternum improves wave entry without forcing thick, boxy rails at the tail.",
      "When choosing your next board, consider where you want support—under your chest for early entry, or pared down through the tail for sharp, responsive turns.",
    ],
  },
];
