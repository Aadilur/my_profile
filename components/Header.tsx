import { Download, Eye } from "lucide-react";
import { handlePreviewCV, handleDownloadCV } from "../lib/cv-generator";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[740px] mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="sm:hidden text-[13px] font-medium tracking-tight text-[#111827] whitespace-nowrap shrink-0"
        >
          Md. Adilur Rashid
        </a>

        <nav
          aria-label="Primary"
          className="hidden sm:flex items-center gap-6 text-sm text-[#4B5563]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#111827] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handlePreviewCV}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#374151] hover:border-[#D1D5DB] hover:text-[#111827] transition-colors whitespace-nowrap shrink-0"
          >
            <Eye className="hidden sm:block w-3.5 h-3.5" aria-hidden="true" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCV}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#111827] px-2.5 sm:px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1F2937] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="hidden sm:block w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </button>
        </div>
      </div>
    </header>
  );
}
