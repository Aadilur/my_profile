import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { analytics } from "../lib/firebase";
import { logContactClick, logProjectView } from "../lib/analytics";
import Header from "../components/Header";

const contactLinks = [
  {
    label: "Email",
    href: "mailto:adolrashid73@gmail.com",
    method: "email",
    external: false,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801874427853",
    method: "whatsapp",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/md-adilur-rashid-418a96171/",
    method: "linkedin",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/Aadilur",
    method: "github",
    external: true,
  },
];

const liveProjects = [
  {
    name: "MMPro",
    displayUrl: "mmpro.my",
    url: "https://mmpro.my",
    description:
      "Personal finance app (Android and web) for tracking expenses, budgets, loans, and investments with offline support and real-time sync.",
  },
  {
    name: "Deshi Ghotok",
    displayUrl: "deshighotok.com",
    url: "https://deshighotok.com",
    description:
      "Bilingual matrimony platform (Bangla and English, web and Android) for Bangladeshis at home and abroad, with privacy controls and verification.",
  },
  {
    name: "Mini Workers",
    displayUrl: "miniworkers.org",
    url: "https://miniworkers.org",
    description:
      "Map-based local platform in Bangladesh connecting people with nearby skilled workers and job opportunities.",
  },
];

const fasholBullets = [
  "Contributed to product design and development supporting a US$1.1M international funding raise.",
  "Designed the in-house ERP (catalogs, orders, deliveries, support) and coordinated with ERP teams at Pandamart, Chaldal, and Daily Shopping.",
  "Designed and helped deliver Jogaan + Banijjo (35,000+ phone-verified installs), Hyperfarm (Android and iOS), and contributed to Fashol Shelf.",
];

const skills = [
  {
    label: "Design",
    value: "UI/UX, User Research, Prototyping, Design Systems, ERP Workflows",
  },
  {
    label: "Engineering",
    value: "React, TypeScript, Flutter, Android, Node.js, REST APIs",
  },
  {
    label: "Tools",
    value: "Figma, Firebase, Git, GitHub",
  },
  {
    label: "AI & Automation",
    value:
      "AI Automation, Agent Skills, Remotion, AI API Integration, Prompt Engineering",
  },
];

const education = [
  {
    title: "Diploma in Computer Science",
    detail: "National Institute of Engineering and Technology",
  },
  {
    title: "Undergraduate studies (not completed)",
    detail:
      "Northern University Bangladesh · Left for practical work experience; plan to resume",
  },
  {
    title: "Mobile App Development & UI/UX Design (2020)",
    detail: "Creative IT Institute",
  },
];

const references = [
  {
    name: "Sakib Hossain",
    role: "Founder & CEO, Fashol",
    email: "sakib@fashol.com",
    linkedin: "https://www.linkedin.com/in/sakibhossainn/",
  },
  {
    name: "Abdullah Arafin",
    role: "Assistant Manager, Product & Finance, Fashol",
    email: null,
    linkedin: "https://www.linkedin.com/in/abdullah-arafin-06360b185/",
  },
  {
    name: "Nafiz Al Sayem",
    role: "Assistant Manager, People & Culture (HR), Fashol",
    email: null,
    linkedin: "https://www.linkedin.com/in/nafizalsayem/",
  },
];

export default function App() {
  useEffect(() => {
    // Firebase Analytics is automatically initialized when imported
    if (analytics) {
      console.log("Firebase Analytics initialized successfully");
    }
  }, []);

  return (
    <div id="top" className="min-h-screen bg-white text-[#111827]">
      <Header />

      <main
        id="main-content"
        className="max-w-[740px] mx-auto px-5 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20"
      >
        <section aria-labelledby="intro-heading">
          <div className="flex items-center sm:items-start justify-between gap-5 sm:gap-6">
            <div className="min-w-0">
              <h1
                id="intro-heading"
                className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-[#111827]"
              >
                Md. Adilur Rashid
              </h1>
              <p className="mt-1.5 text-[15px] text-[#4B5563]">
                <span>UX Engineer &amp; Product Builder</span>
                <span className="hidden sm:inline"> · </span>
                <br className="sm:hidden" />
                <span>Dhaka, Bangladesh</span>
              </p>
            </div>

            <img
              src="/adil_rounded_border.webp"
              alt="Md. Adilur Rashid"
              width={80}
              height={80}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover ring-1 ring-border shrink-0"
            />
          </div>

          <p className="mt-4 text-[15px] leading-[1.65] text-[#374151] max-w-[54ch]">
            UX engineer and product builder with 3+ years of product, ERP, and
            mobile app experience. Currently maintaining three live hobby
            projects while previous Fashol products are no longer live.
          </p>

          <nav
            aria-label="Contact links"
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
          >
            {contactLinks.map((link) => (
              <a
                key={link.method}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => logContactClick(link.method)}
                className="text-[#2563EB] hover:underline underline-offset-4 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </section>

        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="mt-12 pt-10 border-t border-[#E5E7EB] scroll-mt-20"
        >
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2
              id="projects-heading"
              className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7280]"
            >
              Live Projects
            </h2>
            <span className="text-xs text-[#6B7280]">Hobby</span>
          </div>

          <ul className="divide-y divide-[#E5E7EB]">
            {liveProjects.map((project) => (
              <li key={project.name} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[15px] font-semibold text-[#111827]">
                    {project.name}
                  </h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} at ${project.displayUrl}`}
                    onClick={() => logProjectView(project.name)}
                    className="inline-flex items-center gap-1.5 text-sm text-[#2563EB] hover:underline underline-offset-4 shrink-0"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{project.displayUrl}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-1 text-sm leading-[1.6] text-[#4B5563]">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="mt-12 pt-10 border-t border-[#E5E7EB] scroll-mt-20"
        >
          <h2
            id="experience-heading"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7280] mb-5"
          >
            Experience
          </h2>

          <div className="space-y-8">
            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15px] font-semibold text-[#111827]">
                  User Experience Engineer{" "}
                  <span className="font-normal text-[#9CA3AF]">|</span>{" "}
                  <span className="font-normal text-[#374151]">
                    Fashol Dotcom Limited
                  </span>
                </h3>
                <p className="text-xs sm:text-[13px] text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
                  July 2023 - Present · Dhaka, Bangladesh
                </p>
              </div>
              <p className="mt-1.5 text-xs leading-[1.55] text-[#6B7280]">
                Joined as UI/UX Designer. Previous Fashol products listed below
                are no longer live.
              </p>
              <ul className="mt-3 space-y-1.5 list-disc pl-5 text-sm leading-[1.6] text-[#374151] marker:text-[#9CA3AF]">
                {fasholBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15px] font-semibold text-[#111827]">
                  Freelance Mobile App Developer{" "}
                  <span className="font-normal text-[#9CA3AF]">|</span>{" "}
                  <span className="font-normal text-[#374151]">Independent</span>
                </h3>
                <p className="text-xs sm:text-[13px] text-[#6B7280] tabular-nums whitespace-nowrap shrink-0">
                  Before July 2023
                </p>
              </div>
              <p className="mt-2 text-sm leading-[1.6] text-[#374151]">
                Built mobile apps for clients, turning requirements into usable
                interfaces and working features.
              </p>
            </article>
          </div>
        </section>

        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="mt-12 pt-10 border-t border-[#E5E7EB] scroll-mt-20"
        >
          <h2
            id="skills-heading"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7280] mb-5"
          >
            Skills
          </h2>

          <dl className="divide-y divide-[#E5E7EB]">
            {skills.map((skill) => (
              <div
                key={skill.label}
                className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-y-0.5 gap-x-6 text-sm"
              >
                <dt className="font-medium text-[#111827]">{skill.label}</dt>
                <dd className="text-[#374151] leading-[1.6]">{skill.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="education"
          aria-labelledby="education-heading"
          className="mt-12 pt-10 border-t border-[#E5E7EB] scroll-mt-20"
        >
          <h2
            id="education-heading"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7280] mb-5"
          >
            Education
          </h2>

          <ul className="divide-y divide-[#E5E7EB]">
            {education.map((item) => (
              <li key={item.title} className="py-3 first:pt-0 last:pb-0">
                <p className="text-sm font-medium text-[#111827]">
                  {item.title}
                </p>
                <p className="mt-0.5 text-sm text-[#4B5563] leading-[1.55]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="references"
          aria-labelledby="references-heading"
          className="mt-12 pt-10 border-t border-[#E5E7EB] scroll-mt-20"
        >
          <h2
            id="references-heading"
            className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6B7280] mb-5"
          >
            References
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            {references.map((ref) => (
              <div key={ref.name} className="flex flex-col h-full">
                <p className="font-medium text-[#111827]">{ref.name}</p>
                <p className="mt-1 text-[#4B5563] leading-[1.5]">{ref.role}</p>
                <div className="mt-auto pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  {ref.email && (
                    <a
                      href={`mailto:${ref.email}`}
                      className="text-[#2563EB] hover:underline underline-offset-4 break-words"
                    >
                      {ref.email}
                    </a>
                  )}
                  <a
                    href={ref.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2563EB] hover:underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-14 pt-6 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#6B7280]">
          <p className="break-words leading-[1.6]">
            <span>Dhamrai, Dhaka, Bangladesh · +880 1874 427853</span>
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            <a
              href="mailto:adolrashid73@gmail.com"
              onClick={() => logContactClick("email")}
              className="underline decoration-[#D1D5DB] hover:text-[#111827] hover:decoration-[#111827] underline-offset-4 transition-colors"
            >
              adolrashid73@gmail.com
            </a>
          </p>
          <p className="whitespace-nowrap shrink-0">© 2026 Md. Adilur Rashid</p>
        </footer>
      </main>
    </div>
  );
}
