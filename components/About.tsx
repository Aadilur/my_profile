import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

export default function About() {
  const skills = [
    "Adaptability",
    "UI/UX Design",
    "UX Engineering",
    "Mobile App Development",
    "Product Strategy",
    "Direct User Research",
    "Rapid Prototyping",
    "Prompt Engineering",
    "React",
    "React Native",
    "Node.js",
    "AI Chatbot",
    "AI API Integration",
    "Messenger Chat Automation",
    "Figma",
    "Adobe Creative Suite",
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center mb-14">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight mb-5">Adapt quickly. Build what matters.</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Over 3+ years at Fashol, my work evolved from UI design into UX
                engineering, mobile app development, product thinking, and
                AI-assisted delivery. I use prompt engineering to explore and
                prototype faster, then apply product judgment to turn an idea
                into something people can actually use.
              </p>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                My process stays close to the user: ideate, design, develop,
                release, listen, and return to the idea with better evidence. I
                have worked directly with farmers, beparis, shop owners, and B2B
                customers—watching how they work, hearing their feedback, and
                translating it into simpler product decisions.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                My ultimate goal is to build SOSSS (School of Science Sports and
                Safety) - a true tech-based university that will revolutionize
                education.
              </p>
            </div>

            <Card className="shadow-md">
              <CardContent className="p-6">
                <h4 className="text-lg mb-4">Core Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
                    Continuous product loop
                  </p>
                  <p className="font-medium leading-relaxed">
                    Ideate → Design → Develop → Release → Feedback → Ideate
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
