import { ArrowUpRight, Boxes, ClipboardList, Users } from "lucide-react";
import ProjectScreenshots, { ProjectScreenshot } from "./ProjectScreenshots";

const screenshots: ProjectScreenshot[] = [
  { src: "/screenshots/fashol-erp/products.webp", alt: "Product catalog — edited portfolio sample", label: "Product catalog", caption: "Categories, product variants, units, and active status in one catalog.", device: "desktop" },
  { src: "/screenshots/fashol-erp/orders.webp", alt: "Order tracking — edited portfolio sample", label: "Order tracking", caption: "Track order progress and payment status across the supply chain.", device: "desktop" },
  { src: "/screenshots/fashol-erp/order-details.webp", alt: "Order details and delivery history — edited portfolio sample", label: "Order details", caption: "Items, delivery details, payment totals, and a history of order updates.", device: "desktop" },
  { src: "/screenshots/fashol-erp/agent-profile.webp", alt: "Support agent profile and work history — edited portfolio sample", label: "Support agents", caption: "Account details and the requests handled by a support agent.", device: "desktop" },
];

export default function FasholERP() {
  return (
    <section id="fashol-erp" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-medium text-primary mb-4">Featured work · Fashol Dotcom Limited</p>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">The system behind the supply chain</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-5">
                I designed Fashol’s in-house ERP: the internal system for managing
                products, orders, deliveries, and support work.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Alongside the design work, I coordinated with external ERP teams at
                Pandamart, Chaldal, Daily Shopping, and other major grocery retailers
                in Bangladesh on supply chain requirements.
              </p>
            </div>
            <aside className="rounded-xl bg-foreground p-7 md:p-8 text-background">
              <p className="text-sm text-background/70 mb-3">Contribution to fundraising</p>
              <p className="text-4xl md:text-5xl font-semibold mb-4">US$1.1M</p>
              <p className="leading-relaxed text-background/85">
                I played a key role in helping Fashol raise international investment,
                working closely with the founders on product design and development.
              </p>
            </aside>
          </div>
          <div className="grid md:grid-cols-3 gap-6 border-y mt-10 py-7">
            {[
              { icon: Boxes, title: "Product management", text: "Catalogs, categories, variants, pricing, and product mapping." },
              { icon: ClipboardList, title: "Order operations", text: "Order status, item details, delivery tracking, payments, and claims." },
              { icon: Users, title: "Support workflows", text: "Agent profiles, account settings, and a history of requests handled." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <h3 className="flex items-center gap-2 text-lg mb-3"><Icon size={18} className="text-primary shrink-0" />{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <ProjectScreenshots title="Inside the ERP" screenshots={screenshots} layout="showcase" />
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            Refined portfolio versions of my original designs, with clearer presentation and illustrative data.
            Personal details and business figures have been replaced or hidden.
          </p>
          <a href="#experience" className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-primary">
            More about my role at Fashol <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
