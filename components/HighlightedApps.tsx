import { Apple, Smartphone, Store } from "lucide-react";
import ProjectScreenshots, { ProjectScreenshot } from "./ProjectScreenshots";
import { Badge } from "./ui/badge";

type HighlightedApp = {
  title: string;
  status: string;
  description: string;
  tags: string[];
  icon: typeof Smartphone;
  screenshots: ProjectScreenshot[];
};

const highlightedApps: HighlightedApp[] = [
  {
    title: "Jogaan",
    status: "Farmer & bepari app · Previous release",
    description:
      "A farmer-facing product for checking wholesale prices, comparing price history, finding markets, and following what happened to produce after it entered the supply chain.",
    tags: ["Agritech", "Android", "Price intelligence"],
    icon: Smartphone,
    screenshots: [
      { src: "/screenshots/jogan 1.webp", alt: "Jogaan role selection", device: "mobile" },
      { src: "/screenshots/jogan 2.webp", alt: "Jogaan produce discovery", device: "mobile" },
      { src: "/screenshots/jogan 3.webp", alt: "Jogaan wholesale price and history view", device: "mobile" },
      { src: "/screenshots/jogan 7.webp", alt: "Jogaan wholesale market list", device: "mobile" },
      { src: "/screenshots/jogan 10.webp", alt: "Jogaan sale history", device: "mobile" },
      { src: "/screenshots/jogan 4.webp", alt: "Jogaan product details", device: "mobile" },
      { src: "/screenshots/jogan 6.webp", alt: "Jogaan market price details", device: "mobile" },
      { src: "/screenshots/jogan 8.webp", alt: "Jogaan market information", device: "mobile" },
      { src: "/screenshots/jogan 11.webp", alt: "Jogaan produce sale details", device: "mobile" },
      { src: "/screenshots/jogan 12.webp", alt: "Jogaan farmer product tracking", device: "mobile" },
    ],
  },
  {
    title: "Banijjo MVP",
    status: "Aarot operations MVP · Previous release",
    description:
      "A focused MVP for the aarot-side workflow connected to Jogaan: receive produce, capture weight from a digital scale or manual input, manage inventory, record sales, and send updates back to farmers.",
    tags: ["MVP", "Aarot operations", "POS + SMS"],
    icon: Store,
    screenshots: [
      { src: "/screenshots/redacted/banijjo-1.webp", alt: "Banijjo sales list with phone numbers blurred", device: "mobile" },
      { src: "/screenshots/redacted/banijjo-4.webp", alt: "Banijjo inventory agents with phone numbers blurred", device: "mobile" },
      { src: "/screenshots/banijjo 3.webp", alt: "Banijjo inventory view", device: "mobile" },
      { src: "/screenshots/banijjo 5.webp", alt: "Banijjo daily financial summary", device: "mobile" },
      { src: "/screenshots/redacted/banijjo-6.webp", alt: "Banijjo requests with phone numbers blurred", device: "mobile" },
    ],
  },
  {
    title: "Hyperfarm",
    status: "Published on Google Play + Apple App Store",
    description:
      "A consumer shopping app I helped bring from product idea to published mobile experience, with catalog browsing, favorites, cart, checkout, order history, and account flows.",
    tags: ["Android", "iOS", "Commerce"],
    icon: Apple,
    screenshots: [
      { src: "/screenshots/hyper farm 2.webp", alt: "Hyperfarm product listing", device: "mobile" },
      { src: "/screenshots/hyper farm 4.webp", alt: "Hyperfarm product catalog", device: "mobile" },
      { src: "/screenshots/hyper farm 6.webp", alt: "Hyperfarm order history", device: "mobile" },
      { src: "/screenshots/redacted/hyper-farm-7.webp", alt: "Hyperfarm account with phone number blurred", device: "mobile" },
      { src: "/screenshots/hyper farm 9.webp", alt: "Hyperfarm checkout and payment", device: "mobile" },
    ],
  },
];

export default function HighlightedApps() {
  return (
    <section id="mobile-apps" className="py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10">
            <p className="section-kicker mb-4">
              Highlighted mobile work
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-5">Three apps, three different user needs</h2>
            <p className="text-muted-foreground leading-relaxed">
              A public screenshot selection from Jogaan, Banijjo, and Hyperfarm. I worked across product thinking, UX, UI, mobile development, release, and feedback—not only one narrow role.
            </p>
            <p className="text-xs text-muted-foreground mt-4">
              Phone numbers are blurred in screenshots that contain operational contact details.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {highlightedApps.map(({ title, status, description, tags, icon: Icon, screenshots }) => (
              <article key={title} className="min-w-0 rounded-xl border border-border/80 bg-card p-6 flex flex-col shadow-sm transition-shadow hover:shadow-md">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={21} />
                  </div>
                  <p className="min-w-0 max-w-[70%] text-right text-xs text-muted-foreground leading-snug break-words">
                    {status}
                  </p>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {description}
                </p>
                <div className="flex flex-wrap gap-2 mb-1">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <ProjectScreenshots
                  title={`${title} screens`}
                  screenshots={screenshots}
                  compact
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
