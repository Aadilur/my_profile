import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Building, Calendar, Repeat2, TrendingUp } from "lucide-react";

export default function Experience() {
  const achievements = [
    "Adapted from UI designer to UX engineer, mobile app developer, and AI-assisted product builder as the business needed",
    "Turned ideas into working releases through a continuous ideate → design → develop → release → feedback loop",
    "Worked directly with farmers, beparis, shop owners, and B2B customers to turn field feedback into product decisions",
    "Solely designed the UI/UX of an app for non-tech-savvy users, contributing to BDT 1.5 crore in sales within 3 months",
    "Helped take Hyperfarm from product idea to a published mobile app on both Google Play and the Apple App Store",
    "Helped secure USD 1.1M investment by designing impactful user-first products and working closely with the founders",
    "Used prompt engineering and AI-assisted workflows to rapidly prototype and revamp the Fashol website in 6 days",
  ];

  return (
    <section id="experience" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground mb-3">
              Experience
            </p>
            <h2 className="text-3xl md:text-4xl mb-4">How my role evolved</h2>
            <p className="text-muted-foreground leading-relaxed">
              I moved wherever the product needed me—from visual design to
              research, UX engineering, mobile development, and release.
            </p>
          </div>
          
          <Card className="mb-8">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2 mb-2">
                    <Building size={20} />
                    UI/UX Designer → User Experience Engineer
                  </CardTitle>
                  <p className="text-lg text-primary">Fashol Dotcom Limited</p>
                </div>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Calendar size={14} />
                  Jul 2023 - Present · 3+ years
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I grew with the problems at Fashol—moving across design,
                research, engineering, mobile development, and product delivery.
                My responsibility extended beyond screens: understand the field,
                build the right solution quickly, release it, and learn directly
                from the people using it.
              </p>

              <div className="mb-6 rounded-lg border bg-muted/40 p-4">
                <p className="flex items-center gap-2 text-sm font-medium mb-2">
                  <Repeat2 size={17} />
                  How I work
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ideate → Design → Develop → Release → Feedback → Ideate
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
                <Building size={20} />
                Freelance Mobile App Developer
              </CardTitle>
              <p className="text-muted-foreground">Various Marketplaces</p>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                Started my career as a freelance mobile application developer, working across 
                various platforms and building applications for diverse clients. This experience 
                laid the foundation for my transition into UI/UX design and product development.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
