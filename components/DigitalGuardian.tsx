import { ArrowDown, ArrowUpRight, BellRing, Cloud, HeartHandshake, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { logContactClick } from "../lib/analytics";

const steps = [
  { icon: BellRing, title: "Reach people you trust", text: "One action to send an alert and your location to the people you choose. You shouldn’t need to explain everything before asking for help." },
  { icon: Cloud, title: "Keep a record off the phone", text: "Even a single photo could matter. I want photos, audio, and video to upload as they are captured, with confirmed uploads protected from deletion for 30 days." },
  { icon: HeartHandshake, title: "Build a way for help to respond", text: "Start with trusted contacts. Then work with vetted local responders and explore formal links with emergency services." },
];

const roadmap = [
  { number: "01", title: "Listen and test", text: "Talk with women who travel alone, support organisations, and emergency responders. Test the alert flow and understand where it could make things worse." },
  { number: "02", title: "Build a small, reliable first version", text: "An Android pilot with trusted contacts, location sharing, photo capture, and protected uploads. Add live audio and video after testing permissions, battery use, and weak connections." },
  { number: "03", title: "Grow with the right partners", text: "Pilot a vetted responder network. Explore identity verification and age-appropriate accounts before extending the service to children and wider groups." },
];

export default function DigitalGuardian() {
  return (
    <section id="digital-guardian" aria-labelledby="guardian-title" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid lg:grid-cols-2">
              <div className="bg-slate-950 text-white px-6 py-9 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-sm font-medium text-blue-300 mb-5">My next move / Digital Guardian</p>
                <h2 id="guardian-title" className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6">I want help to be one tap away.</h2>
                <p className="text-slate-200 leading-relaxed mb-5">
                  Think of a woman on a bus at night. Most passengers have left,
                  and something feels wrong. She should be able to reach someone
                  she trusts before the situation gets worse.
                </p>
                <p className="text-slate-200 leading-relaxed">
                  That’s the idea I want to work on next: a personal safety app
                  that helps people raise an alert and keep a record beyond their
                  phone. I want to start with women travelling alone, then build
                  carefully for children and anyone else who needs support.
                </p>
                <p className="mt-7 flex items-center gap-2 text-sm text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-amber-300 shrink-0" aria-hidden="true" />
                  Concept & planning · Not launched
                </p>
              </div>
              <figure className="bg-[#edf3fc] flex flex-col justify-center">
                <img src="/illustrations/digital-guardian.webp" width="1536" height="1024"
                  alt="Concept illustration of a woman on a bus using her phone to connect with trusted people and protected cloud storage"
                  loading="lazy" decoding="async" className="block w-full h-auto" />
                <figcaption className="px-6 py-4 text-sm text-slate-600">An illustration of the idea, not a working app.</figcaption>
              </figure>
            </div>

            <div className="px-6 py-8 sm:p-10 lg:p-12">
              <h3 className="text-2xl font-semibold mb-7">What I want it to do</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {steps.map(({ icon: Icon, title, text }) => (
                  <div key={title}>
                    <Icon size={23} className="text-primary mb-4" aria-hidden="true" />
                    <h4 className="text-lg font-semibold mb-3">{title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-l-2 border-blue-500 pl-5">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The 30-day lock would begin after the server confirms an upload.
                  A phone without a connection cannot send an alert or a recording
                  to the cloud. The app must make that difference clear.
                </p>
              </div>

              <div className="mt-10 pt-9 border-t">
                <h3 className="text-2xl font-semibold mb-7">How I plan to start</h3>
                <ol className="grid md:grid-cols-3 gap-8">
                  {roadmap.map(({ number, title, text }) => (
                    <li key={number}>
                      <span className="text-sm font-medium text-primary">{number}</span>
                      <h4 className="text-lg font-semibold mt-2 mb-3">{title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{text}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <details className="group mt-9 border-y py-5">
                <summary className="cursor-pointer font-medium flex items-center gap-3 list-none [&::-webkit-details-marker]:hidden">
                  <ShieldCheck size={20} className="text-primary shrink-0" aria-hidden="true" />
                  Privacy and misuse are part of the design
                  <ArrowDown size={17} className="ml-auto shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="grid md:grid-cols-2 gap-6 pt-6 text-muted-foreground leading-relaxed">
                  <p><strong className="text-foreground">No public accusation feed.</strong> Records would stay private. Nearby alerts would go only to vetted, opted-in responders, with location access limited to the people who need it.</p>
                  <p><strong className="text-foreground">Identity checks with care.</strong> I’m exploring NID verification for adults and a guardian-led process for children, potentially using birth registration. Documents would never be visible to other users, and verification would not delay an urgent alert.</p>
                  <p><strong className="text-foreground">A way to correct mistakes.</strong> Users need to be able to cancel an accidental alert and tell contacts they are safe. Malicious reports need review, reporting tools, and an appeal process.</p>
                  <p><strong className="text-foreground">Clear limits from the start.</strong> Camera and microphone access need permission. Retention, identity checks, and child accounts need specialist review. Police notification would need an agreed partnership.</p>
                </div>
              </details>

              <div className="mt-9 grid lg:grid-cols-[1fr_auto] gap-6 lg:items-end">
                <div className="max-w-xl">
                  <h3 className="text-2xl font-semibold mb-3">This is work I care about.</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I can’t promise an app will prevent harm. But I want to make
                    asking for help easier, and make important records harder to
                    erase. If you want to help me build or test this idea, let’s talk.
                  </p>
                  <a href="/digital-guardian-plan.md" download className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:underline">
                    Download the build plan <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="flex flex-col gap-3 items-start">
                  <a href="https://wa.me/8801874427853?text=Hi%20Adil%2C%20I%27d%20like%20to%20talk%20about%20Digital%20Guardian."
                    target="_blank" rel="noopener noreferrer" onClick={() => logContactClick("guardian_whatsapp")}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground px-5 py-3 font-medium hover:bg-primary/90">
                    <MessageCircle size={18} aria-hidden="true" /> Let’s talk on WhatsApp
                  </a>
                  <a href="tel:+8801874427853" onClick={() => logContactClick("guardian_phone")} className="inline-flex items-center gap-2 text-sm hover:text-primary"><Phone size={15} aria-hidden="true" />+880 1874 427853</a>
                  <a href="mailto:adolrashid73@gmail.com?subject=Digital%20Guardian" onClick={() => logContactClick("guardian_email")} className="inline-flex items-center gap-2 text-sm hover:text-primary"><Mail size={15} aria-hidden="true" />adolrashid73@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
