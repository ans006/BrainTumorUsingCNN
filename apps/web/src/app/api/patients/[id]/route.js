import sql from '@/app/api/utils/sql';

// Get single patient
export async function GET(request, { params }) {
  try {
    const { id } = params;
    
    const result = await sql`
      SELECT p.*,
             COUNT(tp.id) as total_predictions,
             COUNT(ha.id) as total_assessments
      FROM patients p
      LEFT JOIN tumor_predictions tp ON p.id = tp.patient_id
      LEFT JOIN health_assessments ha ON p.id = ha.patient_id
      WHERE p.id = ${id}
      GROUP BY p.id
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Patient not found' }, { status: 404 });
    }

    return Response.json({ patient: result[0] });
  } catch (error) {
    console.error('Error fetching patient:', error);
    return Response.json({ error: 'Failed to fetch patient' }, { status: 500 });
  }
}

// Update patient
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const { name, age, gender, email } = await request.json();
    
    const setClauses = [];
    const values = [];
    let paramCount = 1;

    if (name !== undefined) {
      setClauses.push(`name = $${paramCount++}`);
      values.push(name);
    }
    if (age !== undefined) {
      setClauses.push(`age = $${paramCount++}`);
      values.push(age);
    }
    if (gender !== undefined) {
      setClauses.push(`gender = $${paramCount++}`);
      values.push(gender);
    }
    if (email !== undefined) {
      setClauses.push(`email = $${paramCount++}`);
      values.push(email);
    }

    if (setClauses.length === 0) {
      return Response.json({ error: 'No fields to update' }, { status: 400 });
    }

    setClauses.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const query = `
      UPDATE patients 
      SET ${setClauses.join(', ')}
      WHERE id = $${paramCount}
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: 'Patient not found' }, { status: 404 });
    }

    return Response.json({ patient: result[0] });
  } catch (error) {
    console.error('Error updating patient:', error);
    return Response.json({ error: 'Failed to update patient' }, { status: 500 });
  }
}