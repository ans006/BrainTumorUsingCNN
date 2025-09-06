import sql from '@/app/api/utils/sql';

// Analyze lifestyle data and generate health insights
export async function POST(request) {
  try {
    const { patientId, lifestyleData, chatSessionId } = await request.json();
    
    if (!patientId || !lifestyleData) {
      return Response.json({ error: 'Patient ID and lifestyle data are required' }, { status: 400 });
    }

    // Calculate risk score based on lifestyle factors
    const riskScore = calculateHealthRiskScore(lifestyleData);
    
    // Generate personalized recommendations
    const recommendations = generateRecommendations(lifestyleData, riskScore);

    // Save assessment to database
    const result = await sql`
      INSERT INTO health_assessments (
        patient_id, lifestyle_data, risk_score, 
        recommendations, chat_session_id
      )
      VALUES (
        ${patientId}, ${JSON.stringify(lifestyleData)}, ${riskScore},
        ${recommendations}, ${chatSessionId}
      )
      RETURNING *
    `;

    return Response.json({ 
      assessment: result[0],
      riskScore,
      recommendations,
      riskLevel: getRiskLevel(riskScore)
    });

  } catch (error) {
    console.error('Health assessment error:', error);
    return Response.json({ error: 'Failed to process health assessment' }, { status: 500 });
  }
}

// Get health assessment history for a patient
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');
    const limit = parseInt(searchParams.get('limit')) || 10;

    if (!patientId) {
      return Response.json({ error: 'Patient ID is required' }, { status: 400 });
    }

    const assessments = await sql`
      SELECT ha.*, p.name as patient_name
      FROM health_assessments ha
      JOIN patients p ON ha.patient_id = p.id
      WHERE ha.patient_id = ${patientId}
      ORDER BY ha.created_at DESC
      LIMIT ${limit}
    `;

    return Response.json({ assessments });
  } catch (error) {
    console.error('Error fetching assessments:', error);
    return Response.json({ error: 'Failed to fetch assessments' }, { status: 500 });
  }
}

function calculateHealthRiskScore(data) {
  let score = 0;
  
  // Diet factors (0-25 points)
  if (data.diet) {
    if (data.diet.includes('processed') || data.diet.includes('fast food')) score += 15;
    if (data.diet.includes('vegetables') && data.diet.includes('fruits')) score -= 10;
    if (data.diet.includes('fish') || data.diet.includes('omega-3')) score -= 5;
  }
  
  // Sleep factors (0-20 points)
  if (data.sleepHours) {
    const hours = parseInt(data.sleepHours);
    if (hours < 6 || hours > 9) score += 15;
    if (hours >= 7 && hours <= 8) score -= 5;
  }
  
  // Exercise factors (0-20 points)
  if (data.exercise) {
    if (data.exercise === 'none' || data.exercise === 'rarely') score += 20;
    if (data.exercise === 'daily' || data.exercise === 'regular') score -= 10;
  }
  
  // Stress factors (0-15 points)
  if (data.stressLevel) {
    if (data.stressLevel === 'high') score += 15;
    if (data.stressLevel === 'low') score -= 5;
  }
  
  // Smoking/alcohol factors (0-25 points)
  if (data.smoking === 'yes' || data.smoking === 'regularly') score += 20;
  if (data.alcohol === 'heavy' || data.alcohol === 'daily') score += 15;
  if (data.smoking === 'no' && data.alcohol === 'none') score -= 10;
  
  // Family history (0-15 points)
  if (data.familyHistory && data.familyHistory.includes('brain tumor')) score += 15;
  if (data.familyHistory && data.familyHistory.includes('cancer')) score += 10;
  
  // Normalize score to 0-100 range
  return Math.max(0, Math.min(100, score + 50));
}

function getRiskLevel(score) {
  if (score <= 30) return 'low';
  if (score <= 60) return 'moderate';
  if (score <= 80) return 'high';
  return 'very_high';
}

function generateRecommendations(data, riskScore) {
  const recommendations = [];
  
  // Diet recommendations
  if (data.diet && (data.diet.includes('processed') || data.diet.includes('fast food'))) {
    recommendations.push('Consider reducing processed foods and incorporating more whole foods into your diet');
    recommendations.push('Increase consumption of antioxidant-rich foods like berries, leafy greens, and nuts');
  }
  
  // Sleep recommendations
  if (data.sleepHours && (parseInt(data.sleepHours) < 7 || parseInt(data.sleepHours) > 9)) {
    recommendations.push('Aim for 7-8 hours of quality sleep per night for optimal brain health');
    recommendations.push('Establish a consistent sleep schedule and create a relaxing bedtime routine');
  }
  
  // Exercise recommendations
  if (data.exercise === 'none' || data.exercise === 'rarely') {
    recommendations.push('Incorporate regular physical activity - aim for at least 150 minutes of moderate exercise per week');
    recommendations.push('Even light activities like walking can significantly benefit brain health');
  }
  
  // Stress management
  if (data.stressLevel === 'high') {
    recommendations.push('Practice stress management techniques such as meditation, deep breathing, or yoga');
    recommendations.push('Consider speaking with a healthcare provider about stress management strategies');
  }
  
  // Substance use
  if (data.smoking === 'yes') {
    recommendations.push('Consider quitting smoking - it significantly reduces the risk of various health complications');
    recommendations.push('Seek support from healthcare providers or smoking cessation programs');
  }
  
  if (data.alcohol === 'heavy' || data.alcohol === 'daily') {
    recommendations.push('Consider reducing alcohol consumption to moderate levels or abstaining completely');
  }
  
  // Family history considerations
  if (data.familyHistory && data.familyHistory.includes('brain tumor')) {
    recommendations.push('Discuss your family history with a healthcare provider for personalized screening recommendations');
    recommendations.push('Stay vigilant about any neurological symptoms and report them to your doctor');
  }
  
  // General recommendations based on risk score
  if (riskScore > 70) {
    recommendations.push('Consider scheduling a comprehensive health checkup with your healthcare provider');
    recommendations.push('Discuss preventive measures and screening options with your doctor');
  }
  
  return recommendations;
}