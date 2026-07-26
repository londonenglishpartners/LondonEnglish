import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { FlutterwaveService, mapFlutterwaveStatus } from '@/lib/payments/flutterwave';
import { BrevoService } from '@/lib/email/brevo';

const flutterwave = new FlutterwaveService({
  publicKey: process.env.FLUTTERWAVE_PUBLIC_KEY || '',
  secretKey: process.env.FLUTTERWAVE_SECRET_KEY || '',
});

const brevo = new BrevoService({
  apiKey: process.env.BREVO_API_KEY || '',
});

// POST /api/payments/flutterwave - Initialize payment
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { bookingId, email, phone, name, amount, currency, provider } = body;

    // Get booking details
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { user: true, course: true },
    });

    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        bookingId,
        amountEur: amount,
        amountLocal: amount,
        currency,
        paymentProvider: 'flutterwave',
        status: 'PENDING',
      },
    });

    // Initialize Flutterwave payment
    const txRef = `LEP-${bookingId}-${Date.now()}`;
    const paymentResponse = await flutterwave.initiateMobileMoneyPayment(
      {
        tx_ref: txRef,
        amount,
        currency,
        redirect_url: `${process.env.APP_URL}/booking/confirm`,
        customer: {
          email,
          phonenumber: phone,
          name,
        },
        customizations: {
          title: 'London English Partners',
          description: `Payment for ${booking.course.titleFr}`,
          logo: `${process.env.APP_URL}/logo.png`,
        },
        meta: {
          bookingId,
          paymentId: payment.id,
        },
      },
      provider
    );

    // Update payment with transaction reference
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        providerTransactionId: txRef,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        paymentId: payment.id,
        checkoutUrl: paymentResponse.data.link,
        txRef,
      },
    });
  } catch (error) {
    console.error('Flutterwave payment error:', error);
    return NextResponse.json(
      { success: false, error: 'Payment initialization failed' },
      { status: 500 }
    );
  }
}

// Webhook handler for Flutterwave
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { txRef, status, transaction_id } = body;

    // Find payment by transaction reference
    const payment = await prisma.payment.findFirst({
      where: { providerTransactionId: txRef },
      include: {
        booking: {
          include: {
            user: true,
            course: true,
          },
        },
      },
    });

    if (!payment) {
      return NextResponse.json(
        { success: false, error: 'Payment not found' },
        { status: 404 }
      );
    }

    const mappedStatus = mapFlutterwaveStatus(status);

    // Update payment status
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        status: mappedStatus,
        providerTransactionId: transaction_id,
        ...(mappedStatus === 'PAID' && { paidAt: new Date() }),
      },
    });

    // If payment successful, update booking and trigger emails
    if (mappedStatus === 'PAID') {
      await prisma.booking.update({
        where: { id: payment.bookingId },
        data: {
          paymentStatus: 'PAID',
          status: 'CONFIRMED',
        },
      });

      // Trigger automated emails
      const user = payment.booking.user;
      const course = payment.booking.course;
      const booking = payment.booking;

      try {
        // 1. Send payment confirmation email to customer
        await brevo.sendEmail({
          to: [{ email: user.email, name: `${user.firstName} ${user.lastName}` }],
          subject: '✅ Paiement confirmé ! Votre cours LEP est réservé',
          htmlContent: `
            <h1>Bonjour ${user.firstName},</h1>
            <p><strong>Excellentes nouvelles !</strong> Votre paiement a été confirmé. 🎉</p>
            
            <h2>Détails de votre réservation</h2>
            <ul>
              <li><strong>Programme:</strong> ${course.titleFr}</li>
              <li><strong>Date de début:</strong> ${new Date(booking.startDate).toLocaleDateString('fr-FR')}</li>
              <li><strong>Montant payé:</strong> ${payment.amountEur}€</li>
              <li><strong>Référence:</strong> ${booking.id}</li>
            </ul>
            
            <h3>Prochaines étapes</h3>
            <ol>
              <li>Accédez à votre <a href="${process.env.APP_URL}/dashboard">tableau de bord</a></li>
              <li>Téléchargez les supports du premier cours</li>
              <li>Rejoignez le cours à l'heure prévue</li>
            </ol>
            
            <p>À très bientôt !<br>L'équipe London English Partners</p>
          `,
        });

        // 2. Send booking confirmation with calendar invite
        const calendarEvent = generateCalendarEvent(booking, course);
        await brevo.sendEmail({
          to: [{ email: user.email, name: `${user.firstName} ${user.lastName}` }],
          subject: '📅 Invitation calendrier - Votre cours LEP',
          htmlContent: `
            <h1>Bonjour ${user.firstName},</h1>
            <p>Ajoutez votre cours à votre calendrier :</p>
            <ul>
              <li><strong>Cours:</strong> ${course.titleFr}</li>
              <li><strong>Date:</strong> ${new Date(booking.startDate).toLocaleDateString('fr-FR')}</li>
            </ul>
            <p>Vous trouverez l'invitation en pièce jointe.</p>
          `,
          attachments: [
            {
              name: 'cours-lep.ics',
              content: Buffer.from(calendarEvent).toString('base64'),
            },
          ],
        });

        // 3. Send welcome email with pre-course materials
        await brevo.sendEmail({
          to: [{ email: user.email, name: `${user.firstName} ${user.lastName}` }],
          subject: '📚 Bienvenue ! Vos supports de cours LEP',
          htmlContent: `
            <h1>Bienvenue ${user.firstName} !</h1>
            <p>Nous sommes ravis de vous accompagner dans votre apprentissage de l'anglais.</p>
            
            <h2>Vos supports de cours</h2>
            <p>Accédez à tous vos matériels pédagogiques :</p>
            <ul>
              <li><a href="${process.env.APP_URL}/dashboard">Guide de bienvenue</a></li>
              <li><a href="${process.env.APP_URL}/dashboard">Support du Module 1</a></li>
              <li><a href="${process.env.APP_URL}/dashboard">Vocabulaire de référence</a></li>
            </ul>
            
            <h3>À faire avant votre premier cours</h3>
            <ol>
              <li>Tester votre équipement (caméra, micro)</li>
              <li>Préparer un endroit calme avec bon éclairage</li>
              <li>Télécharger les supports du premier cours</li>
            </ol>
            
            <p>Besoin d'aide ? Contactez-nous sur WhatsApp : +44 7XXX XXX XXX</p>
            
            <p>À très bientôt !<br>L'équipe LEP</p>
          `,
        });

        // 4. Send admin notification
        await brevo.sendEmail({
          to: [{ email: 'admin@londonenglish.partners', name: 'LEP Admin' }],
          subject: '🔔 Nouvelle réservation confirmée',
          htmlContent: `
            <h1>Nouvelle réservation</h1>
            <ul>
              <li><strong>Client:</strong> ${user.firstName} ${user.lastName} (${user.email})</li>
              <li><strong>Cours:</strong> ${course.titleFr}</li>
              <li><strong>Montant:</strong> ${payment.amountEur}€</li>
              <li><strong>Date:</strong> ${new Date().toLocaleString('fr-FR')}</li>
            </ul>
          `,
        });

        console.log('Payment confirmation emails sent successfully');
      } catch (emailError) {
        console.error('Error sending payment confirmation emails:', emailError);
        // Don't fail the webhook if emails fail
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { success: false, error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

// Helper function to generate calendar event
function generateCalendarEvent(booking: any, course: any): string {
  const startDate = new Date(booking.startDate);
  const endDate = new Date(startDate);
  endDate.setHours(endDate.getHours() + 1); // 1 hour session

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//London English Partners//LEP//FR
BEGIN:VEVENT
DTSTART:${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTEND:${endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z
SUMMARY:Cours LEP - ${course.titleFr}
DESCRIPTION:Votre cours avec London English Partners\n\nProgramme: ${course.titleFr}\n\nLien de connexion: https://zoom.us/j/lep-session
LOCATION:En ligne (Zoom)
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:Rappel cours LEP
TRIGGER:-PT15M
END:VALARM
END:VEVENT
END:VCALENDAR`;
}
