import { Card, CardContent } from "./ui/card";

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
    <section id="about" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10">About Me</h2>

          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-5">Adapt quickly. Build what matters.</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Over 3+ years at Fashol, my work evolved from UI design into UX
                engineering, mobile app development, product thinking, and
                AI assisted delivery. I use prompt engineering to explore and
                prototype faster, then apply product judgment to turn an idea
                into something people can actually use.
              </p>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                My process stays close to the user: ideate, design, develop,
                release, listen, and return to the idea with better evidence. I
                have worked directly with farmers, beparis, shop owners, and B2B
                customers. I watch how they work, listen to their feedback, and
                translate it into simpler product decisions.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                My ultimate goal is to build SOSSS (School of Science Sports and
                Safety). I want it to become a technology focused university
                that changes how education is delivered.
              </p>
            </div>

            <Card>
              <CardContent className="p-6">
                <h4 className="text-lg mb-4">Core Skills</h4>
                <div className="grid grid-cols-2 gap-x-6">
                  {skills.map((skill, index) => (
                    <span key={index} className="border-b border-border/70 py-2.5 text-sm text-muted-foreground">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm font-medium mb-2">
                    How I work
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Ideate, design, develop, release, gather feedback, and repeat.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-14 grid gap-8 border-t border-border pt-10 md:grid-cols-[1.25fr_0.75fr] md:items-start">
            <div>
              <h3 className="text-2xl font-semibold mb-4">A small experiment in selling an idea</h3>
              <p className="text-muted-foreground leading-relaxed">
                After losing BDT 5,000 while learning to trade, I turned my
                mistakes into something useful. I wrote <cite>Psychology of a
                Trader</cite>, created the offer, and tested whether I could find
                an audience willing to pay for it. I paused the campaign when
                replying to every customer became difficult to sustain. The
                experiment proved that I could validate demand, communicate
                value, and recognize where an operation needed to scale.
              </p>
            </div>

            <dl className="grid border-y border-border sm:grid-cols-3 md:grid-cols-1 md:border-y-0">
              <div className="py-4 md:border-t md:pt-4">
                <dt className="text-sm text-muted-foreground">Copies sold</dt>
                <dd className="mt-1 text-xl font-semibold">81</dd>
              </div>
              <div className="border-t border-border py-4 sm:border-l sm:border-t-0 sm:pl-4 md:border-l-0 md:border-t md:pl-0">
                <dt className="text-sm text-muted-foreground">Revenue</dt>
                <dd className="mt-1 text-xl font-semibold">BDT 14,000+</dd>
              </div>
              <div className="border-t border-border py-4 sm:border-l sm:border-t-0 sm:pl-4 md:border-l-0 md:border-t md:pl-0">
                <dt className="text-sm text-muted-foreground">Ad spend</dt>
                <dd className="mt-1 text-xl font-semibold">About BDT 4,000</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
