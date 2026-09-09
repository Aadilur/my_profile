import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Building, Calendar, Repeat2, TrendingUp } from "lucide-react";

export default function Experience() {
  const achievements = [
    "Played a key role in helping Fashol raise US$1.1 million from international investors, working closely with the founders on product design and development",
    "Designed Fashol’s in-house ERP for supply chain operations, including product management, order tracking, delivery details, and support workflows",
    "Coordinated with external ERP teams at Pandamart, Chaldal, Daily Shopping, and other major grocery retailers in Bangladesh",
    "Designed the UI/UX for an app used by people with limited digital experience, contributing to BDT 1.5 crore in sales within three months",
    "Designed and helped deliver Jogaan and Banijjo, which reached 35,000+ phone-verified installs",
    "Contributed to Fashol Shelf’s work supporting women, and to Jogaan’s workflows that helped women send produce to market with less hassle",
    "Helped take Hyperfarm from an early product idea to release on Google Play and the Apple App Store",
    "Worked directly with farmers, traders, shop owners, and B2B customers to improve products based on field feedback",
  ];

  return (
    <section id="experience" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="max-w-2xl mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold mb-5">Experience at Fashol</h2>
            <p className="text-muted-foreground leading-relaxed">
              My work spans product design, supply chain operations, and mobile
              app delivery.
            </p>
          </div>
          
          <Card className="mb-8">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2 mb-2">
                    <Building size={18} className="shrink-0" aria-hidden="true" />
                    UI/UX Designer, now User Experience Engineer
                  </CardTitle>
                  <p className="text-lg text-primary">Fashol Dotcom Limited</p>
                </div>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={14} />
                  Jul 2023 - Present · 3+ years
                </p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I joined as a UI/UX designer and took on UX engineering and mobile
                development as the team grew. I worked with founders, operators,
                and retail partners to turn business needs into working products.
              </p>

              <div className="mb-6 rounded-lg border bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Repeat2 size={17} />
                  How I work
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ideate, design, develop, release, gather feedback, and repeat.
                </p>
              </div>
              
              <h4 className="mb-4 flex items-center gap-2">
                <TrendingUp size={18} />
                Key Achievements
              </h4>
              <ul className="space-y-3">
                {achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-muted-foreground">{achievement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building size={18} className="shrink-0" aria-hidden="true" />
                Freelance Mobile App Developer
              </CardTitle>
              <p className="text-muted-foreground">Various Marketplaces</p>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Built mobile apps for freelance clients before joining Fashol.
                That hands-on development experience still shapes how I design
                interfaces and work with engineers.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
