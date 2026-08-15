import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Linkedin, Mail, MessageCircle, Github } from "lucide-react";
import FloatingTechIcons from "./FloatingTechIcons";

const profileImage = "/adil_rounded_border.webp";

export default function Hero() {
  // Function to smoothly scroll to projects section
  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Function to open WhatsApp
  const openWhatsApp = () => {
    const phoneNumber = "8801874427853";
    const message = encodeURIComponent(
      "Hi Adil! I found your portfolio and would like to discuss a potential project.",
    );
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="top" className="hero-surface min-h-screen flex items-center justify-center relative overflow-hidden scroll-mt-20">
      {/* Floating Tech Icons Background with Glass Overlay */}
      <FloatingTechIcons />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <ImageWithFallback
              src={profileImage}
              alt="Md. Adilur Rashid"
              className="w-36 h-36 md:w-40 md:h-40 rounded-full mx-auto mb-6 object-cover border-4 border-white shadow-xl backdrop-blur-sm"
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-shadow-lg">
            Hi, I'm <span className="text-primary">Adil</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-medium tracking-tight text-muted-foreground mb-7">
            User Experience Engineer & Product Builder
          </h2>

          <p className="text-base md:text-lg text-muted-foreground mb-9 max-w-2xl mx-auto leading-relaxed">
            3+ years of adapting across UI design, UX engineering, mobile app
            development, and prompt engineering—turning ideas into useful
            products and improving them with direct user feedback.
          </p>

          <div className="flex justify-center gap-4 mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                window.open("https://github.com/Aadilur", "_blank")
              }
              aria-label="Open Adil's GitHub profile"
              title="GitHub"
              className="transition-transform hover:scale-110 bg-card/70 backdrop-blur-sm border-border/70 hover:bg-card"
            >
              <Github size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/in/md-adilur-rashid-418a96171/?originalSubdomain=bd",
                  "_blank",
                )
              }
              aria-label="Open Adil's LinkedIn profile"
              title="LinkedIn"
              className="transition-transform hover:scale-110 bg-card/70 backdrop-blur-sm border-border/70 hover:bg-card"
            >
              <Linkedin size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => { window.location.href = "mailto:adolrashid73@gmail.com"; }}
              aria-label="Email Adil"
              title="Email"
              className="transition-transform hover:scale-110 bg-card/70 backdrop-blur-sm border-border/70 hover:bg-card"
            >
              <Mail size={20} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={openWhatsApp}
              aria-label="Message Adil on WhatsApp"
              title="WhatsApp"
              className="transition-transform hover:scale-110 bg-card/70 backdrop-blur-sm border-border/70 hover:bg-card"
            >
              <MessageCircle size={20} />
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="px-8 transition-transform hover:scale-105 shadow-xl"
              onClick={scrollToProjects}
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 transition-transform hover:scale-105 bg-card/70 backdrop-blur-sm border-border/70 hover:bg-card shadow-xl"
              onClick={openWhatsApp}
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
