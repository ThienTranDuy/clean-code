// CLASS ORGANIZATION

class Employee {
  // 1. Public static constants
  public static readonly MAX_VACATION_DAYS = 30;
  public static readonly MIN_SALARY = 50000;

  // 2. Private static variables
  private static employeeCount = 0;

  // 3. Private instance variables
  private id: string;
  private name: string;
  private salary: number;
  private vacationDays: number;

  // 4. Constructor
  constructor(id: string, name: string, salary: number) {
    this.id = id;
    this.name = name;
    this.salary = salary;
    this.vacationDays = 0;
    Employee.employeeCount++;
  }

  // 5. Public functions
  public getName(): string {
    return this.name;
  }

  public getSalary(): number {
    return this.salary;
  }

  public requestVacation(days: number): boolean {
    if (this.canTakeVacation(days)) {
      this.vacationDays += days;
      return true;
    }
    return false;
  }

  // 6. Private utility functions
  private canTakeVacation(days: number): boolean {
    return this.vacationDays + days <= Employee.MAX_VACATION_DAYS;
  }
}

// SINGLE RESPONSIBILITY PRINCIPLE (SRP)

// ❌ BAD: Class with multiple responsibilities
class BadEmployee {
  private name: string;
  private salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  // Responsibility 1: Employee data management
  getName(): string {
    return this.name;
  }

  // Responsibility 2: Salary calculation
  calculatePay(): number {
    return this.salary * 1.1;
  }

  // Responsibility 3: Database operations
  save(): void {
    database.save(this);
  }

  // Responsibility 4: Report generation
  generateReport(): string {
    return `Employee: ${this.name}, Salary: ${this.salary}`;
  }
}

// ✅ GOOD: Separate responsibilities
class Employee {
  constructor(
    private id: string,
    private name: string,
    private salary: number
  ) {}

  getName(): string {
    return this.name;
  }

  getSalary(): number {
    return this.salary;
  }

  getId(): string {
    return this.id;
  }
}

class PayrollCalculator {
  calculatePay(employee: Employee): number {
    return employee.getSalary() * 1.1;
  }

  calculateBonus(employee: Employee, performance: number): number {
    return employee.getSalary() * performance;
  }
}

class EmployeeRepository {
  save(employee: Employee): void {
    database.save(employee);
  }

  findById(id: string): Employee | null {
    return database.findById(id);
  }

  delete(id: string): void {
    database.delete(id);
  }
}

class EmployeeReportGenerator {
  generate(employee: Employee): string {
    return `Employee: ${employee.getName()}, Salary: ${employee.getSalary()}`;
  }

  generateDetailed(employee: Employee, payroll: PayrollCalculator): string {
    const pay = payroll.calculatePay(employee);
    return `${employee.getName()} - Total Pay: ${pay}`;
  }
}

// COHESION: Instance variables used by many methods

// ❌ BAD: Low cohesion
class BadStack {
  private elements: any[] = [];
  private size: number = 0;
  private capacity: number = 100;
  private logger: Logger = new Logger();

  push(element: any): void {
    if (this.size < this.capacity) {
      this.elements.push(element);
      this.size++;
    }
  }

  pop(): any {
    if (this.size > 0) {
      this.size--;
      return this.elements.pop();
    }
  }

  log(message: string): void {
    this.logger.info(message); // Only uses logger
  }
}

// ✅ GOOD: High cohesion
class Stack<T> {
  private elements: T[] = [];
  private capacity: number;

  constructor(capacity: number = 100) {
    this.capacity = capacity;
  }

  push(element: T): void {
    if (this.size() < this.capacity) {
      this.elements.push(element);
    }
  }

  pop(): T | undefined {
    return this.elements.pop();
  }

  peek(): T | undefined {
    return this.elements[this.elements.length - 1];
  }

  size(): number {
    return this.elements.length;
  }

  isEmpty(): boolean {
    return this.elements.length === 0;
  }
}
// All methods use the instance variables

// OPEN-CLOSED PRINCIPLE (OCP)

// ❌ BAD: Not open for extension
class BadAreaCalculator {
  calculateArea(shapes: any[]): number {
    let total = 0;
    for (const shape of shapes) {
      if (shape.type === 'circle') {
        total += Math.PI * shape.radius ** 2;
      } else if (shape.type === 'rectangle') {
        total += shape.width * shape.height;
      } else if (shape.type === 'triangle') {
        total += (shape.base * shape.height) / 2;
      }
      // Need to modify this class for each new shape type!
    }
    return total;
  }
}

// ✅ GOOD: Open for extension, closed for modification
interface Shape {
  area(): number;
}

class Circle implements Shape {
  constructor(private radius: number) {}

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  area(): number {
    return this.width * this.height;
  }
}

class Triangle implements Shape {
  constructor(private base: number, private height: number) {}

  area(): number {
    return (this.base * this.height) / 2;
  }
}

class AreaCalculator {
  calculateTotalArea(shapes: Shape[]): number {
    return shapes.reduce((total, shape) => total + shape.area(), 0);
  }
}
// Can add new shapes without modifying AreaCalculator

// SMALL CLASSES

// ❌ BAD: Large class (God Object)
class BadUserManager {
  createUser() {}
  deleteUser() {}
  updateUser() {}
  authenticateUser() {}
  authorizeUser() {}
  sendEmail() {}
  generateReport() {}
  validateInput() {}
  logActivity() {}
  calculateStatistics() {}
  exportData() {}
  importData() {}
  // ... 50+ more methods
}

// ✅ GOOD: Small, focused classes
class UserService {
  constructor(
    private userRepository: UserRepository,
    private userValidator: UserValidator
  ) {}

  createUser(data: UserData): User {
    this.userValidator.validate(data);
    return this.userRepository.save(new User(data));
  }

  deleteUser(id: string): void {
    this.userRepository.delete(id);
  }

  updateUser(id: string, data: Partial<UserData>): User {
    const user = this.userRepository.findById(id);
    if (!user) {
      throw new UserNotFoundException(id);
    }
    user.update(data);
    return this.userRepository.save(user);
  }
}

class AuthenticationService {
  authenticate(username: string, password: string): boolean {
    const user = this.userRepository.findByUsername(username);
    return user && user.checkPassword(password);
  }
}

class AuthorizationService {
  authorize(user: User, resource: string, action: string): boolean {
    return user.hasPermission(resource, action);
  }
}

class UserNotificationService {
  sendWelcomeEmail(user: User): void {
    this.emailService.send(user.email, 'Welcome!');
  }

  sendPasswordResetEmail(user: User, token: string): void {
    this.emailService.send(user.email, `Reset token: ${token}`);
  }
}

class UserReportService {
  generateUserReport(userId: string): Report {
    const user = this.userRepository.findById(userId);
    return this.reportGenerator.generate(user);
  }
}

