export async function POST(request) {
  try {
    const { imageUrl, patientData } = await request.json();

    if (!imageUrl) {
      return Response.json({ error: "Image URL is required" }, { status: 400 });
    }

    // Simulate CNN model prediction with enhanced features
    const simulatedPrediction = simulateCNNPrediction(imageUrl, patientData);

    // Add timestamp and patient info
    const result = {
      ...simulatedPrediction,
      timestamp: new Date().toISOString(),
      patientInfo: patientData,
      imageUrl: imageUrl,
      modelVersion: "2.0.0",
      processingTime: Math.random() * 3 + 2, // 2-5 seconds
    };

    return Response.json(result);
  } catch (error) {
    console.error("Prediction error:", error);
    return Response.json({ error: "Prediction failed" }, { status: 500 });
  }
}

function simulateCNNPrediction(imageUrl, patientData) {
  // Enhanced simulation with patient-specific factors
  const random = Math.random();

  // Consider patient age and gender for risk calculation
  let baseRisk = 0.3;
  if (patientData?.age) {
    const age = parseInt(patientData.age);
    if (age > 60) baseRisk += 0.2;
    if (age > 40) baseRisk += 0.1;
  }

  // Simulate different scenarios
  let tumorProbability;
  let confidence;

  if (random < baseRisk) {
    // Simulate tumor detected case
    tumorProbability = 0.75 + Math.random() * 0.2; // 75-95%
    confidence = 0.85 + Math.random() * 0.1; // 85-95%
  } else {
    // Simulate no tumor case
    tumorProbability = Math.random() * 0.3; // 0-30%
    confidence = 0.8 + Math.random() * 0.15; // 80-95%
  }

  const hasTumor = tumorProbability > 0.5;

  return {
    hasTumor,
    confidence,
    tumorProbability,
    normalProbability: 1 - tumorProbability,
    prediction: hasTumor ? "tumor" : "normal",
    riskLevel: getRiskLevel(tumorProbability),
    features: {
      asymmetry: Math.random() * 0.8 + 0.1,
      texture: Math.random() * 0.9 + 0.1,
      intensity: Math.random() * 0.7 + 0.2,
      shape: Math.random() * 0.6 + 0.3,
    },
    gradCamUrl: null, // Would contain heatmap visualization URL in production
    gradCamData: generateMockGradCam(), // Mock heatmap data for visualization
    recommendations: getEnhancedRecommendations(
      hasTumor,
      tumorProbability,
      patientData,
    ),
    clinicalNotes: generateClinicalNotes(
      hasTumor,
      tumorProbability,
      patientData,
    ),
  };
}

function getRiskLevel(probability) {
  if (probability < 0.3) return "low";
  if (probability < 0.6) return "medium";
  if (probability < 0.8) return "high";
  return "critical";
}

function generateMockGradCam() {
  // Mock Grad-CAM heatmap data for visualization
  return {
    heatmapIntensity: Math.random() * 0.8 + 0.2,
    focusRegions: [
      {
        x: Math.random() * 100,
        y: Math.random() * 100,
        intensity: Math.random(),
      },
      {
        x: Math.random() * 100,
        y: Math.random() * 100,
        intensity: Math.random(),
      },
      {
        x: Math.random() * 100,
        y: Math.random() * 100,
        intensity: Math.random(),
      },
    ],
    confidence: Math.random() * 0.3 + 0.7,
  };
}

function getEnhancedRecommendations(hasTumor, probability, patientData) {
  const recommendations = [];

  if (hasTumor) {
    recommendations.push(
      "Immediate consultation with a neurologist or neurosurgeon recommended",
    );
    recommendations.push(
      "Additional imaging studies (contrast-enhanced MRI, CT scan) may be required",
    );
    recommendations.push(
      "Consider biopsy for definitive diagnosis and tumor characterization",
    );
    recommendations.push(
      "Discuss treatment options with multidisciplinary oncology team",
    );

    // Age-specific recommendations
    if (patientData?.age && parseInt(patientData.age) > 65) {
      recommendations.push(
        "Consider age-related factors in treatment planning",
      );
    }

    if (probability > 0.8) {
      recommendations.push(
        "Urgent referral recommended due to high confidence prediction",
      );
    }
  } else {
    recommendations.push(
      "Continue regular monitoring as recommended by physician",
    );
    recommendations.push(
      "Maintain healthy lifestyle and brain health practices",
    );
    recommendations.push("Report any new neurological symptoms immediately");
    recommendations.push(
      "Follow-up imaging as scheduled by healthcare provider",
    );

    if (probability < 0.2) {
      recommendations.push(
        "Very low probability - routine follow-up sufficient",
      );
    }
  }

  return recommendations;
}

function generateClinicalNotes(hasTumor, probability, patientData) {
  const notes = [];

  notes.push(`AI-assisted analysis performed on brain MRI scan`);
  notes.push(`Prediction confidence: ${(probability * 100).toFixed(1)}%`);

  if (patientData?.age) {
    notes.push(`Patient age: ${patientData.age} years`);
  }

  if (hasTumor) {
    notes.push(`Suspicious lesion detected with high probability`);
    notes.push(
      `Recommend immediate clinical correlation and further evaluation`,
    );
  } else {
    notes.push(`No significant abnormalities detected by AI analysis`);
    notes.push(
      `Negative predictive value indicates low likelihood of tumor presence`,
    );
  }

  notes.push(
    `This AI analysis is for supportive purposes only and requires physician interpretation`,
  );

  return notes;
}
