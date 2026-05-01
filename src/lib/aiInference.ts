import { supabase } from "@/integrations/supabase/client";
import type { DiseaseResult } from "@/data/diseaseDatabase";

export async function runAIInference(imageBase64: string): Promise<DiseaseResult> {
  const { data, error } = await supabase.functions.invoke("detect-disease", {
    body: { imageBase64 },
  });

  if (error) {
    console.error("AI inference error:", error);
    throw new Error(error.message || "Failed to analyze image");
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return {
    id: crypto.randomUUID(),
    cropName: data.cropName || "Unknown",
    diseaseName: data.diseaseName || "Unknown",
    confidence: data.confidence || 0,
    symptoms: data.symptoms || [],
    causes: data.causes || [],
    treatments: data.treatments || [],
    preventionTips: data.preventionTips || [],
    imageUrl: imageBase64,
    timestamp: Date.now(),
  };
}
