import { env } from '../config/env.js';

export interface PaymentIntentRequest {
  orderId: string;
  amountPaise: number;
  currency: 'INR';
  method: 'razorpay' | 'upi' | 'cod';
}

export interface PaymentServiceStatus {
  enabled: boolean;
  provider: 'razorpay' | 'none';
  supportedMethods: string[];
  message: string;
}

/**
 * Modular payment service prepared for future Razorpay / UPI / COD integration.
 * Strictly disabled in demo mode and until client production approval.
 */
export function getPaymentServiceStatus(): PaymentServiceStatus {
  const configured =
    env.APP_MODE === 'production' && Boolean(env.RAZORPAY_KEY_ID) && Boolean(env.RAZORPAY_KEY_SECRET);

  return {
    enabled: configured,
    provider: configured ? 'razorpay' : 'none',
    supportedMethods: configured ? ['upi', 'razorpay', 'cod'] : ['whatsapp_manual'],
    message: configured
      ? 'Razorpay gateway configured'
      : 'Online payments are disabled. All enquiries are routed via WhatsApp.',
  };
}

export async function createPaymentIntent(_req: PaymentIntentRequest): Promise<never> {
  throw new Error('Online payments are currently disabled. Please complete enquiries via WhatsApp.');
}
