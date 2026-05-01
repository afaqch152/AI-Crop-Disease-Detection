import { getRandomDisease, type DiseaseResult } from "@/data/diseaseDatabase";

export function runMockInference(imageUrl: string): Promise<DiseaseResult> {
  return new Promise((resolve) => {
    const delay = 1500 + Math.random() * 2000;
    setTimeout(() => {
      const { crop, disease } = getRandomDisease();
      resolve({
        id: crypto.randomUUID(),
        cropName: crop,
        diseaseName: disease.name,
        confidence: disease.confidence,
        symptoms: disease.symptoms,
        causes: disease.causes,
        treatments: disease.treatments,
        preventionTips: disease.preventionTips,
        imageUrl,
        timestamp: Date.now(),
      });
    }, delay);
  });
}
