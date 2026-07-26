// Course Types
export interface Course {
  id: string;
  type: 'GENERAL' | 'BUSINESS' | 'TEACHER_UPSKILLING';
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  durationWeeks: number;
  priceEur: number;
  priceLocal: number;
  localCurrency: string;
  maxParticipants: number;
  isActive: boolean;
}

export interface CourseWithAvailability extends Course {
  availableSlots: Date[];
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  courseId: string;
  teacherId?: string;
  companyId?: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  bookingType: 'individual' | 'group';
  groupSize: number;
  startDate: string;
  endDate: string;
  totalPriceEur: number;
  currency: string;
  paymentStatus: 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED';
  paymentMethod?: 'MOBILE_MONEY' | 'CARD' | 'BANK_TRANSFER';
  createdAt: string;
}

export interface BookingCreateInput {
  courseId: string;
  teacherId?: string;
  startDate: string;
  bookingType: 'individual' | 'group';
  groupSize: number;
  paymentMethod: 'MOBILE_MONEY' | 'CARD' | 'BANK_TRANSFER';
}

// User Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  country: string;
  userType: 'INDIVIDUAL' | 'CORPORATE' | 'TEACHER' | 'ADMIN';
  preferredLanguage: string;
  timezone: string;
  emailVerifiedAt?: string;
}

export interface UserProfile extends User {
  company?: Company;
  bookings: Booking[];
}

export interface Company {
  id: string;
  name: string;
  industry?: string;
  size?: string;
  country: string;
}

// Teacher Types
export interface Teacher {
  id: string;
  userId: string;
  bioFr?: string;
  bioEn?: string;
  specialties: string[];
  hourlyRate: number;
  timezone: string;
  isActive: boolean;
  user?: User;
}

// Payment Types
export interface Payment {
  id: string;
  bookingId: string;
  amountEur: number;
  amountLocal: number;
  currency: string;
  paymentProvider: 'stripe' | 'flutterwave' | 'bank_transfer';
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  paidAt?: string;
}

// Session Types
export interface Session {
  id: string;
  bookingId: string;
  scheduledAt: string;
  durationMinutes: number;
  meetingLink?: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface BookingFormData {
  courseId: string;
  preferredDate: string;
  preferredTime: string;
  bookingType: 'individual' | 'group';
  groupSize: number;
  specialRequirements?: string;
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  interestedIn: string[];
}

// Filter Types
export interface CourseFilters {
  type?: string;
  level?: string;
  minPrice?: number;
  maxPrice?: number;
}

// Country Types
export interface Country {
  code: string;
  name: string;
  nameFr: string;
  currency: string;
  currencySymbol: string;
  phoneCode: string;
}

// Mobile Money Types
export interface MobileMoneyProvider {
  id: string;
  name: string;
  nameFr: string;
  logo: string;
  countries: string[];
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  clientSecret?: string;
}
