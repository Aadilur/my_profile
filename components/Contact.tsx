import { ArrowRight, Github, Mail, MapPin, MessageCircle } from "lucide-react";
import { logContactClick } from "../lib/analytics";
import { Button } from "./ui/button";

const email = "adolrashid73@gmail.com";
const whatsappUrl = "https://wa.me/8801874427853";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl bg-primary text-primary-foreground px-6 py-10 md:px-12 md:py-14 shadow-xl shadow-primary/10">
            <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:items-end">
              <div className="max-w-2xl">
                <p className="section-kicker section-kicker-on-primary mb-4">
                  Contact
                </p>
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-5">Let&apos;s build something useful</h2>
                <p className="text-primary-foreground/70 leading-relaxed">
                  I&apos;m open to product, UX engineering, and mobile opportunities where
                  understanding users and shipping practical solutions both matter.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90"
                  onClick={() => {
                    logContactClick("email");
                    window.location.href = `mailto:${email}`;
                  }}
                >
                  <Mail size={18} className="mr-2" />
                  Email me
                  <ArrowRight size={15} className="ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  onClick={() => {
                    logContactClick("whatsapp");
                    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
                  }}
                >
                  <MessageCircle size={18} className="mr-2" />
                  WhatsApp
                </Button>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mt-10 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/70">
              <a
                href={`mailto:${email}`}
                onClick={() => logContactClick("email")}
                className="min-w-0 inline-flex items-center gap-2 break-words hover:text-primary-foreground transition-colors"
              >
                <Mail size={15} />
                {email}
              </a>
              <a
                href="https://github.com/Aadilur"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => logContactClick("github")}
                className="min-w-0 inline-flex items-center gap-2 break-words hover:text-primary-foreground transition-colors"
              >
                <Github size={15} />
                github.com/Aadilur
              </a>
              <span className="min-w-0 inline-flex items-center gap-2 break-words">
                <MapPin size={15} />
                Dhamrai, Dhaka, Bangladesh
              </span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground text-center mt-8">
            © 2026 Md. Adilur Rashid. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
