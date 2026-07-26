import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Course queries
export async function getCourses(filters?: { type?: string; level?: string; isActive?: boolean }) {
  return prisma.course.findMany({
    where: {
      ...(filters?.type && { type: filters.type as any }),
      ...(filters?.level && { level: filters.level as any }),
      ...(filters?.isActive !== undefined && { isActive: filters.isActive }),
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getCourseById(id: string) {
  return prisma.course.findUnique({
    where: { id },
    include: {
      sessions: {
        where: {
          status: 'scheduled',
          scheduledAt: { gte: new Date() },
        },
        orderBy: { scheduledAt: 'asc' },
        take: 20,
      },
    },
  });
}

// Booking queries
export async function getUserBookings(userId: string) {
  return prisma.booking.findMany({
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
      sessions: {
        orderBy: { scheduledAt: 'asc' },
      },
      payments: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createBooking(data: {
  userId: string;
  courseId: string;
  teacherId?: string;
  startDate: Date;
  endDate: Date;
  totalPriceEur: number;
  bookingType: string;
  groupSize: number;
  currency: string;
}) {
  return prisma.booking.create({
    data: {
      ...data,
      paymentStatus: 'PENDING',
      status: 'PENDING',
    },
    include: {
      course: true,
    },
  });
}

// User queries
export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: {
      company: true,
    },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      company: true,
      teacherProfile: true,
    },
  });
}

// Teacher queries
export async function getActiveTeachers() {
  return prisma.teacher.findMany({
    where: { isActive: true },
    include: {
      user: {
        select: { firstName: true, lastName: true, email: true },
      },
    },
  });
}

// Payment queries
export async function createPayment(data: {
  bookingId: string;
  amountEur: number;
  amountLocal: number;
  currency: string;
  paymentProvider: string;
}) {
  return prisma.payment.create({
    data: {
      ...data,
      status: 'PENDING',
    },
  });
}

export async function updatePaymentStatus(
  id: string,
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED',
  providerTransactionId?: string
) {
  return prisma.payment.update({
    where: { id },
    data: {
      status,
      providerTransactionId,
      ...(status === 'PAID' && { paidAt: new Date() }),
    },
  });
}
