// DATA STRUCTURES: Expose data, no behavior
// ✅ GOOD: Simple data structure
interface Point {
  x: number;
  y: number;
}

const point: Point = { x: 10, y: 20 };
const distance = Math.sqrt(point.x ** 2 + point.y ** 2);

// OBJECTS: Hide data, expose behavior
// ✅ GOOD: Object with abstraction
interface Shape {
  area(): number;
  perimeter(): number;
}

class Rectangle implements Shape {
  private width: number;
  private height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  area(): number {
    return this.width * this.height;
  }

  perimeter(): number {
    return 2 * (this.width + this.height);
  }
}

class Circle implements Shape {
  private radius: number;

  constructor(radius: number) {
    this.radius = radius;
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }

  perimeter(): number {
    return 2 * Math.PI * this.radius;
  }
}

// ❌ BAD: Hybrid structure (half object, half data structure)
class BadEmployee {
  public name: string; // Exposed data
  public salary: number; // Exposed data
  
  calculateBonus(): number {
    return this.salary * 0.1;
  }
}

// ✅ GOOD: Pure object
class GoodEmployee {
  private name: string;
  private salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  getName(): string {
    return this.name;
  }

  calculateBonus(): number {
    return this.salary * 0.1;
  }

  getTotalCompensation(): number {
    return this.salary + this.calculateBonus();
  }
}

// LAW OF DEMETER: Don't chain calls through multiple objects
// ❌ BAD: Violates Law of Demeter
class Customer {
  getAddress(): Address {
    return this.address;
  }
}

class Order {
  getCustomer(): Customer {
    return this.customer;
  }
}

// Usage (BAD):
const zipCode = order.getCustomer().getAddress().getZipCode(); // Train wreck!

// ✅ GOOD: Follow Law of Demeter
class Order {
  getCustomerZipCode(): string {
    return this.customer.getZipCode();
  }
}

class Customer {
  getZipCode(): string {
    return this.address.getZipCode();
  }
}

// Usage (GOOD):
const zipCode = order.getCustomerZipCode(); // Clean!

// DATA TRANSFER OBJECTS (DTO)
// ✅ GOOD: Pure DTO for data transfer
interface UserDTO {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
}

// ✅ GOOD: Active Record pattern (DTO + database methods)
class UserRecord {
  public id: string;
  public email: string;
  public firstName: string;
  public lastName: string;
  
  save(): void {
    database.save(this);
  }
  
  static find(id: string): UserRecord {
    return database.findById(id);
  }
  
  delete(): void {
    database.delete(this.id);
  }
}

// ✅ GOOD: Separation of concerns
class User {
  private id: string;
  private email: string;
  private firstName: string;
  private lastName: string;

  constructor(id: string, email: string, firstName: string, lastName: string) {
    this.id = id;
    this.email = email;
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  changeEmail(newEmail: string): void {
    if (this.isValidEmail(newEmail)) {
      this.email = newEmail;
    }
  }

  private isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

class UserRepository {
  save(user: User): void {
    database.save(user);
  }

  findById(id: string): User | null {
    return database.findById(id);
  }

  delete(id: string): void {
    database.delete(id);
  }
}

