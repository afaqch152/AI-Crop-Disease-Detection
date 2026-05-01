import { useState } from "react";
import { Leaf } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import ScanningAnimation from "@/components/ScanningAnimation";
import ResultCard from "@/components/ResultCard";
import { runAIInference } from "@/lib/aiInference";
import { useScanHistory } from "@/hooks/useScanHistory";
import type { DiseaseResult } from "@/data/diseaseDatabase";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { History } from "lucide-react";
import { toast } from "sonner";

type View = "upload" | "scanning" | "result";

const Index = () => {
  const [view, setView] = useState<View>("upload");
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const { addScan } = useScanHistory();
  const navigate = useNavigate();

  const handleImageSelected = async (imageUrl: string) => {
    setView("scanning");
    try {
      const res = await runAIInference(imageUrl);
      addScan(res);
      setResult(res);
      setView("result");
    } catch (err: any) {
      toast.error(err?.message || "Failed to analyze image. Please try again.");
      setView("upload");
    }
  };

  const handleBack = () => {
    setView("upload");
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="gradient-hero px-4 py-5 text-primary-foreground">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">CropGuard AI</h1>
              <p className="text-xs opacity-80">Crop Disease Detection</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
            onClick={() => navigate("/history")}
          >
            <History className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto">
          {view === "upload" && (
            <div className="flex flex-col items-center gap-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-foreground">Scan Your Crop</h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  Take or upload a photo of a diseased leaf to get instant diagnosis
                </p>
              </div>
              <ImageUpload onImageSelected={handleImageSelected} isProcessing={false} />
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {["Wheat", "Rice", "Cotton", "Tomato", "Potato", "Corn"].map((crop) => (
                  <span
                    key={crop}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                  >
                    {crop}
                  </span>
                ))}
              </div>
            </div>
          )}

          {view === "scanning" && <ScanningAnimation />}

          {view === "result" && result && (
            <ResultCard result={result} onBack={handleBack} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-3 text-center">
        <p className="text-xs text-muted-foreground">
          CropGuard AI • Powered by PlantVillage Dataset
        </p>
      </footer>
    </div>
  );
};

export default Index;
