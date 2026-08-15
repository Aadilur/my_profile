import { ArrowDownRight, Briefcase, Quote, Rocket, Users } from "lucide-react";

const guideLinks = [
  {
    href: "#projects",
    title: "What have I actually shipped?",
    description:
      "Live AI, personal finance, and agritech products—with the work on screen.",
    icon: Rocket,
  },
  {
    href: "#jogaan",
    title: "Do I understand users beyond the screen?",
    description:
      "See how field insight shaped Jogaan and Banijjo for farmers and aarots.",
    icon: Quote,
  },
  {
    href: "#experience",
    title: "How do I turn insight into a product?",
    description:
      "My feedback-led loop: ideate, design, develop, release, listen, repeat.",
    icon: Briefcase,
  },
  {
    href: "#references",
    title: "Who can speak to the way I work?",
    description:
      "Hear from leaders and collaborators who have worked with me directly.",
    icon: Users,
  },
];

export default function ReadingGuide() {
  return (
    <section
      aria-labelledby="reading-guide-title"
      className="relative bg-muted/30 py-16 md:py-20"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-foreground px-6 py-9 text-background md:px-10 md:py-12">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-background/55">
                Your shortest path
              </p>
              <h2
                id="reading-guide-title"
                className="mb-5 text-3xl font-semibold tracking-tight md:text-4xl"
              >
                You don&apos;t need to read everything.
              </h2>
              <p className="max-w-md leading-relaxed text-background/70">
                I know this portfolio has a lot to say. You don&apos;t know me
                yet, and your time matters. Start with the question you need
                answered, I&apos;ll take you straight to the evidence.
              </p>
            </div>

            <nav
              aria-label="Portfolio reading guide"
              className="divide-y divide-border/80 px-6 md:px-8"
            >
              {guideLinks.map(({ href, title, description, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="group flex items-start gap-4 py-6 transition-colors hover:text-primary"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium leading-snug">
                      {title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </span>
                  </span>
                  <ArrowDownRight
                    size={18}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-primary"
                  />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
