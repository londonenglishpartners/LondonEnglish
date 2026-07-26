import { Booking, User, Course } from '@/types';

const BREVO_API_URL = 'https://api.brevo.com/v3';

interface BrevoConfig {
  apiKey: string;
}

interface EmailPayload {
  to: Array<{ email: string; name?: string }>;
  templateId?: number;
  subject?: string;
  htmlContent?: string;
  textContent?: string;
  params?: Record<string, any>;
  attachments?: Array<{ name: string; url?: string; content?: string }>;
}

export class BrevoService {
  private apiKey: string;

  constructor(config: BrevoConfig) {
    this.apiKey = config.apiKey;
  }

  async sendEmail(payload: EmailPayload) {
    try {
      const response = await fetch(`${BREVO_API_URL}/smtp/email`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': this.apiKey,
          'content-type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to send email');
      }

      return await response.json();
    } catch (error) {
      console.error('Brevo email error:', error);
      throw error;
    }
  }

  async sendTransactionalEmail(
    to: string,
    templateId: number,
    params: Record<string, any>
  ) {
    return this.sendEmail({
      to: [{ email: to }],
      templateId,
      params,
    });
  }

  async addContactToList(email: string, listId: number, attributes?: Record<string, any>) {
    try {
      const response = await fetch(`${BREVO_API_URL}/contacts`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': this.apiKey,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          email,
          listIds: [listId],
          attributes,
          updateEnabled: true,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to add contact');
      }

      return await response.json();
    } catch (error) {
      console.error('Brevo contact error:', error);
      throw error;
    }
  }

  async sendBulkEmails(emails: EmailPayload[]) {
    // Brevo supports bulk sending via their API
    const promises = emails.map(email => this.sendEmail(email));
    return Promise.allSettled(promises);
  }
}

// Email template IDs (would be configured in Brevo dashboard)
export const EMAIL_TEMPLATES = {
  // Booking confirmations
  BOOKING_CONFIRMATION: 1,
  PAYMENT_CONFIRMATION: 2,
  
  // Pre-course
  WELCOME_EMAIL: 3,
  PRE_COURSE_MATERIALS: 4,
  
  // Reminders
  REMINDER_24H: 5,
  REMINDER_1H: 6,
  
  // Post-session
  SESSION_FEEDBACK: 7,
  CERTIFICATE_AVAILABLE: 8,
  
  // Marketing
  WELCOME_SERIES_1: 9,
  WELCOME_SERIES_2: 10,
  WELCOME_SERIES_3: 11,
  
  // Corporate
  CORPORAL_PROPOSAL: 12,
  CORPORAL_ONBOARDING: 13,
};

// Automated email workflows
export async function sendBookingConfirmationEmail(
  brevo: BrevoService,
  booking: Booking,
  user: User,
  course: Course
) {
  const params = {
    FIRSTNAME: user.firstName,
    COURSE_TITLE: course.titleFr,
    START_DATE: booking.startDate,
    TOTAL_PRICE: booking.totalPriceEur,
    BOOKING_REFERENCE: booking.id,
    DASHBOARD_LINK: `${process.env.APP_URL}/dashboard`,
  };

  return brevo.sendTransactionalEmail(
    user.email,
    EMAIL_TEMPLATES.BOOKING_CONFIRMATION,
    params
  );
}

export async function sendPaymentConfirmationEmail(
  brevo: BrevoService,
  booking: Booking,
  user: User,
  course: Course,
  meetingLink?: string
) {
  const params = {
    FIRSTNAME: user.firstName,
    COURSE_TITLE: course.titleFr,
    START_DATE: booking.startDate,
    AMOUNT_PAID: booking.totalPriceEur,
    MEETING_LINK: meetingLink || '',
    ADD_TO_CALENDAR_LINK: `${process.env.APP_URL}/api/calendar/download?booking=${booking.id}`,
  };

  return brevo.sendTransactionalEmail(
    user.email,
    EMAIL_TEMPLATES.PAYMENT_CONFIRMATION,
    params
  );
}

export async function sendSessionReminderEmail(
  brevo: BrevoService,
  user: User,
  session: any,
  hoursBefore: number
) {
  const templateId = hoursBefore === 24 
    ? EMAIL_TEMPLATES.REMINDER_24H 
    : EMAIL_TEMPLATES.REMINDER_1H;

  const params = {
    FIRSTNAME: user.firstName,
    SESSION_DATE: session.scheduledAt,
    SESSION_TIME: new Date(session.scheduledAt).toLocaleTimeString('fr-FR'),
    MEETING_LINK: session.meetingLink,
    JOIN_BUTTON: `<a href="${session.meetingLink}" style="background-color: #c9a227; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">Rejoindre la session</a>`,
  };

  return brevo.sendTransactionalEmail(user.email, templateId, params);
}

export async function sendCertificateEmail(
  brevo: BrevoService,
  user: User,
  course: Course,
  certificateUrl: string
) {
  const params = {
    FIRSTNAME: user.firstName,
    COURSE_TITLE: course.titleFr,
    CERTIFICATE_LINK: certificateUrl,
    COMPLETION_DATE: new Date().toISOString(),
  };

  return brevo.sendTransactionalEmail(
    user.email,
    EMAIL_TEMPLATES.CERTIFICATE_AVAILABLE,
    params
  );
}

// Lead nurturing workflow
export async function sendWelcomeSeriesEmail(
  brevo: BrevoService,
  user: User,
  day: number
) {
  const templateMap: Record<number, number> = {
    0: EMAIL_TEMPLATES.WELCOME_SERIES_1,
    3: EMAIL_TEMPLATES.WELCOME_SERIES_2,
    7: EMAIL_TEMPLATES.WELCOME_SERIES_3,
  };

  const templateId = templateMap[day];
  if (!templateId) return;

  const params = {
    FIRSTNAME: user.firstName,
    COURSES_LINK: `${process.env.APP_URL}/courses`,
    ASSESSMENT_LINK: `${process.env.APP_URL}/assessment`,
    CONSULTATION_LINK: `${process.env.APP_URL}/booking?type=consultation`,
  };

  return brevo.sendTransactionalEmail(user.email, templateId, params);
}
