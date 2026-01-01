// USING THIRD-PARTY CODE

// ❌ BAD: Direct dependency on external library
import * as lodash from 'lodash';

class UserService {
  processUsers(users: any[]) {
    // Direct usage of lodash everywhere
    const filtered = lodash.filter(users, { active: true });
    const sorted = lodash.sortBy(filtered, 'name');
    const grouped = lodash.groupBy(sorted, 'role');
    return grouped;
  }
}

// ✅ GOOD: Wrap external library with your own interface
interface DataProcessor {
  filter<T>(items: T[], predicate: Partial<T>): T[];
  sortBy<T>(items: T[], key: keyof T): T[];
  groupBy<T>(items: T[], key: keyof T): Record<string, T[]>;
}

class LodashDataProcessor implements DataProcessor {
  filter<T>(items: T[], predicate: Partial<T>): T[] {
    return lodash.filter(items, predicate);
  }

  sortBy<T>(items: T[], key: keyof T): T[] {
    return lodash.sortBy(items, key as string);
  }

  groupBy<T>(items: T[], key: keyof T): Record<string, T[]> {
    return lodash.groupBy(items, key as string);
  }
}

class UserService {
  constructor(private dataProcessor: DataProcessor) {}

  processUsers(users: User[]) {
    const filtered = this.dataProcessor.filter(users, { active: true });
    const sorted = this.dataProcessor.sortBy(filtered, 'name');
    const grouped = this.dataProcessor.groupBy(sorted, 'role');
    return grouped;
  }
}

// ADAPTER PATTERN for external APIs

// ❌ BAD: Direct dependency on external payment API
class CheckoutService {
  async processPayment(amount: number, cardNumber: string) {
    const stripe = new Stripe(API_KEY);
    const charge = await stripe.charges.create({
      amount: amount * 100,
      currency: 'usd',
      source: cardNumber,
    });
    return charge.status === 'succeeded';
  }
}

// ✅ GOOD: Create adapter interface
interface PaymentGateway {
  processPayment(amount: number, paymentMethod: PaymentMethod): Promise<PaymentResult>;
  refund(transactionId: string, amount: number): Promise<boolean>;
}

interface PaymentResult {
  success: boolean;
  transactionId: string;
  message: string;
}

class StripeAdapter implements PaymentGateway {
  private stripe: Stripe;

  constructor(apiKey: string) {
    this.stripe = new Stripe(apiKey);
  }

  async processPayment(
    amount: number,
    paymentMethod: PaymentMethod
  ): Promise<PaymentResult> {
    try {
      const charge = await this.stripe.charges.create({
        amount: amount * 100, // Stripe uses cents
        currency: 'usd',
        source: paymentMethod.token,
      });

      return {
        success: charge.status === 'succeeded',
        transactionId: charge.id,
        message: charge.status,
      };
    } catch (error) {
      return {
        success: false,
        transactionId: '',
        message: error.message,
      };
    }
  }

  async refund(transactionId: string, amount: number): Promise<boolean> {
    try {
      await this.stripe.refunds.create({
        charge: transactionId,
        amount: amount * 100,
      });
      return true;
    } catch {
      return false;
    }
  }
}

class PayPalAdapter implements PaymentGateway {
  async processPayment(
    amount: number,
    paymentMethod: PaymentMethod
  ): Promise<PaymentResult> {
    // Different API, same interface
    const payment = await paypal.payment.create({
      intent: 'sale',
      transactions: [{ amount: { total: amount, currency: 'USD' } }],
    });

    return {
      success: payment.state === 'approved',
      transactionId: payment.id,
      message: payment.state,
    };
  }

  async refund(transactionId: string, amount: number): Promise<boolean> {
    // PayPal refund implementation
    return true;
  }
}

class CheckoutService {
  constructor(private paymentGateway: PaymentGateway) {}

  async processPayment(amount: number, paymentMethod: PaymentMethod) {
    const result = await this.paymentGateway.processPayment(amount, paymentMethod);

    if (result.success) {
      await this.recordTransaction(result.transactionId, amount);
    }

    return result;
  }
}

// LEARNING TESTS: Test to understand third-party code

describe('LodashDataProcessor Learning Tests', () => {
  const processor = new LodashDataProcessor();

  test('filter removes items that do not match predicate', () => {
    const items = [
      { id: 1, active: true },
      { id: 2, active: false },
      { id: 3, active: true },
    ];

    const result = processor.filter(items, { active: true });

    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(3);
  });

  test('sortBy orders items by key', () => {
    const items = [
      { id: 3, name: 'Charlie' },
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ];

    const result = processor.sortBy(items, 'name');

    expect(result[0].name).toBe('Alice');
    expect(result[2].name).toBe('Charlie');
  });
});

// CLEAN BOUNDARIES: Isolate third-party dependencies

// ✅ GOOD: Create abstraction for external storage
interface StorageProvider {
  save(key: string, value: string): Promise<void>;
  get(key: string): Promise<string | null>;
  delete(key: string): Promise<void>;
}

class S3StorageProvider implements StorageProvider {
  private s3Client: S3Client;

  constructor(config: S3Config) {
    this.s3Client = new S3Client(config);
  }

  async save(key: string, value: string): Promise<void> {
    await this.s3Client.putObject({
      Bucket: this.bucket,
      Key: key,
      Body: value,
    });
  }

  async get(key: string): Promise<string | null> {
    try {
      const result = await this.s3Client.getObject({
        Bucket: this.bucket,
        Key: key,
      });
      return result.Body?.toString() || null;
    } catch {
      return null;
    }
  }

  async delete(key: string): Promise<void> {
    await this.s3Client.deleteObject({
      Bucket: this.bucket,
      Key: key,
    });
  }
}

class LocalStorageProvider implements StorageProvider {
  async save(key: string, value: string): Promise<void> {
    localStorage.setItem(key, value);
  }

  async get(key: string): Promise<string | null> {
    return localStorage.getItem(key);
  }

  async delete(key: string): Promise<void> {
    localStorage.removeItem(key);
  }
}

// Usage: Easy to switch providers
class DocumentService {
  constructor(private storage: StorageProvider) {}

  async saveDocument(id: string, content: string): Promise<void> {
    await this.storage.save(id, content);
  }

  async getDocument(id: string): Promise<string | null> {
    return this.storage.get(id);
  }
}

// Can switch between S3 and LocalStorage without changing DocumentService
const prodService = new DocumentService(new S3StorageProvider(config));
const devService = new DocumentService(new LocalStorageProvider());

