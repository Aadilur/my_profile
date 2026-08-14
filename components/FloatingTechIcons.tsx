import { FaCss3Alt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import { SiDart, SiFigma, SiJavascript, SiTailwindcss } from "react-icons/si";

const icons = [
  { component: SiFigma, name: "Figma", left: "8%", top: "18%", size: 34 },
  { component: SiDart, name: "Dart", left: "88%", top: "20%", size: 30 },
  { component: FaReact, name: "React", left: "16%", top: "70%", size: 38 },
  { component: SiTailwindcss, name: "Tailwind CSS", left: "82%", top: "72%", size: 34 },
  { component: SiJavascript, name: "JavaScript", left: "29%", top: "12%", size: 25 },
  { component: FaNodeJs, name: "Node.js", left: "72%", top: "13%", size: 28 },
  { component: FaHtml5, name: "HTML", left: "5%", top: "48%", size: 27 },
  { component: FaCss3Alt, name: "CSS", left: "92%", top: "49%", size: 27 },
];

export default function FloatingTechIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {icons.map(({ component: Icon, name, left, top, size }, index) => (
        <div
          key={name}
          className={`absolute text-foreground/10 ${
            index % 2 === 0 ? "animate-float-slow" : "animate-float"
          }`}
          style={{ left, top, width: size, height: size }}
        >
          <Icon className="w-full h-full" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/55 to-background" />
    </div>
  );
}
