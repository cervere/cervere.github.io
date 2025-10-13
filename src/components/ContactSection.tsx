import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Github, GraduationCap, MapPin } from "lucide-react";
import { personalLinks, getEmailLink, getSocialLinks } from "@/lib/personalLinks";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Let's Connect</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Open to collaborations, consulting opportunities, and research discussions
          </p>
        </div>

        <Card className="shadow-medium border-2">
          <CardContent className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>{personalLinks.email}</span>
                </div>
                
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{personalLinks.location}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button variant="outline" className="justify-start border-2" asChild>
                  <a href={personalLinks.github} target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub Profile
                  </a>
                </Button>
                
                <Button variant="outline" className="justify-start border-2" asChild>
                  <a href={personalLinks.googleScholar} target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <GraduationCap className="mr-2 h-4 w-4" />
                    Google Scholar
                  </a>
                </Button>
              </div>
            </div>

            <div className="pt-6 border-t">
              <Button size="lg" className="w-full gradient-hero text-white border-0 shadow-medium hover:shadow-lg transition-smooth" asChild>
                <a href={getEmailLink("Let's Connect", "Hi Bhargav,\n\nI'd like to get in touch regarding...")}>
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>© 2025 {personalLinks.name}. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
