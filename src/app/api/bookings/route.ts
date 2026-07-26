import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateBookingReference } from '@/lib/utils';

// GET /api/bookings - Get user's bookings
export async function GET(request: Request) {
  try {
    // In production, get userId from session
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID required' },
        { status: 400 }
      );
    }

    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        course: true,
        teacher: {
          include: {
            user: {
              select: { firstName: true, lastName: true },
            },
          },
        },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Create a new booking
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userId,
      courseId,
      teacherId,
      startDate,
      endDate,
      bookingType = 'individual',
      groupSize = 1,
      paymentMethod,
    } = body;

    // Get course details for pricing
    const course = await prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course) {
      return NextResponse.json(
        { success: false, error: 'Course not found' },
        { status: 404 }
      );
    }

    // Calculate total price
    const basePrice = Number(course.priceEur);
    const totalPrice = bookingType === 'group' 
      ? basePrice * groupSize * 0.85 // 15% discount for groups
      : basePrice;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId,
        courseId,
        teacherId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        bookingType,
        groupSize,
        totalPriceEur: totalPrice,
        currency: 'EUR',
        paymentMethod: paymentMethod?.toUpperCase(),
        status: 'PENDING',
        paymentStatus: 'PENDING',
      },
      include: {
        course: true,
      },
    });

    return NextResponse.json(
      { success: true, data: booking, reference: generateBookingReference() },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

// PATCH /api/bookings - Update booking status
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { bookingId, status, cancellationReason } = body;

    const updateData: any = { status };
    
    if (status === 'CANCELLED') {
      updateData.cancelledAt = new Date();
      updateData.cancellationReason = cancellationReason;
    }

    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data: updateData,
    });

    return NextResponse.json({ success: true, data: booking });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}
