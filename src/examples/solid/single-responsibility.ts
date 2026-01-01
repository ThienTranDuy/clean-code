// SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// A class should have only one reason to change

// ❌ BAD: Multiple responsibilities
class BadInvoice {
  private items: InvoiceItem[] = [];
  private customer: Customer;

  constructor(customer: Customer) {
    this.customer = customer;
  }

  // Responsibility 1: Invoice logic
  addItem(item: InvoiceItem): void {
    this.items.push(item);
  }

  calculateTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // Responsibility 2: Database operations
  saveToDatabase(): void {
    const db = new Database();
    db.save(this);
  }

  // Responsibility 3: Report generation
  generatePDF(): Buffer {
    const pdf = new PDFGenerator();
    return pdf.generate(this);
  }

  // Responsibility 4: Email sending
  sendEmail(): void {
    const email = new EmailService();
    email.send(this.customer.email, 'Invoice', this.generatePDF());
  }
}

// ✅ GOOD: Single responsibility per class
class Invoice {
  private items: InvoiceItem[] = [];
  private customer: Customer;

  constructor(customer: Customer) {
    this.customer = customer;
  }

  addItem(item: InvoiceItem): void {
    this.items.push(item);
  }

  removeItem(itemId: string): void {
    this.items = this.items.filter(item => item.id !== itemId);
  }

  calculateTotal(): number {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  calculateTax(taxRate: number): number {
    return this.calculateTotal() * taxRate;
  }

  getItems(): InvoiceItem[] {
    return [...this.items];
  }

  getCustomer(): Customer {
    return this.customer;
  }
}

class InvoiceRepository {
  private database: Database;

  constructor(database: Database) {
    this.database = database;
  }

  save(invoice: Invoice): void {
    this.database.save(invoice);
  }

  findById(id: string): Invoice | null {
    return this.database.findById(id);
  }

  delete(id: string): void {
    this.database.delete(id);
  }
}

class InvoicePDFGenerator {
  generate(invoice: Invoice): Buffer {
    const pdf = new PDFDocument();
    
    pdf.addText(`Customer: ${invoice.getCustomer().name}`);
    pdf.addText(`Total: $${invoice.calculateTotal()}`);
    
    for (const item of invoice.getItems()) {
      pdf.addText(`${item.name}: $${item.price} x ${item.quantity}`);
    }
    
    return pdf.toBuffer();
  }
}

class InvoiceEmailService {
  private emailService: EmailService;
  private pdfGenerator: InvoicePDFGenerator;

  constructor(emailService: EmailService, pdfGenerator: InvoicePDFGenerator) {
    this.emailService = emailService;
    this.pdfGenerator = pdfGenerator;
  }

  sendInvoice(invoice: Invoice): void {
    const customer = invoice.getCustomer();
    const pdf = this.pdfGenerator.generate(invoice);
    
    this.emailService.send({
      to: customer.email,
      subject: 'Your Invoice',
      body: 'Please find your invoice attached.',
      attachments: [{ filename: 'invoice.pdf', content: pdf }],
    });
  }
}

// Usage
const customer = new Customer('John Doe', 'john@example.com');
const invoice = new Invoice(customer);
invoice.addItem({ id: '1', name: 'Product A', price: 100, quantity: 2 });
invoice.addItem({ id: '2', name: 'Product B', price: 50, quantity: 1 });

const repository = new InvoiceRepository(database);
repository.save(invoice);

const pdfGenerator = new InvoicePDFGenerator();
const emailService = new InvoiceEmailService(emailClient, pdfGenerator);
emailService.sendInvoice(invoice);

// Benefits:
// 1. Invoice class only changes when invoice logic changes
// 2. Database changes don't affect Invoice
// 3. PDF format changes don't affect Invoice
// 4. Email service changes don't affect Invoice
// 5. Easy to test each component separately

