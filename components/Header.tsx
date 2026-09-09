import { useState } from "react";
import { Button } from "./ui/button";
import { Download, Eye, Menu, X } from "lucide-react";
import { handlePreviewCV, handleDownloadCV } from "../lib/cv-generator";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleMenuAction = (action: () => void) => {
    action();
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/80">
      <div className="container mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
        <a href="#top" className="text-lg font-semibold">Md Adilur Rashid</a>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#fashol-erp" className="hover:text-primary transition-colors">Selected work</a>
          <a href="#jogaan" className="hover:text-primary/60 transition-colors">Jogaan Case Study</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#digital-guardian" className="text-primary font-medium hover:text-primary/70 transition-colors">What’s next</a>
        </nav>
        
        {/* Desktop CV Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Button 
            onClick={handlePreviewCV} 
            variant="outline" 
            className="flex items-center gap-2"
          >
            <Eye size={16} />
            Preview CV
          </Button>
          <Button onClick={handleDownloadCV} className="flex items-center gap-2">
            <Download size={16} />
            Download CV
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden relative">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="relative z-50"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>

          {/* Mobile Dropdown Menu */}
          {isMenuOpen && (
            <>
              {/* Backdrop */}
              <div 
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                onClick={() => setIsMenuOpen(false)}
              />
              
              {/* Dropdown Content */}
              <div id="mobile-navigation" className="absolute top-12 right-0 w-56 bg-card/95 backdrop-blur-md border border-border rounded-lg shadow-xl z-50 animate-in slide-in-from-top-2 duration-200">
                <div className="p-3 space-y-2">
                  <div className="grid gap-1 border-b border-border/50 pb-2">
                    <a href="#fashol-erp" onClick={() => setIsMenuOpen(false)} className="px-3 py-2 text-sm rounded-md hover:bg-muted">Selected work</a>
                    <a href="#jogaan" onClick={() => setIsMenuOpen(false)} className="px-3 py-2 text-sm rounded-md hover:bg-muted">Jogaan Case Study</a>
                    <a href="#experience" onClick={() => setIsMenuOpen(false)} className="px-3 py-2 text-sm rounded-md hover:bg-muted">Experience</a>
                    <a href="#digital-guardian" onClick={() => setIsMenuOpen(false)} className="px-3 py-2 text-sm rounded-md text-primary hover:bg-muted">What’s next: Digital Guardian</a>
                  </div>
                  <div className="px-3 py-2 text-sm text-muted-foreground border-b border-border/50">
                    CV Options
                  </div>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-10"
                    onClick={() => handleMenuAction(handlePreviewCV)}
                  >
                    <Eye size={16} className="text-primary" />
                    <span>Preview CV</span>
                  </Button>
                  
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-10"
                    onClick={() => handleMenuAction(handleDownloadCV)}
                  >
                    <Download size={16} className="text-primary" />
                    <span>Download CV</span>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
