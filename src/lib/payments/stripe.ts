import Stripe from 'stripe';
import { Payment } from '@/types';

export class StripeService {
  private stripe: Stripe;

  constructor(secretKey: string) {
    this.stripe = new Stripe(secretKey, {
      apiVersion: '2024-04-10',
    });
  }

  async createPaymentIntent(params: {
    amount: number;
    currency: string;
    metadata?: Record<string, string>;
    customerEmail?: string;
  }) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: Math.round(params.amount * 100), // Convert to cents
        currency: params.currency.toLowerCase(),
        metadata: params.metadata,
        receipt_email: params.customerEmail,
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return {
        clientSecret: paymentIntent.client_secret,
        id: paymentIntent.id,
        status: paymentIntent.status,
      };
    } catch (error) {
      console.error('Stripe payment intent error:', error);
      throw error;
    }
  }

  async confirmPayment(paymentIntentId: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
      return {
        id: paymentIntent.id,
        status: this.mapStripeStatus(paymentIntent.status),
        amount: paymentIntent.amount / 100,
        currency: paymentIntent.currency.toUpperCase(),
      };
    } catch (error) {
      console.error('Stripe confirm error:', error);
      throw error;
    }
  }

  async createRefund(paymentIntentId: string, amount?: number) {
    try {
      const refund = await this.stripe.refunds.create({
        payment_intent: paymentIntentId,
        ...(amount && { amount: Math.round(amount * 100) }),
      });

      return {
        id: refund.id,
        status: refund.status,
        amount: refund.amount ? refund.amount / 100 : undefined,
      };
    } catch (error) {
      console.error('Stripe refund error:', error);
      throw error;
    }
  }

  async constructEventFromPayload(payload: string, signature: string, webhookSecret: string) {
    try {
      return this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
    } catch (error) {
      console.error('Stripe webhook verification error:', error);
      throw error;
    }
  }

  private mapStripeStatus(status: string): Payment['status'] {
    const statusMap: Record<string, Payment['status']> = {
      'succeeded': 'PAID',
      'processing': 'PENDING',
      'requires_payment_method': 'PENDING',
      'requires_confirmation': 'PENDING',
      'requires_action': 'PENDING',
      'canceled': 'FAILED',
    };
    
    return statusMap[status] || 'PENDING';
  }
}

// Webhook event handlers
export async function handleStripeWebhook(event: Stripe.Event) {
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      console.log('Payment succeeded:', paymentIntent.id);
      // Update booking payment status
      break;

    case 'payment_intent.payment_failed':
      const failedPayment = event.data.object as Stripe.PaymentIntent;
      console.log('Payment failed:', failedPayment.id);
      // Handle failed payment
      break;

    case 'charge.refunded':
      const refund = event.data.object as Stripe.Charge;
      console.log('Refund processed:', refund.id);
      // Handle refund
      break;

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }
}
