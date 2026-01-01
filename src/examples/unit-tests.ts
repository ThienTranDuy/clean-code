// THREE LAWS OF TDD
// 1. Don't write production code until you have a failing test
// 2. Don't write more of a test than is sufficient to fail
// 3. Don't write more production code than is sufficient to pass the test

// Example TDD Cycle:

// Step 1: Write failing test
describe('Calculator', () => {
  test('should add two numbers', () => {
    const calculator = new Calculator();
    expect(calculator.add(2, 3)).toBe(5);
  });
});

// Step 2: Write minimal code to pass
class Calculator {
  add(a: number, b: number): number {
    return 5; // Simplest thing that works
  }
}

// Step 3: Write more tests
test('should add different numbers', () => {
  const calculator = new Calculator();
  expect(calculator.add(10, 20)).toBe(30);
});

// Step 4: Update code to pass all tests
class Calculator {
  add(a: number, b: number): number {
    return a + b; // Now properly implemented
  }
}

// F.I.R.S.T PRINCIPLES

// ✅ FAST: Tests should run quickly
test('should validate email format', () => {
  expect(isValidEmail('test@example.com')).toBe(true);
  expect(isValidEmail('invalid')).toBe(false);
}); // Runs in milliseconds

// ❌ BAD: Slow test
test('should process large dataset', async () => {
  const data = generateMillionRecords(); // Slow!
  const result = await processData(data);
  expect(result.length).toBe(1000000);
}); // Takes seconds

// ✅ INDEPENDENT: Tests should not depend on each other
describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService(); // Fresh instance each test
  });

  test('should create user', () => {
    const user = userService.createUser('John');
    expect(user.name).toBe('John');
  });

  test('should delete user', () => {
    const user = userService.createUser('Jane');
    const result = userService.deleteUser(user.id);
    expect(result).toBe(true);
  });
});

// ❌ BAD: Dependent tests
describe('UserService (BAD)', () => {
  let userId: string;

  test('should create user', () => {
    const user = userService.createUser('John');
    userId = user.id; // Depends on this
    expect(user.name).toBe('John');
  });

  test('should get user', () => {
    const user = userService.getUser(userId); // Depends on previous test!
    expect(user.name).toBe('John');
  });
});

// ✅ REPEATABLE: Tests should produce same results
test('should calculate discount', () => {
  const price = 100;
  const discount = calculateDiscount(price, 0.1);
  expect(discount).toBe(10);
}); // Always returns same result

// ❌ BAD: Non-repeatable (depends on time)
test('should check if date is in past', () => {
  const date = new Date('2024-01-01');
  expect(isPastDate(date)).toBe(true); // Fails after 2024!
});

// ✅ GOOD: Inject time dependency
test('should check if date is in past', () => {
  const currentDate = new Date('2025-01-01');
  const date = new Date('2024-01-01');
  expect(isPastDate(date, currentDate)).toBe(true); // Always passes
});

// ✅ SELF-VALIDATING: Tests should have boolean output
test('should return active users', () => {
  const users = getActiveUsers();
  expect(users.length).toBe(2);
  expect(users[0].active).toBe(true);
}); // Clear pass/fail

// ❌ BAD: Manual validation required
test('should log user info', () => {
  logUserInfo(user);
  // Now go check the logs manually... ❌
});

// ✅ TIMELY: Write tests before production code (TDD)

// ONE ASSERT PER TEST (guideline)

// ❌ BAD: Multiple concepts in one test
test('user operations', () => {
  const user = createUser('John');
  expect(user.name).toBe('John'); // Create concept

  user.updateEmail('john@test.com');
  expect(user.email).toBe('john@test.com'); // Update concept

  deleteUser(user.id);
  expect(getUser(user.id)).toBeNull(); // Delete concept
});

// ✅ GOOD: Single concept per test
describe('User operations', () => {
  test('should create user with name', () => {
    const user = createUser('John');
    expect(user.name).toBe('John');
  });

  test('should update user email', () => {
    const user = createUser('John');
    user.updateEmail('john@test.com');
    expect(user.email).toBe('john@test.com');
  });

  test('should delete user', () => {
    const user = createUser('John');
    deleteUser(user.id);
    expect(getUser(user.id)).toBeNull();
  });
});

// ✅ GOOD: Multiple asserts for single concept is OK
test('should create user with all properties', () => {
  const user = createUser({
    name: 'John',
    email: 'john@test.com',
    age: 30,
  });

  expect(user.name).toBe('John');
  expect(user.email).toBe('john@test.com');
  expect(user.age).toBe(30);
  expect(user.createdAt).toBeInstanceOf(Date);
}); // All asserts verify the same concept: user creation

// CLEAN TEST CODE

// ❌ BAD: Cluttered test
test('should process order', () => {
  const db = new Database();
  db.connect('localhost', 5432, 'testdb', 'user', 'pass');
  const userRepo = new UserRepository(db);
  const productRepo = new ProductRepository(db);
  const orderRepo = new OrderRepository(db);
  const user = userRepo.create('John', 'john@test.com');
  const product1 = productRepo.create('Item 1', 10);
  const product2 = productRepo.create('Item 2', 20);
  const orderService = new OrderService(orderRepo, productRepo);
  const order = orderService.createOrder(user.id, [product1.id, product2.id]);

  expect(order.total).toBe(30);
});

// ✅ GOOD: Clean test with helper functions
describe('OrderService', () => {
  let orderService: OrderService;
  let testUser: User;
  let testProducts: Product[];

  beforeEach(() => {
    orderService = createOrderService();
    testUser = createTestUser();
    testProducts = createTestProducts([10, 20]);
  });

  test('should calculate order total', () => {
    const order = orderService.createOrder(
      testUser.id,
      testProducts.map(p => p.id)
    );

    expect(order.total).toBe(30);
  });
});

// BUILD-OPERATE-CHECK pattern
test('should add item to cart', () => {
  // Build: Set up test data
  const cart = new ShoppingCart();
  const item = { id: '1', name: 'Book', price: 20 };

  // Operate: Execute the operation
  cart.addItem(item);

  // Check: Verify the result
  expect(cart.itemCount).toBe(1);
  expect(cart.total).toBe(20);
});

// GIVEN-WHEN-THEN pattern
test('should apply discount for premium members', () => {
  // Given: A premium member with items in cart
  const member = createPremiumMember();
  const cart = createCartWithItems([20, 30]);

  // When: Calculate total
  const total = calculateTotal(member, cart);

  // Then: Should apply 10% discount
  expect(total).toBe(45); // 50 * 0.9
});

// Test Double: Mock, Stub, Spy
test('should send email after order', async () => {
  // Arrange
  const emailService = {
    send: jest.fn().mockResolvedValue(true),
  };
  const orderService = new OrderService(emailService);

  // Act
  await orderService.placeOrder(order);

  // Assert
  expect(emailService.send).toHaveBeenCalledWith(
    order.customerEmail,
    'Order Confirmation',
    expect.any(String)
  );
});

