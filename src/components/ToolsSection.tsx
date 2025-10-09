import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Code2 } from "lucide-react";

const tools = [
  {
    name: "CogIns",
    description: "A Central, Community-driven Repository for Neuropsychological Assessments in Dementia Research",
    funding: "KNAW Van Walree Fund €10,000",
    tags: ["Research Tool", "Open Source", "Neuroscience"],
  },
  {
    name: "DermFlow AI",
    description: "Resident-level AI for Teledermatology - Conversational AI consumer mobile app",
    tags: ["Mobile App", "Healthcare", "GenAI"],
  },
  {
    name: "Atlas Guild AI",
    description: "Recommendation Engine with Semantic Matching and Conversational AI",
    tags: ["ML", "GraphDB", "Recommendation System"],
  },
  {
    name: "Research Suite",
    description: "Collection of computational neuroscience and machine learning research tools",
    tags: ["Python", "Research", "Open Source"],
  },
];

const ToolsSection = () => {
  return (
    <section id="tools" className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Tools & Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Publicly hosted tools and applications bridging research and real-world applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tools.map((tool, index) => (
            <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth border-2 group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Code2 className="h-8 w-8 text-primary mb-2" />
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-smooth">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
                <CardTitle className="text-xl">{tool.name}</CardTitle>
                <CardDescription className="text-base">{tool.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {tool.funding && (
                  <div className="px-3 py-2 bg-secondary/10 rounded-lg border border-secondary/20">
                    <p className="text-sm font-medium text-secondary">{tool.funding}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs bg-muted rounded-full text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="border-2">
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

const Github = Code2;

export default ToolsSection;
