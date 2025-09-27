import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export interface CreateOrderOptions {
  amount: number;
  currency?: string;
  receipt: string;
  notes?: Record<string, string | number>;
}

export interface PaymentVerificationOptions {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export const createRazorpayOrder = async (options: CreateOrderOptions) => {
  try {
    const order = await razorpay.orders.create({
      amount: options.amount * 100, // Convert to paise
      currency: options.currency || 'INR',
      receipt: options.receipt,
      notes: options.notes || {},
    });
    
    return order;
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    throw error;
  }
};

export const verifyPayment = async (options: PaymentVerificationOptions) => {
  try {
    const crypto = await import('crypto');
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!);
    hmac.update(options.razorpay_order_id + '|' + options.razorpay_payment_id);
    const generated_signature = hmac.digest('hex');
    
    const isAuthentic = generated_signature === options.razorpay_signature;
    
    if (isAuthentic) {
      return {
        success: true,
        paymentId: options.razorpay_payment_id,
        orderId: options.razorpay_order_id,
      };
    } else {
      return {
        success: false,
        error: 'Payment verification failed',
      };
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw error;
  }
};

export const capturePayment = async (paymentId: string, amount: number) => {
  try {
    const payment = await razorpay.payments.capture(paymentId, amount * 100);
    return payment;
  } catch (error) {
    console.error('Error capturing payment:', error);
    throw error;
  }
};

export const refundPayment = async (paymentId: string, amount: number, notes?: string) => {
  try {
    const refund = await razorpay.payments.refund(paymentId, {
      amount: amount * 100,
      notes: notes || 'Refund initiated',
    });
    return refund;
  } catch (error) {
    console.error('Error refunding payment:', error);
    throw error;
  }
};

export const getPaymentDetails = async (paymentId: string) => {
  try {
    const payment = await razorpay.payments.fetch(paymentId);
    return payment;
  } catch (error) {
    console.error('Error fetching payment details:', error);
    throw error;
  }
};

export default razorpay;
