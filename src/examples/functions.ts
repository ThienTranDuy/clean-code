// ❌ BAD: Function doing too many things
function processUserDataAndSendEmail(userData: any): void {
  // Validate data
  if (!userData.email || !userData.name) {
    throw new Error('Invalid data');
  }

  // Transform data
  const user = {
    email: userData.email.toLowerCase(),
    name: userData.name.trim(),
    createdAt: new Date(),
  };

  // Save to database
  database.save(user);

  // Send email
  emailService.send(user.email, 'Welcome!');

  // Log
  logger.info(`User ${user.name} created`);
}

// ✅ GOOD: Each function does one thing
function validateUserData(userData: UserInput): void {
  if (!userData.email || !userData.name) {
    throw new Error('Invalid data');
  }
}

function transformUserData(userData: UserInput): User {
  return {
    email: userData.email.toLowerCase(),
    name: userData.name.trim(),
    createdAt: new Date(),
  };
}

function saveUser(user: User): void {
  database.save(user);
}

function sendWelcomeEmail(email: string): void {
  emailService.send(email, 'Welcome!');
}

function logUserCreation(userName: string): void {
  logger.info(`User ${userName} created`);
}

function processUser(userData: UserInput): void {
  validateUserData(userData);
  const user = transformUserData(userData);
  saveUser(user);
  sendWelcomeEmail(user.email);
  logUserCreation(user.name);
}

// ❌ BAD: Too many arguments
function createUser(
  name: string,
  email: string,
  age: number,
  address: string,
  phone: string,
  role: string
): User {
  // ...
}

// ✅ GOOD: Use object parameter
interface CreateUserParams {
  name: string;
  email: string;
  age: number;
  address: string;
  phone: string;
  role: string;
}

function createUser(params: CreateUserParams): User {
  // ...
}

// ❌ BAD: Side effects
function checkPassword(username: string, password: string): boolean {
  const user = UserGateway.findByName(username);
  if (user !== null) {
    if (user.password === password) {
      Session.initialize(); // Side effect!
      return true;
    }
  }
  return false;
}

// ✅ GOOD: No side effects, clear naming
function checkPasswordAndInitializeSession(
  username: string,
  password: string
): boolean {
  const user = UserGateway.findByName(username);
  if (user !== null && user.password === password) {
    Session.initialize();
    return true;
  }
  return false;
}

// Better: Separate concerns
function isPasswordValid(username: string, password: string): boolean {
  const user = UserGateway.findByName(username);
  return user !== null && user.password === password;
}

function authenticateUser(username: string, password: string): boolean {
  if (isPasswordValid(username, password)) {
    Session.initialize();
    return true;
  }
  return false;
}

// ❌ BAD: Command-Query not separated
function setAndCheckValue(attribute: string, value: string): boolean {
  if (attributeExists(attribute)) {
    setAttribute(attribute, value);
    return true;
  }
  return false;
}

// ✅ GOOD: Command and Query separated
function setAttribute(attribute: string, value: string): void {
  // Set the attribute
}

function attributeExists(attribute: string): boolean {
  // Check if exists
  return true;
}

// Usage
if (attributeExists('username')) {
  setAttribute('username', 'john');
}

// ✅ GOOD: Small function with descriptive name
function isTestPage(page: Page): boolean {
  return page.hasAttribute('Test');
}

function includeSetupPage(suite: PageSuite): void {
  const setupPage = PageCrawler.getInheritedPage('SetUp', suite);
  if (setupPage !== null) {
    suite.include(setupPage);
  }
}

