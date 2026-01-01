// DEPENDENCY INVERSION PRINCIPLE (DIP)
// 1. High-level modules should not depend on low-level modules. Both should depend on abstractions.
// 2. Abstractions should not depend on details. Details should depend on abstractions.

// ❌ BAD: High-level depends on low-level
class BadMySQLDatabase {
  connect(): void {
    console.log('Connecting to MySQL...');
  }

  query(sql: string): any[] {
    console.log(`Executing SQL: ${sql}`);
    return [];
  }
}

class BadUserService {
  private database: BadMySQLDatabase; // Depends on concrete class!

  constructor() {
    this.database = new BadMySQLDatabase(); // Tightly coupled!
  }

  getUser(id: string): User | null {
    this.database.connect();
    const results = this.database.query(`SELECT * FROM users WHERE id = ${id}`);
    return results[0] || null;
  }
}
// Cannot switch to PostgreSQL or MongoDB without modifying UserService!

// ✅ GOOD: Both depend on abstraction
interface Database {
  connect(): void;
  query(sql: string): any[];
  disconnect(): void;
}

class MySQLDatabase implements Database {
  connect(): void {
    console.log('Connecting to MySQL...');
  }

  query(sql: string): any[] {
    console.log(`Executing MySQL query: ${sql}`);
    return [];
  }

  disconnect(): void {
    console.log('Disconnecting from MySQL...');
  }
}

class PostgreSQLDatabase implements Database {
  connect(): void {
    console.log('Connecting to PostgreSQL...');
  }

  query(sql: string): any[] {
    console.log(`Executing PostgreSQL query: ${sql}`);
    return [];
  }

  disconnect(): void {
    console.log('Disconnecting from PostgreSQL...');
  }
}

class MongoDatabase implements Database {
  connect(): void {
    console.log('Connecting to MongoDB...');
  }

  query(sql: string): any[] {
    console.log(`Executing MongoDB query: ${sql}`);
    return [];
  }

  disconnect(): void {
    console.log('Disconnecting from MongoDB...');
  }
}

class UserService {
  constructor(private database: Database) {} // Depends on abstraction!

  getUser(id: string): User | null {
    this.database.connect();
    const results = this.database.query(`SELECT * FROM users WHERE id = ${id}`);
    this.database.disconnect();
    return results[0] || null;
  }

  getAllUsers(): User[] {
    this.database.connect();
    const results = this.database.query('SELECT * FROM users');
    this.database.disconnect();
    return results;
  }
}

// Easy to switch databases!
const mysqlService = new UserService(new MySQLDatabase());
const postgresService = new UserService(new PostgreSQLDatabase());
const mongoService = new UserService(new MongoDatabase());

// Another example: Notification system

// ❌ BAD: Depends on concrete implementations
class BadEmailSender {
  send(to: string, message: string): void {
    console.log(`Sending email to ${to}: ${message}`);
  }
}

class BadNotificationService {
  private emailSender: BadEmailSender;

  constructor() {
    this.emailSender = new BadEmailSender(); // Tightly coupled!
  }

  notifyUser(userId: string, message: string): void {
    const user = getUserById(userId);
    this.emailSender.send(user.email, message);
  }
}
// Cannot add SMS or Push notifications without modifying this class!

// ✅ GOOD: Depends on abstraction
interface MessageSender {
  send(recipient: string, message: string): Promise<void>;
}

class EmailSender implements MessageSender {
  async send(recipient: string, message: string): Promise<void> {
    console.log(`Sending email to ${recipient}: ${message}`);
    // Email sending logic
  }
}

class SMSSender implements MessageSender {
  async send(recipient: string, message: string): Promise<void> {
    console.log(`Sending SMS to ${recipient}: ${message}`);
    // SMS sending logic
  }
}

class PushNotificationSender implements MessageSender {
  async send(recipient: string, message: string): Promise<void> {
    console.log(`Sending push notification to ${recipient}: ${message}`);
    // Push notification logic
  }
}

class NotificationService {
  private senders: MessageSender[];

  constructor(senders: MessageSender[]) {
    this.senders = senders;
  }

  async notifyUser(recipient: string, message: string): Promise<void> {
    await Promise.all(this.senders.map(sender => sender.send(recipient, message)));
  }
}

// Flexible configuration
const emailOnly = new NotificationService([new EmailSender()]);

const multiChannel = new NotificationService([
  new EmailSender(),
  new SMSSender(),
  new PushNotificationSender(),
]);

await emailOnly.notifyUser('user@example.com', 'Hello!');
await multiChannel.notifyUser('user@example.com', 'Important update!');

// Example: Payment processing

// ❌ BAD: Direct dependency on payment gateway
class BadStripePayment {
  charge(amount: number, token: string): boolean {
    console.log(`Charging $${amount} via Stripe`);
    return true;
  }
}

class BadOrderService {
  private payment: BadStripePayment;

  constructor() {
    this.payment = new BadStripePayment();
  }

  processOrder(order: Order): boolean {
    return this.payment.charge(order.total, order.paymentToken);
  }
}

// ✅ GOOD: Depends on abstraction
interface PaymentGateway {
  processPayment(amount: number, paymentDetails: PaymentDetails): Promise<PaymentResult>;
  refund(transactionId: string, amount: number): Promise<boolean>;
}

interface PaymentResult {
  success: boolean;
  transactionId: string;
  message: string;
}

class StripePaymentGateway implements PaymentGateway {
  async processPayment(
    amount: number,
    paymentDetails: PaymentDetails
  ): Promise<PaymentResult> {
    console.log(`Processing $${amount} via Stripe`);
    // Stripe-specific logic
    return {
      success: true,
      transactionId: 'stripe_123',
      message: 'Payment successful',
    };
  }

  async refund(transactionId: string, amount: number): Promise<boolean> {
    console.log(`Refunding $${amount} via Stripe`);
    return true;
  }
}

class PayPalPaymentGateway implements PaymentGateway {
  async processPayment(
    amount: number,
    paymentDetails: PaymentDetails
  ): Promise<PaymentResult> {
    console.log(`Processing $${amount} via PayPal`);
    // PayPal-specific logic
    return {
      success: true,
      transactionId: 'paypal_456',
      message: 'Payment successful',
    };
  }

  async refund(transactionId: string, amount: number): Promise<boolean> {
    console.log(`Refunding $${amount} via PayPal`);
    return true;
  }
}

class OrderService {
  constructor(private paymentGateway: PaymentGateway) {}

  async processOrder(order: Order): Promise<boolean> {
    const result = await this.paymentGateway.processPayment(
      order.total,
      order.paymentDetails
    );

    if (result.success) {
      await this.fulfillOrder(order);
      return true;
    }

    return false;
  }

  async refundOrder(orderId: string, transactionId: string, amount: number): Promise<boolean> {
    return this.paymentGateway.refund(transactionId, amount);
  }

  private async fulfillOrder(order: Order): Promise<void> {
    console.log(`Fulfilling order ${order.id}`);
  }
}

// Dependency Injection
const stripeOrderService = new OrderService(new StripePaymentGateway());
const paypalOrderService = new OrderService(new PayPalPaymentGateway());

// Example: Logging

// ❌ BAD: Direct dependency on console
class BadService {
  doSomething(): void {
    console.log('Doing something...'); // Direct dependency!
  }
}

// ✅ GOOD: Depends on logger abstraction
interface Logger {
  info(message: string): void;
  error(message: string, error?: Error): void;
  warn(message: string): void;
  debug(message: string): void;
}

class ConsoleLogger implements Logger {
  info(message: string): void {
    console.log(`[INFO] ${message}`);
  }

  error(message: string, error?: Error): void {
    console.error(`[ERROR] ${message}`, error);
  }

  warn(message: string): void {
    console.warn(`[WARN] ${message}`);
  }

  debug(message: string): void {
    console.debug(`[DEBUG] ${message}`);
  }
}

class FileLogger implements Logger {
  constructor(private filePath: string) {}

  info(message: string): void {
    this.writeToFile(`[INFO] ${message}`);
  }

  error(message: string, error?: Error): void {
    this.writeToFile(`[ERROR] ${message} ${error?.stack}`);
  }

  warn(message: string): void {
    this.writeToFile(`[WARN] ${message}`);
  }

  debug(message: string): void {
    this.writeToFile(`[DEBUG] ${message}`);
  }

  private writeToFile(message: string): void {
    // Write to file logic
  }
}

class Service {
  constructor(private logger: Logger) {}

  doSomething(): void {
    this.logger.info('Doing something...');
    try {
      // Business logic
      this.logger.debug('Process completed successfully');
    } catch (error) {
      this.logger.error('Failed to process', error);
    }
  }
}

// Can switch loggers easily
const consoleService = new Service(new ConsoleLogger());
const fileService = new Service(new FileLogger('/var/log/app.log'));

