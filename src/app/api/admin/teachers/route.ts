import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const where = status ? { status } : {};

    const applications = await prisma.teacherApplication.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: applications });
  } catch (error) {
    console.error('Admin teachers fetch error:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur lors du chargement des candidatures' },
      { status: 500 }
    );
  }
}
