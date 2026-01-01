// ❌ BAD: Using return codes
function deleteFile(fileName: string): number {
  if (fileExists(fileName)) {
    if (hasPermission(fileName)) {
      if (!isLocked(fileName)) {
        // delete file
        return 0; // SUCCESS
      } else {
        return -3; // FILE_LOCKED
      }
    } else {
      return -2; // NO_PERMISSION
    }
  } else {
    return -1; // FILE_NOT_FOUND
  }
}

// Usage (BAD):
const result = deleteFile('test.txt');
if (result === -1) {
  console.log('File not found');
} else if (result === -2) {
  console.log('No permission');
} // ...

// ✅ GOOD: Using exceptions
function deleteFile(fileName: string): void {
  if (!fileExists(fileName)) {
    throw new FileNotFoundException(fileName);
  }
  if (!hasPermission(fileName)) {
    throw new PermissionDeniedException(fileName);
  }
  if (isLocked(fileName)) {
    throw new FileLockedExceptio(fileName);
  }
  
  // delete file
}

// Usage (GOOD):
try {
  deleteFile('test.txt');
  console.log('File deleted successfully');
} catch (error) {
  if (error instanceof FileNotFoundException) {
    console.log('File not found');
  } else if (error instanceof PermissionDeniedException) {
    console.log('No permission');
  } else {
    console.log('Unexpected error:', error);
  }
}

// ✅ GOOD: Try-Catch-Finally
function processFile(fileName: string): void {
  let file: FileHandle | null = null;
  
  try {
    file = openFile(fileName);
    const data = readFile(file);
    processData(data);
  } catch (error) {
    if (error instanceof FileNotFoundException) {
      logger.error(`File not found: ${fileName}`);
      throw error;
    } else {
      logger.error(`Error processing file: ${fileName}`, error);
      throw new ProcessingException(`Failed to process ${fileName}`, error);
    }
  } finally {
    if (file !== null) {
      closeFile(file); // Always cleanup
    }
  }
}

// ✅ GOOD: Provide context with exceptions
class OrderProcessingException extends Error {
  constructor(
    message: string,
    public orderId: string,
    public customerId: string,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'OrderProcessingException';
  }
}

function processOrder(order: Order): void {
  try {
    validateOrder(order);
    chargePayment(order);
    shipOrder(order);
  } catch (error) {
    throw new OrderProcessingException(
      'Failed to process order',
      order.id,
      order.customerId,
      error
    );
  }
}

// ❌ BAD: Returning null
function getUserById(id: string): User | null {
  const data = database.find(id);
  if (data) {
    return new User(data);
  }
  return null; // Forces caller to check for null
}

// Usage (BAD):
const user = getUserById('123');
if (user !== null) { // Must check everywhere!
  console.log(user.getName());
}

// ✅ GOOD: Don't return null - use Optional/exceptions
function getUserById(id: string): User {
  const data = database.find(id);
  if (!data) {
    throw new UserNotFoundException(id);
  }
  return new User(data);
}

// Or return empty object
function getUsers(): User[] {
  const data = database.findAll();
  if (!data || data.length === 0) {
    return []; // Return empty array, not null
  }
  return data.map(d => new User(d));
}

// Usage (GOOD):
try {
  const user = getUserById('123');
  console.log(user.getName()); // No null check needed
} catch (error) {
  if (error instanceof UserNotFoundException) {
    console.log('User not found');
  }
}

const users = getUsers();
users.forEach(user => { // Safe to iterate
  console.log(user.getName());
});

// ❌ BAD: Passing null
function calculatePay(employee: Employee | null): number {
  if (employee === null) {
    throw new Error('Employee cannot be null');
  }
  // ...
}

// ✅ GOOD: Don't pass null
function calculatePay(employee: Employee): number {
  // No null check needed
  return employee.getSalary() * 1.1;
}

// ✅ GOOD: Wrapper for external libraries
class PaymentGatewayWrapper {
  private gateway: ExternalPaymentGateway;

  async processPayment(amount: number, cardToken: string): Promise<PaymentResult> {
    try {
      const result = await this.gateway.charge(amount, cardToken);
      
      if (!result || !result.status) {
        throw new PaymentProcessingException('Invalid response from gateway');
      }
      
      return {
        success: result.status === 'success',
        transactionId: result.id,
        message: result.message,
      };
    } catch (error) {
      if (error instanceof NetworkException) {
        throw new PaymentGatewayUnavailableException(
          'Payment gateway is unavailable',
          error
        );
      }
      throw new PaymentProcessingException(
        'Failed to process payment',
        error
      );
    }
  }
}

// Custom exception classes
class FileNotFoundException extends Error {
  constructor(fileName: string) {
    super(`File not found: ${fileName}`);
    this.name = 'FileNotFoundException';
  }
}

class PermissionDeniedException extends Error {
  constructor(fileName: string) {
    super(`Permission denied: ${fileName}`);
    this.name = 'PermissionDeniedException';
  }
}

class UserNotFoundException extends Error {
  constructor(userId: string) {
    super(`User not found: ${userId}`);
    this.name = 'UserNotFoundException';
  }
}

