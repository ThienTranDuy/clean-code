// OPEN-CLOSED PRINCIPLE (OCP)
// Open for extension, closed for modification

// ❌ BAD: Need to modify class for new discount types
class BadDiscountCalculator {
  calculate(customer: Customer, amount: number): number {
    if (customer.type === 'regular') {
      return amount;
    } else if (customer.type === 'premium') {
      return amount * 0.9; // 10% discount
    } else if (customer.type === 'vip') {
      return amount * 0.8; // 20% discount
    } else if (customer.type === 'employee') {
      return amount * 0.7; // 30% discount
    }
    // Need to modify this method for each new customer type!
    return amount;
  }
}

// ✅ GOOD: Open for extension, closed for modification
interface DiscountStrategy {
  calculate(amount: number): number;
}

class NoDiscount implements DiscountStrategy {
  calculate(amount: number): number {
    return amount;
  }
}

class PremiumDiscount implements DiscountStrategy {
  calculate(amount: number): number {
    return amount * 0.9; // 10% off
  }
}

class VIPDiscount implements DiscountStrategy {
  calculate(amount: number): number {
    return amount * 0.8; // 20% off
  }
}

class EmployeeDiscount implements DiscountStrategy {
  calculate(amount: number): number {
    return amount * 0.7; // 30% off
  }
}

// Can add new discount types without modifying existing code
class SeasonalDiscount implements DiscountStrategy {
  constructor(private discountPercent: number) {}

  calculate(amount: number): number {
    return amount * (1 - this.discountPercent / 100);
  }
}

class Customer {
  constructor(
    private name: string,
    private discountStrategy: DiscountStrategy
  ) {}

  getDiscount(amount: number): number {
    return this.discountStrategy.calculate(amount);
  }
}

// Usage
const regularCustomer = new Customer('John', new NoDiscount());
const premiumCustomer = new Customer('Jane', new PremiumDiscount());
const vipCustomer = new Customer('Bob', new VIPDiscount());
const seasonalCustomer = new Customer('Alice', new SeasonalDiscount(15));

// Another example: Payment processing

// ❌ BAD: Modification required for new payment methods
class BadPaymentProcessor {
  process(paymentType: string, amount: number): boolean {
    if (paymentType === 'credit-card') {
      return this.processCreditCard(amount);
    } else if (paymentType === 'paypal') {
      return this.processPayPal(amount);
    } else if (paymentType === 'bitcoin') {
      return this.processBitcoin(amount);
    }
    // Need to modify for each new payment method!
    return false;
  }

  private processCreditCard(amount: number): boolean {
    // ...
  }

  private processPayPal(amount: number): boolean {
    // ...
  }

  private processBitcoin(amount: number): boolean {
    // ...
  }
}

// ✅ GOOD: Extension without modification
interface PaymentMethod {
  process(amount: number): Promise<PaymentResult>;
  validate(paymentDetails: any): boolean;
}

class CreditCardPayment implements PaymentMethod {
  async process(amount: number): Promise<PaymentResult> {
    // Credit card processing logic
    return { success: true, transactionId: '123' };
  }

  validate(paymentDetails: any): boolean {
    return paymentDetails.cardNumber && paymentDetails.cvv;
  }
}

class PayPalPayment implements PaymentMethod {
  async process(amount: number): Promise<PaymentResult> {
    // PayPal processing logic
    return { success: true, transactionId: '456' };
  }

  validate(paymentDetails: any): boolean {
    return paymentDetails.email && paymentDetails.password;
  }
}

class BitcoinPayment implements PaymentMethod {
  async process(amount: number): Promise<PaymentResult> {
    // Bitcoin processing logic
    return { success: true, transactionId: '789' };
  }

  validate(paymentDetails: any): boolean {
    return paymentDetails.walletAddress;
  }
}

// Can add new payment methods without touching existing code
class ApplePayPayment implements PaymentMethod {
  async process(amount: number): Promise<PaymentResult> {
    return { success: true, transactionId: 'apple-123' };
  }

  validate(paymentDetails: any): boolean {
    return paymentDetails.token;
  }
}

class PaymentProcessor {
  constructor(private paymentMethod: PaymentMethod) {}

  async processPayment(amount: number, details: any): Promise<PaymentResult> {
    if (!this.paymentMethod.validate(details)) {
      throw new Error('Invalid payment details');
    }
    return this.paymentMethod.process(amount);
  }
}

// Usage
const creditCardProcessor = new PaymentProcessor(new CreditCardPayment());
const paypalProcessor = new PaymentProcessor(new PayPalPayment());
const bitcoinProcessor = new PaymentProcessor(new BitcoinPayment());

await creditCardProcessor.processPayment(100, {
  cardNumber: '1234',
  cvv: '123',
});

// Example: Notification system

interface NotificationChannel {
  send(message: string, recipient: string): Promise<void>;
}

class EmailNotification implements NotificationChannel {
  async send(message: string, recipient: string): Promise<void> {
    // Send email
    console.log(`Email to ${recipient}: ${message}`);
  }
}

class SMSNotification implements NotificationChannel {
  async send(message: string, recipient: string): Promise<void> {
    // Send SMS
    console.log(`SMS to ${recipient}: ${message}`);
  }
}

class PushNotification implements NotificationChannel {
  async send(message: string, recipient: string): Promise<void> {
    // Send push notification
    console.log(`Push to ${recipient}: ${message}`);
  }
}

// Easy to add new channels
class SlackNotification implements NotificationChannel {
  async send(message: string, recipient: string): Promise<void> {
    console.log(`Slack to ${recipient}: ${message}`);
  }
}

class NotificationService {
  private channels: NotificationChannel[] = [];

  addChannel(channel: NotificationChannel): void {
    this.channels.push(channel);
  }

  async sendToAll(message: string, recipient: string): Promise<void> {
    await Promise.all(
      this.channels.map(channel => channel.send(message, recipient))
    );
  }
}

// Usage
const notifier = new NotificationService();
notifier.addChannel(new EmailNotification());
notifier.addChannel(new SMSNotification());
notifier.addChannel(new PushNotification());
notifier.addChannel(new SlackNotification());

await notifier.sendToAll('Hello!', 'user@example.com');

