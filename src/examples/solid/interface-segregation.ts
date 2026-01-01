// INTERFACE SEGREGATION PRINCIPLE (ISP)
// Clients should not be forced to depend on interfaces they don't use

// ❌ BAD: Fat interface
interface BadWorker {
  work(): void;
  eat(): void;
  sleep(): void;
  getPaid(): void;
}

class BadHumanWorker implements BadWorker {
  work(): void {
    console.log('Working...');
  }

  eat(): void {
    console.log('Eating lunch...');
  }

  sleep(): void {
    console.log('Sleeping...');
  }

  getPaid(): void {
    console.log('Getting paid...');
  }
}

class BadRobotWorker implements BadWorker {
  work(): void {
    console.log('Robot working...');
  }

  eat(): void {
    throw new Error('Robots do not eat!'); // Forced to implement!
  }

  sleep(): void {
    throw new Error('Robots do not sleep!'); // Forced to implement!
  }

  getPaid(): void {
    throw new Error('Robots do not get paid!'); // Forced to implement!
  }
}

// ✅ GOOD: Segregated interfaces
interface Workable {
  work(): void;
}

interface Eatable {
  eat(): void;
}

interface Sleepable {
  sleep(): void;
}

interface Payable {
  getPaid(): void;
}

class HumanWorker implements Workable, Eatable, Sleepable, Payable {
  work(): void {
    console.log('Working...');
  }

  eat(): void {
    console.log('Eating lunch...');
  }

  sleep(): void {
    console.log('Sleeping...');
  }

  getPaid(): void {
    console.log('Getting paid...');
  }
}

class RobotWorker implements Workable {
  work(): void {
    console.log('Robot working 24/7...');
  }
  // Only implements what it needs!
}

class Manager implements Workable, Payable {
  work(): void {
    console.log('Managing team...');
  }

  getPaid(): void {
    console.log('Getting salary...');
  }
  // Doesn't need eat() or sleep() interfaces
}

// Another example: Printer interfaces

// ❌ BAD: Fat interface forces all implementations
interface BadMultiFunctionDevice {
  print(document: Document): void;
  scan(document: Document): void;
  fax(document: Document): void;
  copy(document: Document): void;
}

class BadSimplePrinter implements BadMultiFunctionDevice {
  print(document: Document): void {
    console.log('Printing...');
  }

  scan(document: Document): void {
    throw new Error('This printer cannot scan!');
  }

  fax(document: Document): void {
    throw new Error('This printer cannot fax!');
  }

  copy(document: Document): void {
    throw new Error('This printer cannot copy!');
  }
}

// ✅ GOOD: Segregated printer interfaces
interface Printer {
  print(document: Document): void;
}

interface Scanner {
  scan(document: Document): Document;
}

interface Fax {
  fax(document: Document): void;
}

interface Copier {
  copy(document: Document): Document;
}

class SimplePrinter implements Printer {
  print(document: Document): void {
    console.log('Printing document...');
  }
}

class MultiFunctionPrinter implements Printer, Scanner, Fax, Copier {
  print(document: Document): void {
    console.log('Printing...');
  }

  scan(document: Document): Document {
    console.log('Scanning...');
    return document;
  }

  fax(document: Document): void {
    console.log('Faxing...');
  }

  copy(document: Document): Document {
    console.log('Copying...');
    const scanned = this.scan(document);
    this.print(scanned);
    return scanned;
  }
}

class ScannerPrinter implements Printer, Scanner {
  print(document: Document): void {
    console.log('Printing...');
  }

  scan(document: Document): Document {
    console.log('Scanning...');
    return document;
  }
}

// Example: Database operations

// ❌ BAD: Fat repository interface
interface BadRepository<T> {
  findById(id: string): T | null;
  findAll(): T[];
  save(entity: T): void;
  update(entity: T): void;
  delete(id: string): void;
  search(query: string): T[];
  export(): string;
  import(data: string): void;
}

class BadReadOnlyRepository<T> implements BadRepository<T> {
  findById(id: string): T | null {
    // Implementation
    return null;
  }

  findAll(): T[] {
    return [];
  }

  save(entity: T): void {
    throw new Error('Read-only repository!'); // Forced to implement!
  }

  update(entity: T): void {
    throw new Error('Read-only repository!');
  }

  delete(id: string): void {
    throw new Error('Read-only repository!');
  }

  search(query: string): T[] {
    return [];
  }

  export(): string {
    return '';
  }

  import(data: string): void {
    throw new Error('Read-only repository!');
  }
}

// ✅ GOOD: Segregated repository interfaces
interface Readable<T> {
  findById(id: string): T | null;
  findAll(): T[];
}

interface Searchable<T> {
  search(query: string): T[];
}

interface Writable<T> {
  save(entity: T): void;
  update(entity: T): void;
  delete(id: string): void;
}

interface Exportable {
  export(): string;
}

interface Importable {
  import(data: string): void;
}

class ReadOnlyRepository<T> implements Readable<T>, Searchable<T> {
  findById(id: string): T | null {
    return null;
  }

  findAll(): T[] {
    return [];
  }

  search(query: string): T[] {
    return [];
  }
}

class FullRepository<T>
  implements Readable<T>, Searchable<T>, Writable<T>, Exportable, Importable
{
  findById(id: string): T | null {
    return null;
  }

  findAll(): T[] {
    return [];
  }

  search(query: string): T[] {
    return [];
  }

  save(entity: T): void {
    // Save implementation
  }

  update(entity: T): void {
    // Update implementation
  }

  delete(id: string): void {
    // Delete implementation
  }

  export(): string {
    return JSON.stringify(this.findAll());
  }

  import(data: string): void {
    const entities = JSON.parse(data);
    entities.forEach((entity: T) => this.save(entity));
  }
}

// Usage with specific needs
function displayData<T>(repository: Readable<T>): void {
  const items = repository.findAll();
  // Display items
}

function searchData<T>(repository: Searchable<T>, query: string): void {
  const results = repository.search(query);
  // Display results
}

function modifyData<T>(repository: Writable<T>, entity: T): void {
  repository.save(entity);
}

// Each function only depends on what it needs
const readOnlyRepo = new ReadOnlyRepository<User>();
const fullRepo = new FullRepository<User>();

displayData(readOnlyRepo); // ✅ Works
displayData(fullRepo); // ✅ Works

// modifyData(readOnlyRepo); // ❌ Compile error - type safe!
modifyData(fullRepo); // ✅ Works

