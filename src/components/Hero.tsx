import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Mail, GraduationCap } from "lucide-react";
import { personalLinks, getEmailLink } from "@/lib/personalLinks";

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-4 py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
        <div className="space-y-4">
          <Badge variant="secondary" className="mb-4 px-4 py-2">
            Researcher & ML Engineer
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            {personalLinks.name.split(' ').slice(0, -1).join(' ')} <span className="gradient-text">{personalLinks.name.split(' ').slice(-1)}</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
            Bridging cutting-edge AI research with real-world applications in healthcare, 
            cognitive science, and enterprise solutions
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center items-center pt-6">
          <Button size="lg" className="gradient-hero text-white border-0 shadow-medium hover:shadow-lg transition-smooth" asChild>
            <a href={getEmailLink("Let's Connect", "Hi Bhargav,\n\nI'd like to get in touch regarding...")}>
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </a>
          </Button>
          
          <Button size="lg" variant="outline" className="border-2 hover:bg-muted transition-smooth" asChild>
            <a href={personalLinks.github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              View Projects
            </a>
          </Button>
          
          <Button size="lg" variant="outline" className="border-2 hover:bg-muted transition-smooth" asChild>
            <a href={personalLinks.googleScholar} target="_blank" rel="noopener noreferrer">
              <GraduationCap className="mr-2 h-5 w-5" />
              Publications
            </a>
          </Button>
        </div>

        <div className="pt-8 text-sm text-muted-foreground space-y-1">
          <p>{personalLinks.description}</p>
          <p>{personalLinks.location}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
