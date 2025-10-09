import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, FileText } from "lucide-react";

const firstAuthorPublications = [
  {
    title: "A Machine Learning Approach to Predict Cognitive Decline in Alzheimer Disease Clinical Trials",
    journal: "Neurology, 2025",
    authors: "Nallapu, B.T., et al.",
    impact: "Demonstrates potential to enrich AD trial design through selective inclusion criteria based on expected cognitive decline.",
  },
  {
    title: "Plasma biomarkers as predictors of progression to dementia in individuals with mild cognitive impairment",
    journal: "Journal of Alzheimer's Disease, 2024",
    authors: "Nallapu, B.T., et al.",
    impact: "Shows blood plasma biomarkers can predict MCI-to-dementia progression and improve MRI/CSF predictive ability.",
  },
  {
    title: "Discovering Subtypes with Imaging Signatures in the Motoric Cognitive Risk Syndrome",
    journal: "Alzheimer's & Dementia (in revision), 2024",
    authors: "Nallapu, B.T., et al.",
    impact: "Data-driven approach to dementia at-risk stratification using structural MRI heterogeneity analysis.",
  },
  {
    title: "Association of Alcohol Consumption with cognition in older population: the A4 study",
    journal: "Journal of Alzheimer's Disease, 2023",
    authors: "Nallapu, B.T., et al.",
    impact: "Investigated alcohol-cognition association independent of amyloid-β pathology in older adults.",
  },
  {
    title: "Interacting roles of lateral and medial Orbitofrontal cortex in decision-making and learning",
    journal: "bioRxiv, 2019",
    authors: "Nallapu, B.T., & Alexandre, F.",
    impact: "Computational model replicating OFC lesion effects, revealing complex temporal dynamics in decision networks.",
  },
];

const coAuthorPublications = [
  {
    title: "Development of Simple Risk Scores for Prediction of Brain β-Amyloid and Tau Status",
    journal: "The Journals of Gerontology, Series B, 2025",
    role: "Co-author",
  },
  {
    title: "Association of item-level responses to cognitive function index with tau pathology",
    journal: "Alzheimer's & Dementia, 2025",
    role: "Co-author",
  },
];

const PublicationsSection = () => {
  return (
    <section id="publications" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Publications</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Peer-reviewed research in machine learning, neuroscience, and cognitive decline modeling
          </p>
        </div>

        <div className="space-y-12">
          {/* First Author Publications */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Star className="h-6 w-6 text-secondary fill-secondary" />
              <h3 className="text-2xl font-semibold">First Author Publications</h3>
            </div>
            
            <div className="grid gap-6">
              {firstAuthorPublications.map((pub, index) => (
                <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth border-l-4 border-l-primary">
                  <CardHeader>
                    <CardTitle className="text-xl leading-relaxed">{pub.title}</CardTitle>
                    <CardDescription className="text-base">
                      {pub.authors} • {pub.journal}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic">{pub.impact}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Co-Author Publications */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-accent" />
              <h3 className="text-2xl font-semibold">Selected Co-Author Publications</h3>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              {coAuthorPublications.map((pub, index) => (
                <Card key={index} className="shadow-soft hover:shadow-medium transition-smooth">
                  <CardHeader>
                    <Badge className="w-fit mb-2" variant="outline">{pub.role}</Badge>
                    <CardTitle className="text-lg leading-relaxed">{pub.title}</CardTitle>
                    <CardDescription>{pub.journal}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
