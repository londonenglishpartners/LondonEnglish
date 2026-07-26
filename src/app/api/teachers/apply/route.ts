import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, country, qualification, certificateNumber, yearsExperience, specialties, availability, motivationMessage } = body;

    if (!firstName || !lastName || !email || !qualification || yearsExperience === undefined) {
      return NextResponse.json(
        { success: false, error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      );
    }

    const application = await prisma.teacherApplication.create({
      data: {
        firstName,
        lastName,
        email,
        phone: phone || null,
        country: country || 'UK',
        qualification,
        certificateNumber: certificateNumber || null,
        yearsExperience: parseInt(yearsExperience),
        specialties: specialties || [],
        availability: availability || 'full_time',
        motivationMessage: motivationMessage || null,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Votre candidature a été reçue. Nous vous contacterons sous 48h.',
      applicationId: application.id,
    });
  } catch (error) {
    console.error('Teacher application error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors de l\'envoi de votre candidature' },
      { status: 500 }
    );
  }
}
