import { useScanHistory } from "@/hooks/useScanHistory";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ResultCard from "@/components/ResultCard";
import type { DiseaseResult } from "@/data/diseaseDatabase";

const HistoryPage = () => {
  const { history, clearHistory } = useScanHistory();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<DiseaseResult | null>(null);

  if (selected) {
    return (
      <div className="min-h-screen px-4 py-6">
        <ResultCard result={selected} onBack={() => setSelected(null)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="gradient-hero px-4 py-5 text-primary-foreground">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-bold">Scan History</h1>
          </div>
          {history.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              onClick={clearHistory}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="max-w-lg mx-auto">
          {history.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <Leaf className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">No scans yet</p>
              <Button onClick={() => navigate("/")} className="h-12 px-6">
                Scan Your First Crop
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="w-full bg-card rounded-xl border border-border p-4 shadow-sm flex items-center gap-4 text-left hover:border-primary/30 transition-colors"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-border">
                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{item.diseaseName}</p>
                    <p className="text-xs text-muted-foreground">{item.cropName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-primary">{item.confidence}%</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(item.timestamp).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default HistoryPage;
