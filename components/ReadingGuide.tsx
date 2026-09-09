import { ArrowUpRight } from "lucide-react";

const guideLinks = [
  { href: "#fashol-erp", title: "Systems & operations", description: "Fashol’s ERP and retail partner work" },
  { href: "#jogaan", title: "Research & mobile products", description: "Jogaan, Banijjo, and the people behind them" },
  { href: "#women-and-market-access", title: "Women & market access", description: "The part of this work I care deeply about" },
  { href: "#digital-guardian", title: "My next move", description: "Digital Guardian · Concept and planning" },
];

export default function ReadingGuide() {
  return (
    <nav aria-label="Explore selected work" className="pb-10 md:pb-14">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guideLinks.map(({ href, title, description }, index) => (
            <a href={href} key={href} className="group border-b border-border pb-5 hover:border-primary transition-colors">
              <div className="flex justify-between items-center text-primary mb-3"><span className="text-sm">0{index + 1}</span><ArrowUpRight size={17} aria-hidden="true" /></div>
              <p className="font-medium group-hover:text-primary">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{description}</p>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
