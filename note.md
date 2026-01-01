# Clean Code - Robert C. Martin

## 1. Meaningful Names

### Nguyên tắc:
- **Use Intention-Revealing Names**: Tên phải nói lên mục đích
- **Avoid Disinformation**: Tránh gây hiểu lầm
- **Make Meaningful Distinctions**: Phân biệt rõ ràng
- **Use Pronounceable Names**: Dễ đọc, dễ phát âm
- **Use Searchable Names**: Dễ tìm kiếm
- **Avoid Encodings**: Không dùng Hungarian notation
- **Class Names**: Danh từ (User, Account, Parser)
- **Method Names**: Động từ (getUserName, save, delete)

**Ví dụ:** Xem `src/examples/naming.ts`

---

## 2. Functions

### Nguyên tắc:
- **Small**: Hàm phải ngắn (< 20 dòng)
- **Do One Thing**: Chỉ làm 1 việc duy nhất
- **One Level of Abstraction**: Cùng mức độ trừu tượng
- **Reading Code from Top to Bottom**: Đọc như câu chuyện
- **Few Arguments**: Tối đa 2-3 tham số
- **No Side Effects**: Không làm gì ngoài mô tả
- **Command Query Separation**: Tách command và query
- **Don't Repeat Yourself (DRY)**

**Ví dụ:** Xem `src/examples/functions.ts`

---

## 3. Comments

### Nguyên tắc:
- **Comments Don't Make Up for Bad Code**: Code tốt > comment
- **Explain Yourself in Code**: Dùng tên hàm/biến thay comment
- **Good Comments**:
  - Legal comments (copyright)
  - Informative comments (regex pattern)
  - Explanation of Intent
  - Warning of Consequences
  - TODO comments
- **Bad Comments**:
  - Mumbling
  - Redundant comments
  - Misleading comments
  - Commented-out code

**Ví dụ:** Xem `src/examples/comments.ts`

---

## 4. Formatting

### Nguyên tắc:
- **Vertical Formatting**: File ngắn (< 500 dòng)
- **Vertical Openness**: Dùng blank line phân cách concepts
- **Vertical Density**: Code liên quan gần nhau
- **Vertical Distance**: Khai báo biến gần nơi dùng
- **Horizontal Formatting**: Dòng ngắn (< 120 ký tự)
- **Horizontal Alignment**: Căn chỉnh nhất quán
- **Indentation**: Thụt lề đúng chuẩn

---

## 5. Objects and Data Structures

### Nguyên tắc:
- **Data Abstraction**: Ẩn implementation details
- **Data/Object Anti-Symmetry**:
  - Objects: Ẩn data, expose behavior
  - Data Structures: Expose data, no behavior
- **Law of Demeter**: Chỉ gọi methods của:
  - Chính nó
  - Objects được tạo bởi nó
  - Objects truyền vào parameter
  - Objects trong instance variable
- **Don't use Hybrid Structures**

**Ví dụ:** Xem `src/examples/objects-data.ts`

---

## 6. Error Handling

### Nguyên tắc:
- **Use Exceptions Rather Than Return Codes**
- **Write Try-Catch-Finally First**
- **Provide Context with Exceptions**
- **Define Exception Classes by Caller's Needs**
- **Don't Return Null**: Trả về empty object/array
- **Don't Pass Null**: Không truyền null vào hàm

**Ví dụ:** Xem `src/examples/error-handling.ts`

---

## 7. Boundaries

### Nguyên tắc:
- **Using Third-Party Code**: Wrap external libraries
- **Learning Tests**: Viết test để hiểu thư viện
- **Clean Boundaries**: Giới hạn dependencies
- **Adapter Pattern**: Tạo interface riêng

**Ví dụ:** Xem `src/examples/boundaries.ts`

---

## 8. Unit Tests

### Nguyên tắc:
- **The Three Laws of TDD**:
  1. Không viết production code cho đến khi có failing test
  2. Chỉ viết test đủ để fail
  3. Chỉ viết production code đủ để pass test
- **Clean Tests**: F.I.R.S.T
  - **F**ast: Nhanh
  - **I**ndependent: Độc lập
  - **R**epeatable: Lặp lại được
  - **S**elf-Validating: Tự validate (boolean)
  - **T**imely: Viết đúng lúc (trước production)
- **One Assert Per Test**: Tối thiểu asserts
- **Single Concept Per Test**: 1 test 1 concept

**Ví dụ:** Xem `src/examples/unit-tests.ts`

---

## 9. Classes

### Nguyên tắc:
- **Class Organization**:
  1. Public static constants
  2. Private static variables
  3. Private instance variables
  4. Public functions
  5. Private utilities
- **Small**: Class phải nhỏ (SRP)
- **Single Responsibility Principle (SRP)**
- **Cohesion**: Biến instance được dùng bởi nhiều methods
- **Open-Closed Principle (OCP)**: Open for extension, closed for modification

**Ví dụ:** Xem `src/examples/classes.ts`

---

## 10. SOLID Principles

### S - Single Responsibility Principle
- Mỗi class chỉ có 1 lý do để thay đổi

### O - Open/Closed Principle
- Open for extension, closed for modification

### L - Liskov Substitution Principle
- Subtype phải thay thế được base type

### I - Interface Segregation Principle
- Nhiều interface nhỏ > 1 interface lớn

### D - Dependency Inversion Principle
- Depend on abstractions, not concretions

**Ví dụ:** Xem `src/examples/solid/`

---

## 11. Systems

### Nguyên tắc:
- **Separate Construction from Use**: Tách khởi tạo ra khỏi logic
- **Dependency Injection**: Inject dependencies
- **Scaling Up**: Design for growth
- **Test Drive System Architecture**

---

## 12. Emergence

### Nguyên tắc thiết kế đơn giản (Simple Design Rules):
1. **Runs all tests**: Chạy đủ tests
2. **Contains no duplication**: Không trùng lặp
3. **Expresses intent**: Thể hiện rõ ý định
4. **Minimizes classes and methods**: Tối thiểu hóa

---

## 13. Concurrency

### Nguyên tắc:
- **Keep Concurrency Code Separate**
- **Limit Scope of Data**: Hạn chế shared data
- **Use Copies of Data**: Dùng immutable
- **Threads Should Be Independent**
- **Know Your Execution Models**

---

## 14. Smells and Heuristics

### Code Smells phổ biến:
- **Rigid**: Khó thay đổi
- **Fragile**: Dễ vỡ
- **Immobile**: Khó tái sử dụng
- **Needless Complexity**: Phức tạp không cần thiết
- **Needless Repetition**: Lặp lại không cần thiết
- **Opacity**: Khó hiểu

### Cách xử lý:
- Refactor thường xuyên
- Follow Boy Scout Rule: "Leave code cleaner than you found it"

