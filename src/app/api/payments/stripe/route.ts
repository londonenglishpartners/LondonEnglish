import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { prisma } from '@/lib/db';
import { StripeService, handleStripeWebhook } from '@/lib/payments/stripe';
import { BrevoService } from '@/lib/email/brevo';

const stripe = new StripeService(process.env.STRIPE_SECRET_KEY || '');
const brevo = new BrevoService({
  apiKey: process.env.BREVO_API_KEY || '',
});

// POST /api/payments/stripe - Create payment intent
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { bookingId, amount, currency, customerEmail } = body;

    // Get booking details
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { course: true },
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
        paymentProvider: 'stripe',
        status: 'PENDING',
      },
    });

    // Create Stripe Payment Intent
    const paymentIntent = await stripe.createPaymentIntent({
      amount,
      currency,
      customerEmail,
      metadata: {
        bookingId,
        paymentId: payment.id,
        courseTitle: booking.course.titleFr,
      },
    });

    // Update payment with Stripe payment intent ID
    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        providerTransactionId: paymentIntent.id,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        paymentId: payment.id,
        clientSecret: paymentIntent.clientSecret,
      },
    });
  } catch (error) {
    console.error('Stripe payment error:', error);
    return NextResponse.json(
      { success: false, error: 'Payment initialization failed' },
      { status: 500 }
    );
  }
}

// Webhook handler for Stripe
export async function PUT(request: Request) {
  try {
    const payload = await request.text();
    const headersList = headers();
    const signature = headersList.get('stripe-signature') || '';

    let event;
    try {
      event = await stripe.constructEventFromPayload(
        payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: `Webhook signature verification failed: ${err.message}` },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as any;
        const { bookingId, paymentId } = paymentIntent.metadata;

        // Get full booking details with user and course
        const booking = await prisma.booking.findUnique({
          where: { id: bookingId },
          include: {
            user: true,
            course: true,
            payments: {
              where: { id: paymentId },
            },
          },
        });

        if (!booking) {
          console.error('Booking not found for payment:', bookingId);
          break;
        }

        const user = booking.user;
        const course = booking.course;
        const payment = booking.payments[0];

        // Update payment status
        await prisma.payment.update({
          where: { id: paymentId },
          data: {
            status: 'PAID',
            paidAt: new Date(),
          },
        });

        // Update booking status
        await prisma.booking.update({
          where: { id: bookingId },
          data: {
            paymentStatus: 'PAID',
            status: 'CONFIRMED',
          },
        });

        // Trigger automated emails (same as Flutterwave)
        try {
          // 1. Send payment confirmation email to customer
          await brevo.sendEmail({
            to: [{ email: user.email, name: `${user.firstName} ${user.lastName}` }],
            subject: '✅ Paiement confirmé ! Votre cours LEP est réservé',
            htmlContent: `
              <h1>Bonjour ${user.firstName},</h1>
              <p><strong>Excellentes nouvelles !</strong> Votre paiement par carte a été confirmé. 🎉</p>
              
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
            subject: '🔔 Nouvelle réservation confirmée (Stripe)',
            htmlContent: `
              <h1>Nouvelle réservation - Paiement Stripe</h1>
              <ul>
                <li><strong>Client:</strong> ${user.firstName} ${user.lastName} (${user.email})</li>
                <li><strong>Cours:</strong> ${course.titleFr}</li>
                <li><strong>Montant:</strong> ${payment.amountEur}€</li>
                <li><strong>Date:</strong> ${new Date().toLocaleString('fr-FR')}</li>
              </ul>
            `,
          });

          console.log('Stripe payment confirmation emails sent successfully');
        } catch (emailError) {
          console.error('Error sending Stripe payment confirmation emails:', emailError);
          // Don't fail the webhook if emails fail
        }
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as any;
        const { paymentId } = paymentIntent.metadata;

        await prisma.payment.update({
          where: { id: paymentId },
          data: {
            status: 'FAILED',
          },
        });

        // Get payment details for failure notification
        const payment = await prisma.payment.findUnique({
          where: { id: paymentId },
          include: {
            booking: {
              include: { user: true, course: true },
            },
          },
        });

        if (payment) {
          // Send payment failure notification
          try {
            await brevo.sendEmail({
              to: [{ email: payment.booking.user.email }],
              subject: '❌ Problème de paiement - Action requise',
              htmlContent: `
                <h1>Bonjour ${payment.booking.user.firstName},</h1>
                <p>Nous avons rencontré un problème lors du traitement de votre paiement.</p>
                
                <p><strong>Détails:</strong></p>
                <ul>
                  <li>Cours: ${payment.booking.course.titleFr}</li>
                  <li>Montant: ${payment.amountEur}€</li>
                </ul>
                
                <p>Veuillez réessayer ou contacter notre support:</p>
                <ul>
                  <li>Email: support@londonenglish.partners</li>
                  <li>WhatsApp: +44 7XXX XXX XXX</li>
                </ul>
                
                <p><a href="${process.env.APP_URL}/booking">Réessayer le paiement</a></p>
              `,
            });
          } catch (emailError) {
            console.error('Error sending payment failure email:', emailError);
          }
        }
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object as any;
        const paymentIntentId = charge.payment_intent;

        // Find and update payment
        const payment = await prisma.payment.findFirst({
          where: { providerTransactionId: paymentIntentId },
          include: {
            booking: {
              include: { user: true, course: true },
            },
          },
        });

        if (payment) {
          await prisma.payment.update({
            where: { id: payment.id },
            data: {
              status: 'REFUNDED',
              refundedAt: new Date(),
            },
          });

          await prisma.booking.update({
            where: { id: payment.bookingId },
            data: {
              status: 'CANCELLED',
            },
          });

          // Send refund confirmation
          try {
            await brevo.sendEmail({
              to: [{ email: payment.booking.user.email }],
              subject: '💰 Remboursement confirmé',
              htmlContent: `
                <h1>Bonjour ${payment.booking.user.firstName},</h1>
                <p>Votre remboursement a été traité avec succès.</p>
                
                <p><strong>Détails:</strong></p>
                <ul>
                  <li>Montant remboursé: ${payment.amountEur}€</li>
                  <li>Cours: ${payment.booking.course.titleFr}</li>
                </ul>
                
                <p>Le remboursement apparaîtra sur votre compte sous 5 à 10 jours ouvrés.</p>
                
                <p>Pour toute question, contactez-nous.</p>
              `,
            });
          } catch (emailError) {
            console.error('Error sending refund email:', emailError);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Stripe webhook error:', error);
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
DESCRIPTION:Votre cours avec London English Partners\\n\\nProgramme: ${course.titleFr}\\n\\nLien de connexion: https://zoom.us/j/lep-session
LOCATION:En ligne (Zoom)
BEGIN:VALARM
ACTION:DISPLAY
DESCRIPTION:Rappel cours LEP
TRIGGER:-PT15M
END:VALARM
END:VEVENT
END:VCALENDAR`;
}
