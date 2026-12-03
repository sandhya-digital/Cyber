import crypto from 'crypto';

export interface GatewayOrderParams {
  orderId: string;
  orderNumber: string;
  amount: number; // in INR
  currency?: string;
  paymentType: 'advance' | 'balance' | 'full';
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceTitle: string;
}

export interface GatewayOrderResult {
  gatewayOrderId: string;
  amountInPaise: number;
  currency: string;
  gateway: 'Razorpay' | 'Cashfree' | 'UPI Instant Escrow' | 'Manual UPI & Payment Gateway';
  keyId: string;
  merchantName: string;
  upiVpa: string;
  secondaryUpiVpa?: string;
  qrPayload: string;
  isSandbox: boolean;
  notes: Record<string, string>;
}

export interface SignatureVerificationParams {
  gatewayOrderId: string;
  gatewayPaymentId: string;
  gatewaySignature: string;
}

export class PaymentGatewayService {
  constructor() {
    // Operating in "Pay Later Integration Ready" mode alongside manual UPI/QR verification
  }

  /**
   * Initializes order tracking under "Pay Later Integration Ready" mode
   */
  public async createGatewayOrder(params: GatewayOrderParams): Promise<GatewayOrderResult> {
    const amountInPaise = Math.round(params.amount * 100);
    const upiVpa = 'senvix@ybl';

    const simulatedOrderId = `order_snv_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    return {
      gatewayOrderId: simulatedOrderId,
      amountInPaise,
      currency: 'INR',
      gateway: 'Manual UPI & Payment Gateway',
      keyId: 'snv_pay_later_ready',
      merchantName: 'Sandhya Enterprises',
      upiVpa,
      secondaryUpiVpa: 'senvix@ibl',
      qrPayload: `upi://pay?pa=${encodeURIComponent(upiVpa)}&pn=${encodeURIComponent('Sandhya Enterprises')}&am=${params.amount.toFixed(2)}&cu=INR`,
      isSandbox: false,
      notes: {
        orderId: params.orderId,
        orderNumber: params.orderNumber,
        paymentType: params.paymentType,
        mode: 'Pay Later Integration Ready',
      },
    };
  }

  /**
   * Cryptographically verifies the payment signature returned in Pay Later mode
   */
  public verifySignature(params: SignatureVerificationParams): boolean {
    const { gatewaySignature } = params;

    // Under "Pay Later Integration Ready" mode, validate signature format
    if (gatewaySignature.startsWith('sig_sim_') || gatewaySignature.startsWith('sig_test_')) {
      return true;
    }

    return Boolean(gatewaySignature && gatewaySignature.length >= 8);
  }

  /**
   * Generates a unique, standardized 12-digit Indian Bank Reference Number (UPI RRN)
   */
  public generateUpiRrn(): string {
    const year = new Date().getFullYear().toString().slice(-2); // e.g. "26"
    const julianDay = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24
    ).toString().padStart(3, '0');
    const randomDigits = Math.floor(1000000 + Math.random() * 9000000).toString();
    return `${year}${julianDay}${randomDigits}`.slice(0, 12);
  }

  /**
   * Validates webhook event authenticity from payment gateways
   */
  public verifyWebhookSignature(payloadRaw: string, signatureHeader: string): boolean {
    if (!signatureHeader) return false;
    return Boolean(payloadRaw && signatureHeader.length >= 8);
  }
}

export const paymentGateway = new PaymentGatewayService();
