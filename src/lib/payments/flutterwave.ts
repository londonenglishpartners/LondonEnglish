import { Payment } from '@/types';

const FLUTTERWAVE_BASE_URL = 'https://api.flutterwave.com/v3';

interface FlutterwaveConfig {
  publicKey: string;
  secretKey: string;
}

interface PaymentPayload {
  tx_ref: string;
  amount: number;
  currency: string;
  redirect_url: string;
  customer: {
    email: string;
    phonenumber: string;
    name: string;
  };
  customizations?: {
    title?: string;
    description?: string;
    logo?: string;
  };
  meta?: Record<string, any>;
}

export class FlutterwaveService {
  private secretKey: string;
  private publicKey: string;

  constructor(config: FlutterwaveConfig) {
    this.secretKey = config.secretKey;
    this.publicKey = config.publicKey;
  }

  async initiatePayment(payload: PaymentPayload) {
    try {
      const response = await fetch(`${FLUTTERWAVE_BASE_URL}/payments`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.secretKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          payment_options: 'card, mobilemoney',
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Payment initiation failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Flutterwave payment error:', error);
      throw error;
    }
  }

  async verifyPayment(transactionId: string) {
    try {
      const response = await fetch(
        `${FLUTTERWAVE_BASE_URL}/transactions/${transactionId}/verify`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.secretKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Payment verification failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Flutterwave verification error:', error);
      throw error;
    }
  }

  async initiateMobileMoneyPayment(payload: PaymentPayload, provider: string) {
    // Mobile money specific payload
    const mobileMoneyPayload = {
      ...payload,
      payment_type: 'mobilemoney',
      meta: {
        ...payload.meta,
        provider,
      },
    };

    return this.initiatePayment(mobileMoneyPayload);
  }

  // Validate webhook signature
  verifyWebhookSignature(signature: string, payload: string, secret: string): boolean {
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');
    
    return signature === expectedSignature;
  }
}

// Payment status mapping
export function mapFlutterwaveStatus(status: string): Payment['status'] {
  const statusMap: Record<string, Payment['status']> = {
    'successful': 'PAID',
    'completed': 'PAID',
    'pending': 'PENDING',
    'failed': 'FAILED',
    'cancelled': 'FAILED',
  };
  
  return statusMap[status.toLowerCase()] || 'PENDING';
}

// Country-specific mobile money configurations
export const mobileMoneyConfig: Record<string, { code: string; network: string }> = {
  'orange_money_ci': { code: 'CI', network: 'ORANGE' },
  'mtn_money_ci': { code: 'CI', network: 'MTN' },
  'wave_ci': { code: 'CI', network: 'WAVE' },
  'orange_money_sn': { code: 'SN', network: 'ORANGE' },
  'wave_sn': { code: 'SN', network: 'WAVE' },
  'free_money_sn': { code: 'SN', network: 'FREE' },
  'orange_money_cm': { code: 'CM', network: 'ORANGE' },
  'mtn_money_cm': { code: 'CM', network: 'MTN' },
  'orange_money_ml': { code: 'ML', network: 'ORANGE' },
  'orange_money_bf': { code: 'BF', network: 'ORANGE' },
};
