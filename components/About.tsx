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
              <h3 className="text-2xl font-semibold mb-5">Designing around the way people work.</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I joined Fashol as a UI/UX designer and grew into a UX
                engineering role. I designed internal tools for the supply chain,
                worked on mobile apps, and helped take products from early
                ideas to release.
              </p>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                I work directly with farmers, traders, shop owners, and B2B
                customers. I watch how they do their work, ask where they get
                stuck, and use that feedback to improve the product. I also use
                AI tools to explore ideas and build prototypes faster.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                I’m particularly interested in women’s empowerment: making it
                easier to earn, take part in the market, and ask for help.
                My next focus is Digital Guardian, a personal safety app I want
                to build with the people it is meant to help. Longer term, I
                hope to build SOSSS (School of Science Sports and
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
                    Understand the problem, design the flow, build it, and improve it with feedback.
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
