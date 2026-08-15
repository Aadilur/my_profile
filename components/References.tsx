import { ExternalLink, Linkedin, Mail, Users } from "lucide-react";

const references = [
  {
    name: "Sakib Hossain",
    role: "Founder & CEO",
    company: "Fashol",
    linkedin: "https://www.linkedin.com/in/sakibhossainn/",
    email: "sakib@fashol.com",
  },
  {
    name: "Abdullah Arafin",
    role: "Assistant Manager, Product & Finance",
    company: "Fashol",
    linkedin: "https://www.linkedin.com/in/abdullah-arafin-06360b185/",
  },
  {
    name: "Nafiz Al Sayem",
    role: "Assistant Manager, People & Culture (HR)",
    company: "Fashol",
    linkedin: "https://www.linkedin.com/in/nafizalsayem/",
  },
];

export default function References() {
  return (
    <section id="references" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-2xl mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold mb-5">People who know my work</h2>
            <p className="text-muted-foreground leading-relaxed">
              Leaders and collaborators who can speak to my contribution,
              adaptability, and product work at Fashol.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {references.map((reference, index) => (
              <article
                key={reference.name}
                className={`rounded-xl border border-border/80 bg-card p-6 ${
                  index === 0 ? "border-primary/25" : ""
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Users size={16} className="shrink-0 text-primary" aria-hidden="true" />
                  <h3 className="text-lg font-medium">{reference.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed min-h-[2.5rem]">
                  {reference.role}
                </p>
                <p className="text-sm font-medium mt-1 mb-5">{reference.company}</p>

                <div className="flex flex-col gap-3 border-t pt-4">
                  {reference.email && (
                    <a
                      href={`mailto:${reference.email}`}
                      className="inline-flex items-center gap-2 text-sm hover:text-primary/70 transition-colors"
                    >
                      <Mail size={15} />
                      {reference.email}
                    </a>
                  )}
                  <a
                    href={reference.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm hover:text-primary/70 transition-colors"
                  >
                    <Linkedin size={15} />
                    LinkedIn
                    <ExternalLink size={13} className="ml-auto" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
