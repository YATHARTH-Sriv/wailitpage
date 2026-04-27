import { neon } from '@neondatabase/serverless';
import { NextRequest, NextResponse } from 'next/server';

const sql = neon(process.env.DB_URL!);

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingEmails = await sql`
      SELECT email FROM waitlist WHERE email = ${email.toLowerCase()}
    `;

    if (existingEmails.length > 0) {
      return NextResponse.json(
        { error: 'This email is already on the waitlist' },
        { status: 400 }
      );
    }

    // Get client IP
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    const userAgent = request.headers.get('user-agent') || '';

    // Add email to waitlist
    const inserted = await sql`
      INSERT INTO waitlist (email, ip_address, user_agent)
      VALUES (${email.toLowerCase()}, ${ip}, ${userAgent})
      RETURNING email
    `;

    return NextResponse.json(
      { 
        success: true,
        message: 'Successfully added to waitlist! 🎉',
        email: inserted[0].email 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
