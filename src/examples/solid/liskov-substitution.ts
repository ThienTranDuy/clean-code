// LISKOV SUBSTITUTION PRINCIPLE (LSP)
// Subtypes must be substitutable for their base types

// ❌ BAD: Violates LSP
class BadBird {
  fly(): void {
    console.log('Flying...');
  }
}

class BadPenguin extends BadBird {
  fly(): void {
    throw new Error('Penguins cannot fly!'); // Breaks LSP!
  }
}

function makeBirdFly(bird: BadBird): void {
  bird.fly(); // Will throw error if bird is Penguin!
}

const bird = new BadBird();
const penguin = new BadPenguin();

makeBirdFly(bird); // Works
makeBirdFly(penguin); // Throws error! Violates LSP

// ✅ GOOD: Respects LSP
interface Bird {
  eat(): void;
  sleep(): void;
}

interface FlyingBird extends Bird {
  fly(): void;
}

interface SwimmingBird extends Bird {
  swim(): void;
}

class Sparrow implements FlyingBird {
  eat(): void {
    console.log('Eating seeds');
  }

  sleep(): void {
    console.log('Sleeping in nest');
  }

  fly(): void {
    console.log('Flying in the sky');
  }
}

class Penguin implements SwimmingBird {
  eat(): void {
    console.log('Eating fish');
  }

  sleep(): void {
    console.log('Sleeping on ice');
  }

  swim(): void {
    console.log('Swimming in water');
  }
}

function makeFlyingBirdFly(bird: FlyingBird): void {
  bird.fly(); // Type-safe, only accepts flying birds
}

function makeSwimmingBirdSwim(bird: SwimmingBird): void {
  bird.swim(); // Type-safe, only accepts swimming birds
}

// Another example: Rectangle-Square problem

// ❌ BAD: Classic LSP violation
class BadRectangle {
  protected width: number = 0;
  protected height: number = 0;

  setWidth(width: number): void {
    this.width = width;
  }

  setHeight(height: number): void {
    this.height = height;
  }

  getArea(): number {
    return this.width * this.height;
  }
}

class BadSquare extends BadRectangle {
  setWidth(width: number): void {
    this.width = width;
    this.height = width; // Violates rectangle behavior!
  }

  setHeight(height: number): void {
    this.width = height;
    this.height = height; // Violates rectangle behavior!
  }
}

function testRectangle(rectangle: BadRectangle): void {
  rectangle.setWidth(5);
  rectangle.setHeight(4);
  const area = rectangle.getArea();
  console.assert(area === 20); // Fails for BadSquare!
}

const rect = new BadRectangle();
const square = new BadSquare();

testRectangle(rect); // Works, area = 20
testRectangle(square); // Fails! area = 16, violates LSP

// ✅ GOOD: Proper abstraction
interface Shape {
  getArea(): number;
  getPerimeter(): number;
}

class Rectangle implements Shape {
  constructor(private width: number, private height: number) {}

  setWidth(width: number): void {
    this.width = width;
  }

  setHeight(height: number): void {
    this.height = height;
  }

  getArea(): number {
    return this.width * this.height;
  }

  getPerimeter(): number {
    return 2 * (this.width + this.height);
  }
}

class Square implements Shape {
  constructor(private side: number) {}

  setSide(side: number): void {
    this.side = side;
  }

  getArea(): number {
    return this.side * this.side;
  }

  getPerimeter(): number {
    return 4 * this.side;
  }
}

function calculateTotalArea(shapes: Shape[]): number {
  return shapes.reduce((total, shape) => total + shape.getArea(), 0);
}

// Both Rectangle and Square work correctly
const shapes: Shape[] = [
  new Rectangle(5, 4),
  new Square(3),
  new Rectangle(10, 2),
];

console.log(calculateTotalArea(shapes)); // Works perfectly!

// Example: Account hierarchy

// ❌ BAD: Checking account shouldn't allow interest
class BadAccount {
  protected balance: number = 0;

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (this.balance >= amount) {
      this.balance -= amount;
    }
  }

  addInterest(rate: number): void {
    this.balance += this.balance * rate;
  }
}

class BadCheckingAccount extends BadAccount {
  addInterest(rate: number): void {
    throw new Error('Checking accounts do not earn interest!'); // Violates LSP!
  }
}

// ✅ GOOD: Separate interfaces
interface Account {
  deposit(amount: number): void;
  withdraw(amount: number): void;
  getBalance(): number;
}

interface InterestBearingAccount extends Account {
  addInterest(rate: number): void;
  getInterestRate(): number;
}

class CheckingAccount implements Account {
  private balance: number = 0;

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (this.balance >= amount) {
      this.balance -= amount;
    }
  }

  getBalance(): number {
    return this.balance;
  }
}

class SavingsAccount implements InterestBearingAccount {
  private balance: number = 0;
  private interestRate: number = 0.05;

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (this.balance >= amount) {
      this.balance -= amount;
    }
  }

  getBalance(): number {
    return this.balance;
  }

  addInterest(rate: number): void {
    this.balance += this.balance * rate;
  }

  getInterestRate(): number {
    return this.interestRate;
  }
}

// Type-safe operations
function processInterestAccounts(accounts: InterestBearingAccount[]): void {
  accounts.forEach(account => {
    account.addInterest(account.getInterestRate());
  });
}

const checkingAcct = new CheckingAccount();
const savingsAcct = new SavingsAccount();

// Only savings account can be used with interest function
processInterestAccounts([savingsAcct]); // ✅ Works
// processInterestAccounts([checkingAcct]); // ❌ Compile error - type safe!

