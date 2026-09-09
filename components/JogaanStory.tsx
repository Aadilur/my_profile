import {
  Bell,
  Check,
  MapPin,
  PauseCircle,
  Printer,
  Scale,
  Smartphone,
  Store,
  Users,
} from "lucide-react";

const impact = [
  { value: "35,000+", label: "phone-verified installs", icon: Users },
  { value: "13", label: "major wholesale markets", icon: MapPin },
  { value: "Up to 40", label: "SKU prices updated daily", icon: Scale },
];

const farmerBenefits = [
  "See real-time wholesale prices and price history before choosing where to sell",
  "Know when produce is received at the aarot and when it is sold",
  "Receive updates through app notifications and SMS",
  "Make better price and logistics decisions with less uncertainty",
];

export default function JogaanStory() {
  return (
    <section id="jogaan" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6">
              From the farmer to the wholesale market
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Jogaan and Banijjo were two parts of the same workflow. Jogaan
              helped farmers and traders understand market prices and follow
              their produce. Banijjo helped the aarot (wholesale market agent) receive, weigh, sell, and
              report that produce back to the farmer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 border-y mb-12">
            {impact.map(({ value, label, icon: Icon }, index) => (
              <div
                key={value}
                className={`py-6 ${index > 0 ? "sm:border-l sm:pl-6" : ""}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Icon size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                  <p className="text-2xl font-medium">{value}</p>
                </div>
                <p className="text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="rounded-xl border border-border/80 bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Smartphone size={18} className="shrink-0" aria-hidden="true" />
                <h3 className="text-xl">Jogaan</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                The farmer-facing side: wholesale price discovery, price
                history, product sourcing, and visibility after produce enters
                the market.
              </p>
            </div>

            <div className="rounded-xl border border-border/80 bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Store size={18} className="shrink-0" aria-hidden="true" />
                <h3 className="text-xl">Banijjo MVP</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A focused MVP for the aarot side: receive and sell products,
                record weight from a digital scale or manual input, print
                receipts, and send the result to farmers.
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><Printer size={14} /> POS printing</span>
                <span className="inline-flex items-center gap-1.5"><Scale size={14} /> Weight capture</span>
                <span className="inline-flex items-center gap-1.5"><Bell size={14} /> Notification + SMS</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 mb-12">
            <div>
              <h3 className="text-xl mb-5">What changed for farmers and sellers</h3>
              <ul className="space-y-4">
                {farmerBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-muted-foreground leading-relaxed">
                    <Check size={15} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-muted-foreground leading-relaxed">This included women sending produce through Jogaan. Helping make that process easier is one reason this work has stayed with me.</p>
            </div>

            <blockquote className="rounded-xl bg-muted p-6 md:p-8">
              <p className="text-xl leading-relaxed mb-4">
                I cannot forget the farmers who cried with happiness when they
                could finally see that their produce had been received and sold.
              </p>
              <footer className="text-sm text-muted-foreground">
                The watermelon seasons of 2024 and 2025 were the project&apos;s golden moment.
              </footer>
            </blockquote>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 md:p-6 mb-10">
            <h3 className="mb-2 flex items-center gap-2 font-medium text-amber-950">
              <PauseCircle size={16} className="shrink-0 text-amber-800" aria-hidden="true" />
              Current status
            </h3>
            <p className="text-sm text-amber-900 leading-relaxed">
              Jogaan was free to use. The difficult operational work was
              keeping up to 40 daily SKU prices current across 13 wholesale
              markets, including Dhaka, Chattogram, Barishal, and Rajshahi.
              The product is currently unavailable while management
              reconsiders its future, but I still believe this connected
              model can help digitise Bangladesh&apos;s agricultural trade.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
