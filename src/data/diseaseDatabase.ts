export interface DiseaseResult {
  id: string;
  cropName: string;
  diseaseName: string;
  confidence: number;
  symptoms: string[];
  causes: string[];
  treatments: string[];
  preventionTips: string[];
  imageUrl: string;
  timestamp: number;
}

interface DiseaseEntry {
  crop: string;
  diseases: {
    name: string;
    confidence: number;
    symptoms: string[];
    causes: string[];
    treatments: string[];
    preventionTips: string[];
  }[];
}

export const diseaseDatabase: DiseaseEntry[] = [
  {
    crop: "Wheat",
    diseases: [
      {
        name: "Leaf Rust",
        confidence: 92,
        symptoms: ["Orange-brown pustules on leaves", "Yellowing of leaf tissue", "Premature leaf drop"],
        causes: ["Puccinia triticina fungus", "High humidity", "Moderate temperatures (15-25°C)"],
        treatments: ["Apply Propiconazole fungicide", "Use Tebuconazole spray", "Remove infected plant debris"],
        preventionTips: ["Plant rust-resistant varieties", "Avoid late sowing", "Ensure proper spacing between plants"],
      },
      {
        name: "Powdery Mildew",
        confidence: 87,
        symptoms: ["White powdery spots on leaves", "Leaf curling", "Stunted growth"],
        causes: ["Blumeria graminis fungus", "Warm dry days with cool nights", "Dense planting"],
        treatments: ["Apply Sulfur-based fungicide", "Use Triadimefon spray", "Prune affected areas"],
        preventionTips: ["Ensure good air circulation", "Avoid excessive nitrogen fertilizer", "Use resistant cultivars"],
      },
    ],
  },
  {
    crop: "Rice",
    diseases: [
      {
        name: "Rice Blast",
        confidence: 94,
        symptoms: ["Diamond-shaped lesions on leaves", "Gray-green spots", "Neck rot at panicle base"],
        causes: ["Magnaporthe oryzae fungus", "High nitrogen levels", "Prolonged leaf wetness"],
        treatments: ["Apply Tricyclazole fungicide", "Use Isoprothiolane spray", "Drain standing water"],
        preventionTips: ["Use blast-resistant varieties", "Balance nitrogen fertilization", "Maintain field hygiene"],
      },
      {
        name: "Bacterial Leaf Blight",
        confidence: 89,
        symptoms: ["Water-soaked lesions on leaf margins", "Yellow to white streaks", "Wilting of seedlings"],
        causes: ["Xanthomonas oryzae bacteria", "Flooding", "Wounds from wind damage"],
        treatments: ["Apply Copper hydroxide", "Use Streptomycin sulfate", "Remove infected plants"],
        preventionTips: ["Use certified disease-free seeds", "Avoid field flooding", "Practice crop rotation"],
      },
    ],
  },
  {
    crop: "Cotton",
    diseases: [
      {
        name: "Cotton Leaf Curl",
        confidence: 90,
        symptoms: ["Upward leaf curling", "Thickened veins", "Stunted plant growth", "Enations on leaf underside"],
        causes: ["Cotton leaf curl virus (CLCuV)", "Whitefly transmission", "Warm humid conditions"],
        treatments: ["Control whitefly with Imidacloprid", "Apply Thiamethoxam insecticide", "Remove infected plants"],
        preventionTips: ["Use virus-resistant varieties", "Control whitefly population early", "Avoid late sowing"],
      },
    ],
  },
  {
    crop: "Tomato",
    diseases: [
      {
        name: "Early Blight",
        confidence: 91,
        symptoms: ["Dark concentric rings on lower leaves", "Yellowing around spots", "Fruit rot at stem end"],
        causes: ["Alternaria solani fungus", "Warm humid weather", "Poor air circulation"],
        treatments: ["Apply Chlorothalonil fungicide", "Use Mancozeb spray", "Remove affected leaves immediately"],
        preventionTips: ["Rotate crops every 2-3 years", "Mulch around plant base", "Water at soil level, not on leaves"],
      },
      {
        name: "Late Blight",
        confidence: 88,
        symptoms: ["Water-soaked dark spots on leaves", "White fuzzy growth on underside", "Rapid plant collapse"],
        causes: ["Phytophthora infestans oomycete", "Cool wet weather", "Dense canopy"],
        treatments: ["Apply Metalaxyl fungicide", "Use Copper-based spray", "Destroy infected plants"],
        preventionTips: ["Use resistant varieties", "Ensure proper drainage", "Avoid overhead irrigation"],
      },
    ],
  },
  {
    crop: "Potato",
    diseases: [
      {
        name: "Late Blight",
        confidence: 93,
        symptoms: ["Dark water-soaked lesions on leaves", "White mold on leaf underside", "Brown rot in tubers"],
        causes: ["Phytophthora infestans", "Cool wet conditions", "Infected seed potatoes"],
        treatments: ["Apply Mancozeb fungicide", "Use Cymoxanil spray", "Remove volunteer potato plants"],
        preventionTips: ["Use certified seed potatoes", "Hill soil around plants", "Harvest in dry weather"],
      },
    ],
  },
  {
    crop: "Corn",
    diseases: [
      {
        name: "Northern Corn Leaf Blight",
        confidence: 86,
        symptoms: ["Long elliptical gray-green lesions", "Lesions turn tan as they mature", "Lower leaves affected first"],
        causes: ["Exserohilum turcicum fungus", "Moderate temperatures with heavy dew", "Continuous corn planting"],
        treatments: ["Apply Azoxystrobin fungicide", "Use Propiconazole spray", "Remove crop residue after harvest"],
        preventionTips: ["Plant resistant hybrids", "Practice crop rotation", "Till crop residues into soil"],
      },
      {
        name: "Common Rust",
        confidence: 85,
        symptoms: ["Small reddish-brown pustules on both leaf surfaces", "Pustules may turn dark brown", "Premature leaf death"],
        causes: ["Puccinia sorghi fungus", "Cool moist conditions", "Wind-borne spores"],
        treatments: ["Apply Triazole fungicide", "Use Strobilurin spray at early stages", "Remove severely affected plants"],
        preventionTips: ["Plant rust-tolerant varieties", "Early planting to avoid peak rust period", "Monitor fields regularly"],
      },
    ],
  },
];

export function getRandomDisease(): { crop: string; disease: DiseaseEntry["diseases"][0] } {
  const entry = diseaseDatabase[Math.floor(Math.random() * diseaseDatabase.length)];
  const disease = entry.diseases[Math.floor(Math.random() * entry.diseases.length)];
  // Add some randomness to confidence
  const confidence = Math.max(70, Math.min(99, disease.confidence + Math.floor(Math.random() * 10) - 5));
  return {
    crop: entry.crop,
    disease: { ...disease, confidence },
  };
}
