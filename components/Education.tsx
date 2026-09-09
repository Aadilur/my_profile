import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { GraduationCap, BookOpen, Target } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section-rule py-20 md:py-28 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10">Education & Training</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap size={18} className="shrink-0" aria-hidden="true" />
                  Diploma in Computer Science
                </CardTitle>
                <p className="text-primary">National Institute of Engineering and Technology</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Completed my diploma before continuing into university studies and professional work.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap size={18} className="shrink-0" aria-hidden="true" />
                  Undergraduate studies
                </CardTitle>
                <p className="text-primary">Northern University Bangladesh</p>
                <p className="text-sm text-muted-foreground">
                  Not completed
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  I left university to gain practical work experience. I plan to resume my studies.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="rounded-xl border bg-card p-6 md:p-8 mb-10">
            <h3 className="flex items-center gap-2 text-xl mb-5"><BookOpen size={19} aria-hidden="true" />Creative IT Institute</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div><h4 className="text-lg mb-2">Mobile App Development</h4><p className="text-muted-foreground">Professional training</p></div>
              <div><h4 className="text-lg mb-2">UI/UX Design</h4><p className="text-muted-foreground">Professional training · 2020</p></div>
            </div>
          </div>
          
            <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Target size={18} className="shrink-0" aria-hidden="true" />
                Future Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h4 className="text-lg mb-3">SOSSS - School of Science Sports and Safety</h4>
              <p className="text-muted-foreground leading-relaxed">
                Longer term, I hope to build a place that brings technology, sports, and safety
                into education. It is a personal ambition I want to work towards as I keep learning.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
