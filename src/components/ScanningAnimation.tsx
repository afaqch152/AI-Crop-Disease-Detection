import { Leaf } from "lucide-react";

const ScanningAnimation = () => (
  <div className="flex flex-col items-center justify-center py-12 gap-6">
    <div className="relative w-24 h-24">
      <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
      <div className="absolute inset-2 rounded-full bg-primary/20 animate-pulse-slow" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Leaf className="w-10 h-10 text-primary animate-pulse" />
      </div>
    </div>
    <div className="text-center">
      <p className="text-lg font-semibold text-foreground">Analyzing your crop…</p>
      <p className="text-sm text-muted-foreground mt-1">AI is detecting diseases</p>
    </div>
    <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
      <div className="h-full bg-primary rounded-full animate-scan-line origin-left" />
    </div>
  </div>
);

export default ScanningAnimation;
