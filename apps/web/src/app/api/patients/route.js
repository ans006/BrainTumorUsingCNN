import sql from '@/app/api/utils/sql';

// Create new patient
export async function POST(request) {
  try {
    const { name, age, gender, email } = await request.json();
    
    if (!name) {
      return Response.json({ error: 'Patient name is required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO patients (name, age, gender, email)
      VALUES (${name}, ${age || null}, ${gender || null}, ${email || null})
      RETURNING *
    `;

    return Response.json({ patient: result[0] });
  } catch (error) {
    console.error('Error creating patient:', error);
    return Response.json({ error: 'Failed to create patient' }, { status: 500 });
  }
}

// Get all patients or search
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const limit = parseInt(searchParams.get('limit')) || 50;

    let query;
    if (search) {
      query = sql`
        SELECT * FROM patients 
        WHERE LOWER(name) LIKE LOWER(${'%' + search + '%'})
        ORDER BY created_at DESC
        LIMIT ${limit}
      `;
    } else {
      query = sql`
        SELECT * FROM patients 
        ORDER BY created_at DESC
        LIMIT ${limit}
      `;
    }

    const patients = await query;
    return Response.json({ patients });
  } catch (error) {
    console.error('Error fetching patients:', error);
    return Response.json({ error: 'Failed to fetch patients' }, { status: 500 });
  }
}