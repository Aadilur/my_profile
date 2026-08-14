import { Archive, ExternalLink, Globe2, Sparkles, Wallet } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import ProjectScreenshots, { ProjectScreenshot } from "./ProjectScreenshots";

type LiveProject = {
  title: string;
  type: string;
  description: string;
  url: string;
  linkLabel: string;
  tags: string[];
  icon: typeof Globe2;
  screenshots: ProjectScreenshot[];
};

const liveProjects: LiveProject[] = [
  {
    title: "AI Point BD",
    type: "Live web product",
    description:
      "A Bengali-first marketing workspace for small businesses. I worked on a product experience that brings AI-assisted post images and captions, image refinement, background removal, scheduling, and Facebook publishing into one simpler workflow.",
    url: "https://aipointbd.com/",
    linkLabel: "Visit AI Point BD",
    tags: ["AI Product", "Bangla UX", "Social Publishing"],
    icon: Sparkles,
    screenshots: [
      {
        src: "/screenshots/aipointbd/image generation.png",
        alt: "AI Point BD image generation workspace",
        device: "desktop",
      },
      {
        src: "/screenshots/aipointbd/built in photo editor.png",
        alt: "AI Point BD built-in photo editor",
        device: "desktop",
      },
    ],
  },
  {
    title: "MMPro",
    type: "Live Android app",
    description:
      "An Android-first personal finance product I worked on for tracking accounts, expenses, budgets, loans, recurring payments, and investments. It supports offline use, privacy controls, analytics, and live sync with a web experience.",
    url: "https://mmpro.my/",
    linkLabel: "View MMPro",
    tags: ["Android", "Personal Finance", "Cross-device UX"],
    icon: Wallet,
    screenshots: [
      {
        src: "/screenshots/mmpro/home screen.png",
        alt: "MMPro personal finance dashboard",
        device: "mobile",
      },
      {
        src: "/screenshots/mmpro/loan.png",
        alt: "MMPro loan and debt management",
        device: "mobile",
      },
      {
        src: "/screenshots/mmpro/ai usage ss.png",
        alt: "MMPro AI-assisted finance experience",
        device: "mobile",
      },
      {
        src: "/screenshots/mmpro/web view.png",
        alt: "MMPro mobile and web access",
        device: "desktop",
      },
    ],
  },
  {
    title: "Fashol Website",
    type: "Live website",
    description:
      "A customer-facing website I worked on for Fashol, presenting its safe and sustainable food supply chain to farmers, buyers, logistics partners, and regional markets.",
    url: "https://fashol.com/",
    linkLabel: "Visit Fashol",
    tags: ["Website", "Agritech", "B2B Experience"],
    icon: Globe2,
    screenshots: [
      // { src: "/screenshots/fashol-web-01.png", alt: "Fashol website", device: "desktop" },
    ],
  },
];

const archivedFasholWork = [
  "Hyperfarm Global",
  "Fashol ERP",
  "Fashol B2A Admin",
  "Fashol Retail",
  "Fashol Shelf",
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground mb-3">
              Current product work
            </p>
            <h2 className="text-3xl md:text-4xl mb-4">Live products built for real users</h2>
            <p className="text-muted-foreground leading-relaxed">
              My current work spans AI-assisted marketing, personal finance,
              and agritech. Each product calls for a different mix of UX,
              engineering, rapid prototyping, and direct user understanding.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-12">
            {liveProjects.map((project) => {
              const Icon = project.icon;

              return (
                <Card key={project.title} className="h-full flex flex-col overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Icon size={21} />
                      </div>
                      <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800">
                        Live
                      </Badge>
                    </div>
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {project.type}
                    </p>
                    <CardTitle>{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1">
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <ProjectScreenshots
                      title={`${project.title} screenshots`}
                      screenshots={project.screenshots}
                      compact
                    />
                    <div className="mt-auto pt-2">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary/70 transition-colors"
                      >
                        {project.linkLabel}
                        <ExternalLink size={15} />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="rounded-xl border bg-background p-6 md:p-8">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                <Archive size={19} />
              </div>
              <div>
                <h3 className="text-lg mb-1">Other Fashol systems I worked on</h3>
                <p className="text-sm text-muted-foreground">
                  These products are currently unavailable, so they are kept as
                  a record of my experience rather than presented as live demos.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {archivedFasholWork.map((project) => (
                <span key={project} className="inline-flex items-center rounded-full border px-3 py-1.5 text-sm text-muted-foreground">
                  {project}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
