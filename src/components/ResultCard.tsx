import type { DiseaseResult } from "@/data/diseaseDatabase";
import ConfidenceBar from "@/components/ConfidenceBar";
import { Stethoscope, Bug, Pill, ShieldCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ResultCardProps {
  result: DiseaseResult;
  onBack: () => void;
}

const Section = ({
  icon,
  title,
  items,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  color: string;
}) => (
  <div className={`rounded-lg p-4 ${color}`}>
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <h3 className="font-semibold text-foreground">{title}</h3>
    </div>
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const ResultCard = ({ result, onBack }: ResultCardProps) => {
  return (
    <div className="w-full max-w-lg mx-auto space-y-5">
      <Button variant="ghost" className="gap-2 text-muted-foreground" onClick={onBack}>
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      {/* Header */}
      <div className="bg-card rounded-xl border border-border p-5 shadow-sm">
        <div className="flex gap-4 items-start">
          <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-border">
            <img src={result.imageUrl} alt="Scanned leaf" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{result.cropName}</p>
            <h2 className="text-xl font-bold text-foreground mt-0.5">{result.diseaseName}</h2>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(result.timestamp).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
        <div className="mt-4">
          <ConfidenceBar confidence={result.confidence} />
        </div>
      </div>

      {/* Sections */}
      <Section
        icon={<Stethoscope className="w-5 h-5 text-accent" />}
        title="Symptoms"
        items={result.symptoms}
        color="bg-accent/10"
      />
      <Section
        icon={<Bug className="w-5 h-5 text-destructive" />}
        title="Causes"
        items={result.causes}
        color="bg-destructive/10"
      />
      <Section
        icon={<Pill className="w-5 h-5 text-primary" />}
        title="Treatment / Pesticides"
        items={result.treatments}
        color="bg-primary/10"
      />
      <Section
        icon={<ShieldCheck className="w-5 h-5 text-success" />}
        title="Prevention Tips"
        items={result.preventionTips}
        color="bg-success/10"
      />
    </div>
  );
};

export default ResultCard;
