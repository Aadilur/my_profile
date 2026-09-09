import { ArrowUpRight } from "lucide-react";

export default function WomenAndMarketAccess() {
  return (
    <section id="women-and-market-access" aria-labelledby="women-access-title" className="section-rule py-16 md:py-24 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16">
          <div>
            <p className="text-sm font-medium text-primary mb-4">Women, work, and access</p>
            <h2 id="women-access-title" className="text-3xl md:text-4xl font-semibold mb-6">More room for women to take part.</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">Women’s empowerment is something I care about personally. At Fashol, that interest connected to everyday work: supporting women through Shelf and helping make it easier to send produce through Jogaan.</p>
            <a href="#digital-guardian" className="inline-flex items-center gap-2 text-sm font-medium text-primary mt-6 hover:underline">Where I want to take this next <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="divide-y border-y">
            <article className="py-7">
              <p className="text-sm text-muted-foreground mb-2">01 / Fashol Shelf</p>
              <h3 className="text-xl font-semibold mb-3">Supporting women through the product</h3>
              <p className="text-muted-foreground leading-relaxed">I contributed to Fashol Shelf, an initiative that supported women. It is a part of my work that matters to me, beyond the screens themselves, and it strengthened my interest in women’s empowerment.</p>
            </article>
            <article className="py-7">
              <p className="text-sm text-muted-foreground mb-2">02 / Jogaan</p>
              <h3 className="text-xl font-semibold mb-3">Making it easier to send produce</h3>
              <p className="text-muted-foreground leading-relaxed">Jogaan helped women as well as men send produce into the market with less hassle. My design and product work contributed to a service where they could follow what happened to their produce, from receiving to sale.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
