import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { action, rejectionReason } = body;

    if (!action || !['APPROVED', 'REJECTED'].includes(action)) {
      return NextResponse.json(
        { success: false, error: 'Action invalide' },
        { status: 400 }
      );
    }

    const application = await prisma.teacherApplication.findUnique({
      where: { id: params.id },
    });

    if (!application) {
      return NextResponse.json(
        { success: false, error: 'Candidature non trouvée' },
        { status: 404 }
      );
    }

    if (action === 'APPROVED') {
      const randomPassword = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
      const hashedPassword = await bcrypt.hash(randomPassword, 12);

      const user = await prisma.user.create({
        data: {
          email: application.email,
          passwordHash: hashedPassword,
          firstName: application.firstName,
          lastName: application.lastName,
          phone: application.phone || '',
          country: application.country,
          userType: 'TEACHER',
        },
      });

      await prisma.teacher.create({
        data: {
          userId: user.id,
          specialties: application.specialties,
          hourlyRate: 20.00,
          timezone: 'Europe/London',
          isActive: true,
        },
      });

      await prisma.teacherApplication.update({
        where: { id: params.id },
        data: {
          status: 'APPROVED',
          reviewedAt: new Date(),
        },
      });

      return NextResponse.json({
        success: true,
        message: 'Candidature approuvée. Compte enseignant créé.',
        tempPassword: randomPassword,
      });
    } else {
      await prisma.teacherApplication.update({
        where: { id: params.id },
        data: {
          status: 'REJECTED',
          rejectionReason: rejectionReason || null,
          reviewedAt: new Date(),
        },
      });

      return NextResponse.json({
        success: true,
        message: 'Candidature refusée.',
      });
    }
  } catch (error) {
    console.error('Admin teacher review error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors du traitement' },
      { status: 500 }
    );
  }
}
