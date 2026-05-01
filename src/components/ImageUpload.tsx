import { useRef, useState } from "react";
import { Camera, Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploadProps {
  onImageSelected: (imageUrl: string) => void;
  isProcessing: boolean;
}

const ImageUpload = ({ onImageSelected, isProcessing }: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const url = reader.result as string;
      setPreview(url);
      onImageSelected(url);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {preview ? (
        <div className="relative w-full max-w-xs aspect-square rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg">
          <img src={preview} alt="Crop leaf preview" className="w-full h-full object-cover" />
          {isProcessing && (
            <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" />
          )}
        </div>
      ) : (
        <div className="w-full max-w-xs aspect-square rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 flex flex-col items-center justify-center gap-3">
          <ImageIcon className="w-16 h-16 text-primary/40" />
          <p className="text-sm text-muted-foreground text-center px-4">
            Upload or capture a photo of a crop leaf
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
        <Button
          size="lg"
          className="flex-1 h-14 text-base gap-2"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
        >
          <Upload className="w-5 h-5" />
          Upload
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="flex-1 h-14 text-base gap-2 border-primary/30 text-primary hover:bg-primary/10"
          onClick={() => cameraInputRef.current?.click()}
          disabled={isProcessing}
        >
          <Camera className="w-5 h-5" />
          Camera
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ImageUpload;
