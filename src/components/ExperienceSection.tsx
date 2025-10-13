import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, FlaskConical } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const industryExperience = [
  {
    role: "Fractional C.T.O",
    company: "Pytama AI Solutions",
    period: "Aug 2024 - Present",
    description: "Leading GenAI solutions architecture, delivering MVPs with tailored implementations using SOTA LLM models and open-source foundational models.",
    highlights: ["Atlas Guild AI - Recommendation Engine", "Competitive Intelligence Automation", "EARL Framework Research"]
  },
  {
    role: "Co-Founder",
    company: "DermFlow",
    period: "Feb 2024 - Jul 2025",
    description: "Designed and developed a conversational AI consumer mobile app for teledermatology with React Native.",
    highlights: ["RAG pipelines", "Azure services integration", "Patient & doctor interfaces"]
  },
  {
    role: "GenAI Consultant",
    company: "WipJAR Inc.",
    period: "Nov 2023 - Aug 2024",
    description: "ERA-backed startup building SaaS for sales opportunity identification from real-time municipality data.",
    highlights: ["Data pipelines from unstructured sources", "Full stack React application", "Team management"]
  },
  {
    role: "Machine Learning Engineer",
    company: "Quantillion Technologies",
    period: "Aug 2020 - Jul 2021",
    description: "Led AI module development for automated guided vehicles using Reinforcement Learning.",
    highlights: ["Route planning algorithms", "Vehicle communication systems"]
  },
  {
    role: "Software Development Engineer",
    company: "Demandbase & 24/7.AI",
    period: "Jun 2011 - Aug 2014",
    description: "Built scalable data platforms and search infrastructure using Elasticsearch, Apache Hive, and AWS ecosystem.",
    highlights: ["Search/update features", "Big data processing", "AWS infrastructure"]
  }
];

const researchExperience = [
  {
    role: "Postdoctoral Researcher",
    institution: "Delft University of Technology",
    period: "Nov 2024 - Present",
    focus: "Changes-of-mind in Human Perceptual Decision Making",
    description: "Experimental and computational accounts of cognitive processes in decision making.",
  },
  {
    role: "Postdoctoral Researcher",
    institution: "Albert Einstein College of Medicine",
    period: "Sep 2021 - Nov 2024",
    focus: "Alzheimer's Disease & Cognitive Decline Modeling",
    description: "Predictive modeling, disease heterogeneity analysis, and clinical trial enrichment for dementia research.",
  },
  {
    role: "PhD in Computer Science",
    institution: "INRIA Bordeaux Sud-Ouest",
    period: "Nov 2016 - Dec 2019",
    focus: "Computational Neuroscience & Decision Making",
    description: "Behavioral neuroscience of decision making and reinforcement learning with focus on basal ganglia modeling.",
  },
  {
    role: "M.S. by Research",
    institution: "International Institute of Information Technology (IIIT) Hyderabad",
    period: "Aug 2014 - Aug 2016",
    focus: "Machine Learning & Cognitive Science",
    description: "Research in computational modeling and artificial intelligence.",
  }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A unique blend of cutting-edge research and practical industry applications
          </p>
        </div>

        <Tabs defaultValue="industry" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="industry" className="text-base">
              <Briefcase className="m-2 h-4 w-4" />
              Industry
            </TabsTrigger>
            <TabsTrigger value="research" className="text-base">
              <FlaskConical className="m-2 h-4 w-4" />
              Research
            </TabsTrigger>
          </TabsList>

          <TabsContent value="industry" className="space-y-6 animate-fade-in">
            {industryExperience.map((exp, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth border-2">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <CardTitle className="text-2xl">{exp.role}</CardTitle>
                    <Badge variant="outline" className="w-fit">{exp.period}</Badge>
                  </div>
                  <CardDescription className="text-lg font-medium text-foreground/80">
                    {exp.company}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="research" className="space-y-6 animate-fade-in">
            {researchExperience.map((exp, index) => (
              <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth border-2">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <CardTitle className="text-2xl">{exp.role}</CardTitle>
                    <Badge variant="outline" className="w-fit">{exp.period}</Badge>
                  </div>
                  <CardDescription className="text-lg font-medium text-foreground/80">
                    {exp.institution}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="font-semibold text-primary mb-1">{exp.focus}</p>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ExperienceSection;
