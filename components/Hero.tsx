import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { handleDownloadCV } from "../lib/cv-generator";
import { logContactClick } from "../lib/analytics";

const contributions = [
  { value: "US$1.1M", label: "International funding I helped Fashol raise", href: "#fashol-erp" },
  { value: "In-house ERP", label: "Supply chain system I designed at Fashol", href: "#fashol-erp" },
  { value: "35,000+", label: "Phone-verified installs across Jogaan + Banijjo", href: "#jogaan" },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero-surface pt-32 pb-12 md:pt-40 md:pb-16 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-sm font-medium text-primary mb-5">User Experience Engineer & Product Builder</p>
              <h1 id="hero-title" className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight mb-6">Md. Adilur<br />Rashid<span className="text-primary">.</span></h1>
              <p className="text-xl sm:text-2xl leading-snug font-medium max-w-xl mb-5">From field research to products people use.</p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                I design supply chain systems and mobile apps at Fashol.
                I work with farmers, sellers, and operations teams to understand
                their work, then help turn that understanding into useful products.
              </p>
              <div className="flex flex-wrap gap-3 mt-7">
                <Button asChild size="lg"><a href="#fashol-erp">Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a></Button>
                <Button variant="outline" size="lg" onClick={handleDownloadCV}><Download size={17} aria-hidden="true" /> Download CV</Button>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-3 mt-6 text-sm text-muted-foreground">
                <a href="mailto:adolrashid73@gmail.com" onClick={() => logContactClick("hero_email")} className="inline-flex items-center gap-1.5 hover:text-primary"><Mail size={16} aria-hidden="true" /> Email</a>
                <a href="https://www.linkedin.com/in/md-adilur-rashid-418a96171/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary"><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
                <a href="https://github.com/Aadilur" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary"><Github size={16} aria-hidden="true" /> GitHub</a>
                <a href="https://wa.me/8801874427853" target="_blank" rel="noopener noreferrer" onClick={() => logContactClick("hero_whatsapp")} className="inline-flex items-center gap-1.5 hover:text-primary"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
              </div>
            </div>
            <aside className="rounded-2xl bg-slate-950 text-white overflow-hidden">
              <div className="p-7 sm:p-9">
                <div className="flex justify-between gap-4 text-sm text-slate-300 mb-7"><span>Based in Dhaka, Bangladesh</span><span className="text-blue-300">3+ years at Fashol</span></div>
                <ImageWithFallback src="/adil_rounded_border.webp" alt="Md. Adilur Rashid" width={320} height={320} className="w-56 h-56 sm:w-64 sm:h-64 mx-auto object-contain" />
                <p className="text-xl leading-snug mt-7 mb-3">Good design starts with listening.</p>
                <p className="text-slate-300 leading-relaxed">I care about work that gives people more independence, especially women who face barriers to earning and taking part in the market.</p>
              </div>
              <a href="#women-and-market-access" className="flex items-center justify-between gap-3 px-7 py-5 sm:px-9 border-t border-white/15 text-sm text-blue-200 hover:bg-white/5">Women, work, and access <ArrowUpRight size={18} aria-hidden="true" /></a>
            </aside>
          </div>
          <div className="grid sm:grid-cols-3 mt-12 md:mt-16 border-y border-border">
            {contributions.map(({ value, label, href }, index) => (
              <a key={value} href={href} className={`group py-6 ${index > 0 ? "border-t sm:border-t-0 sm:border-l sm:pl-7" : ""} sm:pr-6`}>
                <div className="flex items-center justify-between gap-3"><p className="text-2xl sm:text-3xl font-semibold tracking-tight">{value}</p><ArrowUpRight size={18} className="text-primary group-hover:translate-x-0.5 transition-transform" aria-hidden="true" /></div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{label}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
