interface ConfidenceBarProps {
  confidence: number;
}

const ConfidenceBar = ({ confidence }: ConfidenceBarProps) => {
  const getLabel = () => {
    if (confidence >= 90) return "High";
    if (confidence >= 75) return "Medium";
    return "Low";
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-foreground">Confidence</span>
        <span className="text-sm font-bold text-primary">{confidence}% — {getLabel()}</span>
      </div>
      <div className="w-full h-3 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full confidence-bar-fill transition-all duration-1000 ease-out"
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
};

export default ConfidenceBar;
