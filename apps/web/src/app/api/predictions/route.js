import sql from '@/app/api/utils/sql';

// Save tumor prediction to history
export async function POST(request) {
  try {
    const { patientId, imageUrl, predictionResult, confidenceScore, hasTumor, riskLevel } = await request.json();
    
    if (!patientId || !imageUrl || !predictionResult) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO tumor_predictions (
        patient_id, image_url, prediction_result, 
        confidence_score, has_tumor, risk_level
      )
      VALUES (
        ${patientId}, ${imageUrl}, ${JSON.stringify(predictionResult)},
        ${confidenceScore}, ${hasTumor}, ${riskLevel}
      )
      RETURNING *
    `;

    return Response.json({ prediction: result[0] });
  } catch (error) {
    console.error('Error saving prediction:', error);
    return Response.json({ error: 'Failed to save prediction' }, { status: 500 });
  }
}

// Get prediction history for a patient
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get('patientId');
    const limit = parseInt(searchParams.get('limit')) || 10;

    if (!patientId) {
      return Response.json({ error: 'Patient ID is required' }, { status: 400 });
    }

    const predictions = await sql`
      SELECT tp.*, p.name as patient_name
      FROM tumor_predictions tp
      JOIN patients p ON tp.patient_id = p.id
      WHERE tp.patient_id = ${patientId}
      ORDER BY tp.created_at DESC
      LIMIT ${limit}
    `;

    return Response.json({ predictions });
  } catch (error) {
    console.error('Error fetching predictions:', error);
    return Response.json({ error: 'Failed to fetch predictions' }, { status: 500 });
  }
}