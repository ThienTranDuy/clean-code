// ❌ BAD: Names that don't reveal intention
let d: number; // elapsed time in days
let x: string[];

function getData(): any[] {
  return [];
}

// ✅ GOOD: Intention-revealing names
let elapsedTimeInDays: number;
let userNames: string[];

function getActiveUsers(): User[] {
  return [];
}

// ❌ BAD: Disinformation
let accountList: Account; // Not actually a list!
let hp: number; // hypotenuse? horsepower?

// ✅ GOOD: Clear and accurate
let accountGroup: Account;
let hypotenuse: number;

// ❌ BAD: Non-pronounceable names
let genymdhms: Date; // generation date, year, month, day, hour, minute, second
let modymdhms: Date;

// ✅ GOOD: Pronounceable names
let generationTimestamp: Date;
let modificationTimestamp: Date;

// ❌ BAD: Hard to search (single letter)
for (let i = 0; i < 34; i++) {
  s += (t[i] * 4) / 5;
}

// ✅ GOOD: Searchable names
const WORK_DAYS_PER_WEEK = 5;
const NUMBER_OF_TASKS = 34;

let sum = 0;
for (let taskIndex = 0; taskIndex < NUMBER_OF_TASKS; taskIndex++) {
  const realValue = (taskList[taskIndex] * 4) / WORK_DAYS_PER_WEEK;
  sum += realValue;
}

// ❌ BAD: Encodings (Hungarian notation)
let strFirstName: string;
let iAge: number;

// ✅ GOOD: No encodings
let firstName: string;
let age: number;

// Class names: Nouns
class Customer {}
class Account {}
class WikiPage {}

// Method names: Verbs
class User {
  getUserName(): string {
    return this.name;
  }

  setPassword(password: string): void {
    this.password = password;
  }

  isActive(): boolean {
    return this.active;
  }
}

