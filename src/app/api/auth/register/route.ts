import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, country, password, userType } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { success: false, error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'Cet email est déjà utilisé' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        country,
        passwordHash: hashedPassword,
        userType: userType || 'INDIVIDUAL',
        preferredLanguage: 'fr',
        timezone: getTimezoneForCountry(country),
      },
    });

    // TODO: Send welcome email via Brevo
    // await sendWelcomeEmail(email, firstName);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Compte créé avec succès',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de la création du compte' },
      { status: 500 }
    );
  }
}

function getTimezoneForCountry(country: string): string {
  const timezones: Record<string, string> = {
    'CI': 'Africa/Abidjan',
    'SN': 'Africa/Dakar',
    'CM': 'Africa/Douala',
    'ML': 'Africa/Bamako',
    'BF': 'Africa/Ouagadougou',
  };
  return timezones[country] || 'Africa/Abidjan';
}
