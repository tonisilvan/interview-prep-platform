import { Section } from '../types';

export const javacoreSection: Section = {
    id: "java-core",
    title: "Java Core",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Solid Java fundamentals with a senior-level perspective, beyond just syntax.",
    topics: [
      "Java 8–17+", "OOP", "Interfaces vs abstract classes", "Immutability",
      "Collections", "Streams", "Optionals", "Exceptions", "Generics",
      "Records", "Sealed classes", "Concurrency", "CompletableFuture",
      "JVM basics", "Memory management", "Garbage collection",
      "Equals and hashCode", "SOLID principles", "Clean code", "Testing in Java"
    ],
    content: `# Java Core - Essential Concepts

## Object-Oriented Programming (OOP)

### Core OOP Principles

**Encapsulation**: Bundle data and methods together
- Private fields with public getters/setters
- Hide implementation details
- Control access to data

**Inheritance**: Reuse code through class hierarchy
- Single inheritance in Java
- \`extends\` keyword
- Method overriding with \`@Override\`

**Polymorphism**: One interface, multiple implementations
- Method overriding (runtime)
- Method overloading (compile-time)
- Interface implementation

**Abstraction**: Hide complexity, show essential features
- Abstract classes
- Interfaces
- Abstract methods

### Interfaces vs Abstract Classes

**Interfaces**:
- Multiple implementation
- No state (until Java 8 default methods)
- Contract definition
- \`implements\` keyword

**Abstract Classes**:
- Single inheritance
- Can have state
- Partial implementation
- \`extends\` keyword

**When to use**:
- Interface: Define contract, multiple implementations needed
- Abstract class: Share code, single inheritance hierarchy

### Immutability

**Immutable objects**: State cannot change after creation

**Benefits**:
- Thread-safe by default
- Simpler to reason about
- Can be shared freely
- Good for caching

**Creating immutable objects**:
\`\`\`java
public final class Person {
    private final String name;
    private final int age;
    
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }
    
    // Only getters, no setters
    public String getName() { return name; }
    public int getAge() { return age; }
}
\`\`\`

**Best practices**:
- Declare fields as final
- Don't provide setters
- Make defensive copies of mutable fields
- Use records (Java 16+)

## Java 8+ Features

### Lambda Expressions

**Syntax**: \`parameters -> body\`

**Examples**:
\`\`\`java
// Traditional anonymous class
Runnable r1 = new Runnable() {
    public void run() {
        System.out.println("Hello");
    }
};

// Lambda expression
Runnable r2 = () -> System.out.println("Hello");

// With parameters
Comparator<String> cmp = (a, b) -> a.compareTo(b);
\`\`\`

### Streams API

**Stream**: Sequence of elements that can be processed

**Common operations**:
\`\`\`java
List<String> words = Arrays.asList("apple", "banana", "cherry");

// Filter
List<String> filtered = words.stream()
    .filter(s -> s.startsWith("a"))
    .collect(Collectors.toList());

// Map
List<Integer> lengths = words.stream()
    .map(String::length)
    .collect(Collectors.toList());

// Reduce
Optional<String> longest = words.stream()
    .reduce((a, b) -> a.length() > b.length() ? a : b);
\`\`\`

### Optional

**Optional**: Container that may or may not contain a value

**Usage**:
\`\`\`java
// Creating Optional
Optional<String> opt1 = Optional.of("Hello");
Optional<String> opt2 = Optional.ofNullable(null);
Optional<String> opt3 = Optional.empty();

// Using Optional
Optional<String> name = getName();
String result = name.orElse("Unknown");
String upper = name.map(String::toUpperCase).orElse("DEFAULT");

// Avoiding null checks
if (name.isPresent()) {
    System.out.println(name.get());
}
\`\`\`

**Best practices**:
- Never return null, use Optional instead
- Don't use Optional for fields
- Use orElse() for default values
- Use map() for transformations

## Collections Framework

### Core Interfaces

**Collection**: Root interface
- **List**: Ordered collection, allows duplicates
- **Set**: Unique elements, no duplicates
- **Queue**: FIFO ordering

**Map**: Key-value pairs (extends Collection indirectly)

### Common Implementations

**ArrayList**: Dynamic array
- Fast random access
- Slow insertion/deletion in middle
- Good for read-heavy operations

**LinkedList**: Doubly-linked list
- Fast insertion/deletion
- Slow random access
- Good for queue operations

**HashMap**: Hash table implementation
- O(1) average operations
- Unordered
- Allows one null key and multiple null values

**HashSet**: Set implementation using HashMap
- Unique elements
- O(1) operations
- Unordered

### Choosing the Right Collection

**Use ArrayList when**:
- Need fast random access
- Elements don't change frequently
- Order matters

**Use LinkedList when**:
- Frequent insertions/deletions
- Implementing queues/stacks
- Memory efficiency is important

**Use HashMap when**:
- Key-value lookup
- Fast access needed
- Order doesn't matter

**Use HashSet when**:
- Need unique elements
- Fast containment checks
- Order doesn't matter

## Generics

### Generic Classes and Methods

**Generic class**:
\`\`\`java
public class Box<T> {
    private T content;
    
    public void set(T content) {
        this.content = content;
    }
    
    public T get() {
        return content;
    }
}

Box<String> stringBox = new Box<>();
Box<Integer> intBox = new Box<>();
\`\`\`

**Generic method**:
\`\`\`java
public <T> T swap(T[] array, int i, int j) {
    T temp = array[i];
    array[i] = array[j];
    array[j] = temp;
    return temp;
}
\`\`\`

### Type Safety and Wildcards

**Wildcards**:
\`\`\`java
// Upper bounded wildcard
public void process(List<? extends Number> list) {
    // Can read Number, cannot write
}

// Lower bounded wildcard
public void addNumbers(List<? super Integer> list) {
    // Can write Integer, cannot read specific type
}

// Unbounded wildcard
public void printList(List<?> list) {
    // Can only read Object
}
\`\`\`

**Benefits**:
- Type safety at compile time
- No casting needed
- Better IDE support
- Documentation of types

## Exception Handling

### Exception Hierarchy

**Throwable** (root)
- **Error**: Serious problems (don't catch)
- **Exception**: Recoverable problems
  - **RuntimeException**: Unchecked exceptions
  - **Checked exceptions**: Must handle or declare

### Best Practices

**When to use checked vs unchecked**:
- **Checked**: Recoverable conditions (file not found, network issues)
- **Unchecked**: Programming errors (null pointer, index out of bounds)

**Exception handling patterns**:
\`\`\`java
// Good: Specific exception handling
try {
    processFile(filename);
} catch (FileNotFoundException e) {
    log.error("File not found: " + filename);
    throw new BusinessException("File missing", e);
} catch (IOException e) {
    log.error("Error reading file: " + filename);
    throw new BusinessException("File read error", e);
}

// Bad: Catching Exception
try {
    processFile(filename);
} catch (Exception e) {
    // Hides specific problems
}
\`\`\`

**Custom exceptions**:
\`\`\`java
public class BusinessException extends RuntimeException {
    public BusinessException(String message) {
        super(message);
    }
    
    public BusinessException(String message, Throwable cause) {
        super(message, cause);
    }
}
\`\`\`

## Concurrency

### Thread Basics

**Creating threads**:
\`\`\`java
// Method 1: Extend Thread
class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running");
    }
}

// Method 2: Implement Runnable (preferred)
class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Thread running");
    }
}

// Usage
Thread t1 = new MyThread();
Thread t2 = new Thread(new MyRunnable());
t1.start();
t2.start();
\`\`\`

### Synchronization

**Synchronized methods**:
\`\`\`java
public class Counter {
    private int count = 0;
    
    public synchronized void increment() {
        count++;
    }
    
    public synchronized int getCount() {
        return count;
    }
}
\`\`\`

**Synchronized blocks**:
\`\`\`java
public void transfer(Account from, Account to, int amount) {
    synchronized (from) {
        synchronized (to) {
            from.withdraw(amount);
            to.deposit(amount);
        }
    }
}
\`\`\`

### Executor Framework

**ThreadPoolExecutor**:
\`\`\`java
ExecutorService executor = Executors.newFixedThreadPool(10);

Future<String> future = executor.submit(() -> {
    Thread.sleep(1000);
    return "Done";
});

// Get result (blocks until complete)
String result = future.get();

executor.shutdown();
\`\`\`

**CompletableFuture** (Java 8+):
\`\`\`java
CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
    // Long-running operation
    return "Result";
});

future.thenAccept(result -> {
    System.out.println("Got: " + result);
});

future.exceptionally(ex -> {
    System.err.println("Error: " + ex);
    return "Default";
});
\`\`\`

## JVM and Memory Management

### JVM Architecture

**Class Loader Subsystem**:
- Bootstrap class loader
- Extension class loader
- Application class loader

**Memory Areas**:
- **Method Area**: Class metadata, static variables
- **Heap**: Objects and arrays
- **Stack**: Method calls, local variables
- **PC Register**: Current instruction address
- **Native Method Stack**: Native method calls

### Garbage Collection

**GC Process**:
1. Mark live objects
2. Sweep dead objects
3. Compact memory (optional)

**GC Algorithms**:
- **Serial GC**: Single-threaded, for small heaps
- **Parallel GC**: Multi-threaded, for throughput
- **CMS**: Low pause time (deprecated)
- **G1GC**: Low pause time, large heaps
- **ZGC**: Ultra-low pause time (Java 11+)

**Memory tuning**:
\`\`\`bash
# JVM parameters
-Xms512m          # Initial heap size
-Xmx2g            # Maximum heap size
-XX:+UseG1GC     # Use G1 garbage collector
-XX:MaxGCPauseMillis=200  # Target pause time
\`\`\`

### Performance Monitoring

**JVM tools**:
- **jps**: List Java processes
- **jstat**: JVM statistics
- **jmap**: Memory map
- **jstack**: Thread stack traces
- **jcmd**: Diagnostic commands

**Memory leaks**:
- Use profilers (VisualVM, YourKit)
- Monitor heap usage
- Analyze heap dumps
- Check for unclosed resources

## Advanced Java Features

### Records (Java 16+)

**Records**: Immutable data carriers

\`\`\`java
public record Person(String name, int age) {
    // Automatically generated:
    // - Private final fields
    // - Constructor
    // - Getters (name(), age())
    // - equals(), hashCode(), toString()
    // - Implements Serializable
}

// Usage
Person person = new Person("John", 30);
String name = person.name();
int age = person.age();
\`\`\`

### Sealed Classes (Java 17+)

**Sealed classes**: Restrict inheritance

\`\`\`java
public sealed class Shape 
    permits Circle, Rectangle, Triangle {
}

public final class Circle extends Shape {
    private final double radius;
    
    public Circle(double radius) {
        this.radius = radius;
    }
}

public final class Rectangle extends Shape {
    private final double width, height;
    
    public Rectangle(double width, double height) {
        this.width = width;
        this.height = height;
    }
}
\`\`\`

### Pattern Matching (Java 17+)

**Pattern matching for instanceof**:
\`\`\`java
if (obj instanceof String s) {
    // s is automatically cast to String
    System.out.println(s.toUpperCase());
}
\`\`\`

**Switch expressions**:
\`\`\`java
String result = switch (day) {
    case MONDAY, TUESDAY -> "Weekend is over";
    case WEDNESDAY -> "Midweek";
    case THURSDAY, FRIDAY -> "Almost weekend";
    case SATURDAY, SUNDAY -> "Weekend!";
};
\`\`\`

## Best Practices

### Code Quality

**Clean Code principles**:
- Meaningful names
- Small functions
- Single responsibility
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)

**SOLID principles**:
- **S**: Single Responsibility Principle
- **O**: Open/Closed Principle
- **L**: Liskov Substitution Principle
- **I**: Interface Segregation Principle
- **D**: Dependency Inversion Principle

### Performance

**General tips**:
- Use appropriate data structures
- Avoid premature optimization
- Profile before optimizing
- Consider memory vs CPU trade-offs

**Common pitfalls**:
- String concatenation in loops (use StringBuilder)
- Creating unnecessary objects
- Ignoring exception handling
- Not closing resources

### Testing

**Unit testing with JUnit**:
\`\`\`java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CalculatorTest {
    @Test
    void testAddition() {
        Calculator calc = new Calculator();
        assertEquals(5, calc.add(2, 3));
    }
    
    @Test
    void testDivisionByZero() {
        Calculator calc = new Calculator();
        assertThrows(ArithmeticException.class, () -> calc.divide(1, 0));
    }
}
\`\`\`

**Mocking with Mockito**:
\`\`\`java
import org.mockito.Mockito;
import static org.mockito.Mockito.*;

@Test
void testService() {
    Repository repo = mock(Repository.class);
    when(repo.findById(1L)).thenReturn(new Entity("test"));
    
    Service service = new Service(repo);
    Entity result = service.getEntity(1L);
    
    assertEquals("test", result.getName());
    verify(repo).findById(1L);
}
\`\`\`

## Common Interview Questions

### Core Concepts

**Q: What's the difference between == and equals()?**
**A**: \`==\` compares object references, \`equals()\` compares object content. Override \`equals()\` and \`hashCode()\` together.

**Q: When should you use ArrayList vs LinkedList?**
**A**: ArrayList for random access and read-heavy operations. LinkedList for frequent insertions/deletions.

**Q: What is the difference between HashMap and Hashtable?**
**A**: HashMap is unsynchronized, allows null keys/values. Hashtable is synchronized, doesn't allow nulls.

### Advanced Topics

**Q: How does garbage collection work?**
**A**: JVM automatically manages memory. GC marks live objects, sweeps dead ones, and compacts memory. Different algorithms have different trade-offs.

**Q: What are functional interfaces in Java 8?**
**A**: Interfaces with a single abstract method. Examples: Runnable, Comparator, Predicate, Function, Consumer.

**Q: How do you handle exceptions in Java?**
**A**: Use try-catch for recoverable exceptions, throw exceptions for unrecoverable ones. Use specific exceptions, not generic Exception.

## Real-World Examples

### Builder Pattern

\`\`\`java
public class User {
    private final String name;
    private final String email;
    private final int age;
    
    private User(Builder builder) {
        this.name = builder.name;
        this.email = builder.email;
        this.age = builder.age;
    }
    
    public static class Builder {
        private String name;
        private String email;
        private int age;
        
        public Builder name(String name) {
            this.name = name;
            return this;
        }
        
        public Builder email(String email) {
            this.email = email;
            return this;
        }
        
        public Builder age(int age) {
            this.age = age;
            return this;
        }
        
        public User build() {
            return new User(this);
        }
    }
}

// Usage
User user = new User.Builder()
    .name("John")
    .email("john@example.com")
    .age(30)
    .build();
\`\`\`

### Factory Pattern

\`\`\`java
public interface Shape {
    void draw();
}

public class Circle implements Shape {
    public void draw() {
        System.out.println("Drawing circle");
    }
}

public class Rectangle implements Shape {
    public void draw() {
        System.out.println("Drawing rectangle");
    }
}

public class ShapeFactory {
    public static Shape createShape(String type) {
        switch (type.toLowerCase()) {
            case "circle":
                return new Circle();
            case "rectangle":
                return new Rectangle();
            default:
                throw new IllegalArgumentException("Unknown shape: " + type);
        }
    }
}

// Usage
Shape shape = ShapeFactory.createShape("circle");
shape.draw();
\`\`\`

### Observer Pattern

\`\`\`java
import java.util.ArrayList;
import java.util.List;

interface Observer {
    void update(String message);
}

interface Subject {
    void registerObserver(Observer observer);
    void removeObserver(Observer observer);
    void notifyObservers(String message);
}

class NewsAgency implements Subject {
    private List<Observer> observers = new ArrayList<>();
    
    public void registerObserver(Observer observer) {
        observers.add(observer);
    }
    
    public void removeObserver(Observer observer) {
        observers.remove(observer);
    }
    
    public void notifyObservers(String message) {
        for (Observer observer : observers) {
            observer.update(message);
        }
    }
    
    public void setNews(String news) {
        System.out.println("Breaking news: " + news);
        notifyObservers(news);
    }
}

class NewsSubscriber implements Observer {
    private String name;
    
    public NewsSubscriber(String name) {
        this.name = name;
    }
    
    public void update(String message) {
        System.out.println(name + " received: " + message);
    }
}

// Usage
NewsAgency agency = new NewsAgency();
NewsSubscriber subscriber1 = new NewsSubscriber("Alice");
NewsSubscriber subscriber2 = new NewsSubscriber("Bob");

agency.registerObserver(subscriber1);
agency.registerObserver(subscriber2);
agency.setNews("Java 17 released!");
\`\`\`

## Performance Tips

### Memory Management

**Avoid memory leaks**:
- Close resources (files, connections, streams)
- Use try-with-resources
- Remove references when done
- Monitor for memory leaks

**Optimize collections**:
- Choose right collection type
- Set initial capacity for known sizes
- Use weak references for caches
- Consider primitive collections

### Concurrency

**Thread safety**:
- Use immutable objects when possible
- Use concurrent collections for shared data
- Avoid synchronized blocks when possible
- Use atomic variables for simple cases

**Performance**:
- Use thread pools instead of creating threads
- Consider lock-free algorithms
- Use CompletableFuture for async operations
- Profile before optimizing

## String Handling

### String Immutability

**String**: Immutable sequence of characters.

**Key characteristics**:
- **Immutable**: Cannot be changed after creation
- **Thread-safe**: Safe for concurrent use
- **String pool**: Automatic caching of literals
- **Final class**: Cannot be extended

**String pool**:
\`\`\`java
String s1 = "hello";  // Pooled
String s2 = "hello";  // Same object
String s3 = new String("hello");  // New object
String s4 = s3.intern();  // Pooled version
\`\`\`

### StringBuilder vs StringBuffer

**StringBuilder**: Mutable string sequence (not thread-safe)
\`\`\`java
StringBuilder sb = new StringBuilder();
sb.append("Hello");
sb.append(" ");
sb.append("World");
String result = sb.toString();  // "Hello World"
\`\`\`

**StringBuffer**: Mutable string sequence (thread-safe)
\`\`\`java
StringBuffer sb = new StringBuffer();
sb.append("Hello");
sb.append(" ");
sb.append("World");
String result = sb.toString();  // "Hello World"
\`\`\`

### When to Use Each

**String**: When immutability is required
- **Keys in maps**: Hash codes must be stable
- **Constants**: Configuration values
- **Method arguments**: Safe to pass around
- **Return values**: Safe to return

**StringBuilder**: When building strings in single thread
- **String concatenation**: Multiple append operations
- **File processing**: Building content incrementally
- **JSON/XML generation**: Complex string building

**StringBuffer**: When building strings in multiple threads
- **Shared string building**: Concurrent access
- **Logging**: Multiple threads writing to log buffer
- **Web applications**: Request processing with string building

### Performance Considerations

**String concatenation**:
\`\`\`java
// Bad: Creates many temporary strings
String result = "";
for (int i = 0; i < 1000; i++) {
    result += i;  // Creates new String each time
}

// Good: Uses StringBuilder
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 1000; i++) {
    sb.append(i);
}
String result = sb.toString();
\`\`\`

**Memory usage**:
- **String**: 16 bytes overhead + 2 bytes per char
- **StringBuilder**: 16 bytes overhead + capacity
- **StringBuffer**: 16 bytes overhead + capacity + synchronization

### Common String Operations

**Comparison**:
\`\`\`java
String s1 = "Hello";
String s2 = "Hello";

// Reference comparison (bad for content)
s1 == s2;  // true only if same object

// Content comparison (recommended)
s1.equals(s2);  // true if same content
s1.equalsIgnoreCase(s2);  // Case-insensitive
\`\`\`

**Searching and manipulation**:
\`\`\`java
String text = "Hello World";

// Contains
boolean contains = text.contains("World");

// Index operations
int index = text.indexOf("World");
String substring = text.substring(0, 5);

// Replace
String replaced = text.replace("World", "Java");

// Split
String[] parts = text.split(" ");

// Trim
String trimmed = "  Hello  ".trim();  // "Hello"
\`\`\`

## Java Keywords

### final

**final**: Keyword with different meanings based on context.

**Variables**: Cannot be reassigned
\`\`\`java
final int x = 10;  // Cannot change x
x = 20;  // Compile error
\`\`\`

**Methods**: Cannot be overridden
\`\`\`java
class Parent {
    public final void method() { }
}

class Child extends Parent {
    @Override
    public void method() { }  // Compile error
}
\`\`\`

**Classes**: Cannot be extended
\`\`\`java
final class MyClass { }

class ExtendedClass extends MyClass { }  // Compile error
\`\`\`

### finally

**finally**: Block in try-catch that always executes.

**Guaranteed execution**:
\`\`\`java
try {
    // Risky operation
    riskyOperation();
} catch (Exception e) {
    // Handle exception
    System.out.println("Exception: " + e);
} finally {
    // Always executes - cleanup
    cleanupResources();
}
\`\`\`

**Common uses**:
- **Resource cleanup**: Close files, connections
- **State reset**: Reset variables
- **Logging**: Always log completion

### finalize()

**finalize()**: Method called by garbage collector before object destruction.

**Deprecated**: Not recommended for production use
\`\`\`java
class MyResource {
    @Override
    protected void finalize() throws Throwable {
        try {
            // Cleanup resources
            cleanup();
        } finally {
            super.finalize();
        }
    }
}
\`\`\`

**Problems with finalize()**:
- **Unpredictable timing**: When GC runs is uncertain
- **Performance impact**: Slows down garbage collection
- **Exception handling**: Exceptions in finalize() are ignored
- **Order issues**: No guaranteed order of finalization

**Modern alternatives**:
- **try-with-resources**: Automatic resource management
- **Cleaner API**: Replacement for finalize() (Java 9+)

### Key Differences

**final vs finally vs finalize()**:
- **final**: Modifies behavior (variables, methods, classes)
- **finally**: Control flow (always executes in try-catch)
- **finalize()**: Object lifecycle (called by GC)

## Security in Java

### Authentication and Authorization

**JAAS (Java Authentication and Authorization Service)**:
- **Authentication**: Verify user identity
- **Authorization**: Check permissions
- **Login modules**: Pluggable authentication
- **Policy files**: Permission configuration

**JAAS Example**:
\`\`\`java
import javax.security.auth.login.*;
import javax.security.auth.Subject;

public class SecurityExample {
    
    public static void authenticate(String username, String password) {
        try {
            LoginContext lc = new LoginContext("MyLoginConfig");
            lc.login();  // Shows login dialog
            
            Subject subject = lc.getSubject();
            System.out.println("Authenticated: " + subject);
            
        } catch (LoginException e) {
            System.err.println("Authentication failed: " + e);
        }
    }
}
\`\`\`

### Cryptography

**Java Cryptography Architecture (JCA)**:
- **Encryption**: Protect data confidentiality
- **Decryption**: Recover encrypted data
- **Digital signatures**: Verify authenticity
- **Message digests**: Ensure integrity

**AES Encryption**:
\`\`\`java
import javax.crypto.*;
import javax.crypto.spec.*;

public class CryptoExample {
    
    public static byte[] encrypt(byte[] data, SecretKey key) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        cipher.init(Cipher.ENCRYPT_MODE, key);
        
        byte[] iv = new byte[16];  // Initialization vector
        IvParameterSpec ivSpec = new IvParameterSpec(iv);
        
        cipher.init(Cipher.ENCRYPT_MODE, key, ivSpec);
        return cipher.doFinal(data);
    }
    
    public static byte[] decrypt(byte[] encryptedData, SecretKey key) throws Exception {
        Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
        
        byte[] iv = new byte[16];  // Same IV as encryption
        IvParameterSpec ivSpec = new IvParameterSpec(iv);
        
        cipher.init(Cipher.DECRYPT_MODE, key, ivSpec);
        return cipher.doFinal(encryptedData);
    }
}
\`\`\`

### Secure Coding Practices

**Input validation**:
\`\`\`java
import org.apache.commons.validator.routines.EmailValidator;

public class ValidationExample {
    
    public static boolean isValidEmail(String email) {
        return EmailValidator.getInstance().isValid(email);
    }
    
    public static String sanitizeInput(String input) {
        if (input == null) return "";
        
        // Remove dangerous characters
        return input.replaceAll("[<>\"'&]", "");
    }
}
\`\`\`

**Prevent SQL injection**:
\`\`\`java
import java.sql.*;

public class SecureDatabase {
    
    public User getUserById(Connection conn, long userId) throws SQLException {
        // Use parameterized queries
        String sql = "SELECT * FROM users WHERE id = ?";
        
        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setLong(1, userId);
            
            ResultSet rs = stmt.executeQuery();
            if (rs.next()) {
                return new User(rs.getLong("id"), rs.getString("name"));
            }
        }
        
        return null;
    }
}
\`\`\`

### Security Manager

**SecurityManager**: Controls runtime operations.

**Custom SecurityManager**:
\`\`\`java
public class CustomSecurityManager extends SecurityManager {
    
    @Override
    public void checkPermission(Permission perm) {
        // Custom permission checks
        if (perm instanceof FilePermission) {
            FilePermission fp = (FilePermission) perm;
            // Allow only read access to specific directory
            if (!fp.getActions().equals("read") || 
                !fp.getName().startsWith("/safe/")) {
                throw new SecurityException("File access denied");
            }
        }
        
        super.checkPermission(perm);
    }
}
\`\`\`

## Advanced Architecture

### Microservices with Java

**Microservices**: Small, independent services.

**Key principles**:
- **Single responsibility**: Each service does one thing
- **Independent deployment**: Deploy separately
- **Data isolation**: Each service owns its data
- **API communication**: Service-to-service APIs

**Spring Boot Microservice**:
\`\`\`java
@SpringBootApplication
@RestController
@RequestMapping("/api/orders")
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @PostMapping
    public Order createOrder(@RequestBody OrderRequest request) {
        Order order = new Order();
        order.setCustomerId(request.getCustomerId());
        order.setAmount(request.getAmount());
        order.setStatus(OrderStatus.PENDING);
        
        return orderRepository.save(order);
    }
    
    @GetMapping("/{id}")
    public Order getOrder(@PathVariable Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new OrderNotFoundException(id));
    }
}
\`\`\`

### Event-Driven Architecture

**Event-driven**: Components communicate through events.

**Benefits**:
- **Loose coupling**: Components don't know about each other
- **Scalability**: Process events independently
- **Flexibility**: Add new consumers easily
- **Resilience**: Continue if some components fail

**Event Publishing**:
\`\`\`java
import org.springframework.context.ApplicationEventPublisher;

@Service
public class OrderService {
    
    private final ApplicationEventPublisher eventPublisher;
    
    public Order createOrder(OrderRequest request) {
        Order order = new Order(request);
        order = orderRepository.save(order);
        
        // Publish event
        OrderCreatedEvent event = new OrderCreatedEvent(this, order);
        eventPublisher.publishEvent(event);
        
        return order;
    }
}

@Component
public class NotificationService {
    
    @EventListener
    public void handleOrderCreated(OrderCreatedEvent event) {
        // Send notification
        sendNotification(event.getOrder());
    }
}
\`\`\`

### Distributed Systems

**Distributed caching**:
\`\`\`java
import org.springframework.data.redis.core.RedisTemplate;

@Service
public class CacheService {
    
    private final RedisTemplate<String, Object> redisTemplate;
    
    public void put(String key, Object value) {
        redisTemplate.opsForValue().set(key, value);
    }
    
    public Object get(String key) {
        return redisTemplate.opsForValue().get(key);
    }
    
    public void evict(String key) {
        redisTemplate.delete(key);
    }
}
\`\`\`

**Distributed transactions**:
\`\`\`java
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {
    
    @Transactional
    public void processOrder(Order order) {
        // Update inventory
        inventoryService.reserveItems(order.getItems());
        
        // Create order
        orderRepository.save(order);
        
        // Process payment
        paymentService.processPayment(order);
        
        // If any step fails, all changes are rolled back
    }
}
\`\`\`

## Advanced Testing

### Testing Concurrent Code

**Testing with JUnit and Concurrency**:
\`\`\`java
import org.junit.jupiter.api.Test;
import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ConcurrentCounterTest {
    
    @Test
    void testConcurrentIncrement() throws InterruptedException {
        AtomicInteger counter = new AtomicInteger(0);
        int threadCount = 100;
        int incrementsPerThread = 1000;
        
        ExecutorService executor = Executors.newFixedThreadPool(threadCount);
        CountDownLatch latch = new CountDownLatch(threadCount);
        
        for (int i = 0; i < threadCount; i++) {
            executor.submit(() -> {
                try {
                    for (int j = 0; j < incrementsPerThread; j++) {
                        counter.incrementAndGet();
                    }
                } finally {
                    latch.countDown();
                }
            });
        }
        
        latch.await(10, TimeUnit.SECONDS);
        executor.shutdown();
        
        assertEquals(threadCount * incrementsPerThread, counter.get());
    }
}
\`\`\`

### Mocking Advanced Scenarios

**Mockito advanced features**:
\`\`\`java
import org.junit.jupiter.api.Test;
import org.mockito.*;
import org.mockito.invocation.InvocationOnMock;
import org.mockito.stubbing.Answer;

import static org.mockito.Mockito.*;

public class AdvancedMockingTest {
    
    @Test
    void testWithCustomAnswer() {
        List<String> list = mock(List.class);
        
        // Custom answer for get method
        when(list.get(anyInt())).thenAnswer(new Answer<String>() {
            @Override
            public String answer(InvocationOnMock invocation) {
                int index = invocation.getArgument(0);
                return "Element " + index;
            }
        });
        
        assertEquals("Element 5", list.get(5));
    }
    
    @Test
    void testVoidMethodWithDoThrow() {
        List<String> list = mock(List.class);
        
        // Make void method throw exception
        doThrow(new RuntimeException("Test exception"))
            .when(list).clear();
        
        assertThrows(RuntimeException.class, () -> list.clear());
    }
}
\`\`\`

### Integration Testing with TestContainers

**Database integration testing**:
\`\`\`java
import org.junit.jupiter.api.Test;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

@Testcontainers
class DatabaseIntegrationTest {
    
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:13")
            .withDatabaseName("testdb")
            .withUsername("test")
            .withPassword("test");
    
    @Test
    void testDatabaseOperations() {
        // Use the container for testing
        String jdbcUrl = postgres.getJdbcUrl();
        
        // Test with real database
        try (Connection conn = DriverManager.getConnection(jdbcUrl, "test", "test")) {
            // Create table
            try (Statement stmt = conn.createStatement()) {
                stmt.execute("CREATE TABLE users (id SERIAL PRIMARY KEY, name VARCHAR(100))");
            }
            
            // Insert data
            try (PreparedStatement stmt = conn.prepareStatement(
                    "INSERT INTO users (name) VALUES (?)")) {
                stmt.setString(1, "Test User");
                stmt.executeUpdate();
            }
            
            // Verify data
            try (Statement stmt = conn.createStatement();
                 ResultSet rs = stmt.executeQuery("SELECT COUNT(*) FROM users")) {
                assertTrue(rs.next());
                assertEquals(1, rs.getInt(1));
            }
        }
    }
}
\`\`\`

## Project Lombok

### Lombok Overview

**Project Lombok**: Reduces boilerplate code through annotations.

**Key features**:
- **@Data**: Generates getters, setters, equals, hashCode, toString
- **@Builder**: Builder pattern implementation
- **@Slf4j**: Logging framework integration
- **@Cleanup**: Automatic resource management

### Common Lombok Annotations

**@Data**: Complete POJO
\`\`\`java
import lombok.Data;

@Data
public class User {
    private Long id;
    private String name;
    private String email;
    
    // Generates: getters, setters, equals, hashCode, toString
}
\`\`\`

**@Builder**: Builder pattern
\`\`\`java
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class Order {
    private Long id;
    private String customerId;
    private BigDecimal amount;
    private OrderStatus status;
}

// Usage:
Order order = Order.builder()
    .customerId("customer123")
    .amount(new BigDecimal("100.00"))
    .status(OrderStatus.PENDING)
    .build();
\`\`\`

**@Cleanup**: Resource management
\`\`\`java
import lombok.Cleanup;

public class ResourceExample {
    
    public void processFile() throws IOException {
        @Cleanup
        FileInputStream fis = new FileInputStream("input.txt");
        @Cleanup
        FileOutputStream fos = new FileOutputStream("output.txt");
        
        // Process files - automatically closed at end
        copyFile(fis, fos);
    }
}
\`\`\`

### Lombok Best Practices

**When to use Lombok**:
- **POJOs**: Data transfer objects
- **Entities**: JPA entities (with care)
- **DTOs**: API request/response objects
- **Builders**: Complex object creation

**When not to use Lombok**:
- **Performance-critical code**: Generated code may be slower
- **Debugging**: Harder to debug generated methods
- **Legacy code**: May conflict with existing patterns
- **Public APIs**: Generated code may change between versions

## Advanced Collections

### Custom Collections

**Implementing custom collection**:
\`\`\`java
import java.util.AbstractCollection;
import java.util.Iterator;

public class IntArrayCollection extends AbstractCollection<Integer> {
    private int[] array;
    private int size;
    
    public IntArrayCollection(int capacity) {
        this.array = new int[capacity];
        this.size = 0;
    }
    
    @Override
    public boolean add(Integer value) {
        if (size >= array.length) {
            resize();
        }
        array[size++] = value;
        return true;
    }
    
    @Override
    public Iterator<Integer> iterator() {
        return new Iterator<Integer>() {
            private int index = 0;
            
            @Override
            public boolean hasNext() {
                return index < size;
            }
            
            @Override
            public Integer next() {
                return array[index++];
            }
        };
    }
    
    @Override
    public int size() {
        return size;
    }
    
    private void resize() {
        int[] newArray = new int[array.length * 2];
        System.arraycopy(array, 0, newArray, 0, size);
        this.array = newArray;
    }
}
\`\`\`

### Thread-Safe Collections

**ConcurrentHashMap**: Thread-safe hash map
\`\`\`java
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

public class CacheExample {
    
    private final ConcurrentMap<String, Object> cache = new ConcurrentHashMap<>();
    
    public void put(String key, Object value) {
        cache.put(key, value);
    }
    
    public Object get(String key) {
        return cache.get(key);
    }
    
    public Object computeIfAbsent(String key, java.util.function.Function<String, Object> mappingFunction) {
        return cache.computeIfAbsent(key, mappingFunction);
    }
}
\`\`\`

**CopyOnWriteArrayList**: Thread-safe list for read-heavy workloads
\`\`\`java
import java.util.concurrent.CopyOnWriteArrayList;

public class EventListeners {
    
    private final CopyOnWriteArrayList<EventListener> listeners = new CopyOnWriteArrayList<>();
    
    public void addListener(EventListener listener) {
        listeners.add(listener);
    }
    
    public void fireEvent(Event event) {
        for (EventListener listener : listeners) {
            listener.handleEvent(event);
        }
    }
}
\`\`\`

### Large Dataset Handling

**Streaming large datasets**:
\`\`\`java
import java.util.stream.*;
import java.nio.file.*;

public class LargeDatasetProcessor {
    
    public void processLargeFile(String filePath) throws IOException {
        try (Stream<String> lines = Files.lines(Paths.get(filePath))) {
            lines
                .filter(line -> !line.trim().isEmpty())
                .map(String::toLowerCase)
                .distinct()
                .limit(1000)  // Process only first 1000 unique lines
                .forEach(System.out::println);
        }
    }
    
    public void processInBatches(List<String> data, int batchSize) {
        int total = data.size();
        
        for (int i = 0; i < total; i += batchSize) {
            int end = Math.min(i + batchSize, total);
            List<String> batch = data.subList(i, end);
            
            processBatch(batch);
        }
    }
    
    private void processBatch(List<String> batch) {
        // Process batch of data
        batch.forEach(this::processItem);
    }
    
    private void processItem(String item) {
        // Process individual item
    }
}
\`\`\`

## Java Migration Guide

### Java 8 to Java 17 Migration

**Key changes to consider**:
- **Module system**: Java 9+ JPMS
- **Garbage collectors**: G1GC default, ZGC available
- **New language features**: Records, sealed classes, pattern matching
- **Deprecated APIs**: Some APIs removed or deprecated

### Compatibility Considerations

**Breaking changes**:
\`\`\`java
// Java 8
URLClassLoader classLoader = new URLClassLoader(urls);

// Java 9+ (deprecated)
URLClassLoader classLoader = new URLClassLoader(urls, null);

// Java 9+ (recommended)
URLClassLoader classLoader = new URLClassLoader(urls, 
    ClassLoader.getSystemClassLoader());
\`\`\`

**Module system**:
\`\`\`java
// module-info.java (Java 9+)
module com.example.myapp {
    requires java.base;
    requires java.sql;
    exports com.example.myapp.api;
}
\`\`\`

### Migration Strategy

**Gradual migration**:
1. **Test on Java 11**: Start with intermediate version
2. **Update dependencies**: Ensure libraries support new Java version
3. **Update build tools**: Maven, Gradle versions
4. **Test thoroughly**: Run all tests on new version
5. **Monitor performance**: Check for performance changes

**Build configuration**:
\`\`\`xml
<!-- pom.xml -->
<properties>
    <maven.compiler.source>17</maven.compiler.source>
    <maven.compiler.target>17</maven.compiler.target>
</properties>

<build>
    <plugins>
        <plugin>
            <groupId>org.apache.maven.plugins</groupId>
            <artifactId>maven-compiler-plugin</artifactId>
            <version>3.10.1</version>
            <configuration>
                <source>17</source>
                <target>17</target>
            </configuration>
        </plugin>
    </plugins>
</build>
\`\`\`

### New Features Adoption

**Records (Java 14+)**:
\`\`\`java
// Before Java 14
public class Point {
    private final int x;
    private final int y;
    
    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }
    
    public int getX() { return x; }
    public int getY() { return y; }
    
    @Override
    public boolean equals(Object o) { /* implementation */ }
    @Override
    public int hashCode() { /* implementation */ }
    @Override
    public String toString() { /* implementation */ }
}

// Java 14+
public record Point(int x, int y) { }
\`\`\`

**Pattern matching (Java 16+)**:
\`\`\`java
// Before Java 16
if (obj instanceof String) {
    String str = (String) obj;
    System.out.println(str.toUpperCase());
}

// Java 16+
if (obj instanceof String str) {
    System.out.println(str.toUpperCase());
}
\`\`\`

## Summary

Java Core provides a strong foundation for building robust applications. Understanding these concepts thoroughly enables you to:

- Write efficient, maintainable code
- Design scalable systems
- Debug complex issues
- Make informed architectural decisions
- Excel in technical interviews

The key is to understand not just the syntax but the underlying principles and when to apply different approaches based on specific requirements.`,
    questions: [
      // OOP
      { id: "java-1", text: "What are the four main principles of OOP?", difficulty: "easy" },
      { id: "java-2", text: "What's the difference between interfaces and abstract classes?", difficulty: "medium" },
      { id: "java-3", text: "How do you create immutable objects in Java?", difficulty: "medium" },
      { id: "java-4", text: "What is the difference between composition and inheritance?", difficulty: "medium" },
      
      // Java 8+ Features
      { id: "java-5", text: "What are lambda expressions and when would you use them?", difficulty: "easy" },
      { id: "java-6", text: "How do you use the Streams API?", difficulty: "medium" },
      { id: "java-7", text: "What is Optional and how do you use it properly?", difficulty: "medium" },
      { id: "java-8", text: "What are method references?", difficulty: "medium" },
      
      // Collections
      { id: "java-9", text: "What's the difference between ArrayList and LinkedList?", difficulty: "easy" },
      { id: "java-10", text: "When would you use HashMap vs TreeMap?", difficulty: "medium" },
      { id: "java-11", text: "What are the differences between List, Set, and Map?", difficulty: "easy" },
      { id: "java-12", text: "How do you choose the right collection type?", difficulty: "medium" },
      
      // Generics
      { id: "java-13", text: "What are generics and why are they useful?", difficulty: "medium" },
      { id: "java-14", text: "What are wildcards in generics?", difficulty: "hard" },
      { id: "java-15", text: "What's the difference between <? extends T> and <? super T>?", difficulty: "hard" },
      
      // Exceptions
      { id: "java-16", text: "What's the difference between checked and unchecked exceptions?", difficulty: "easy" },
      { id: "java-17", text: "When should you create custom exceptions?", difficulty: "medium" },
      { id: "java-18", text: "What are exception handling best practices?", difficulty: "medium" },
      
      // Concurrency
      { id: "java-19", text: "How do you create and manage threads in Java?", difficulty: "medium" },
      { id: "java-20", text: "What is synchronization and when do you need it?", difficulty: "medium" },
      { id: "java-21", text: "How do you use ExecutorService?", difficulty: "medium" },
      { id: "java-22", text: "What is CompletableFuture and how do you use it?", difficulty: "hard" },
      
      // JVM
      { id: "java-23", text: "What are the main components of the JVM?", difficulty: "medium" },
      { id: "java-24", text: "How does garbage collection work?", difficulty: "medium" },
      { id: "java-25", text: "What are different garbage collection algorithms?", difficulty: "hard" },
      { id: "java-26", text: "How do you tune JVM performance?", difficulty: "hard" },
      
      // Advanced Features
      { id: "java-27", text: "What are records and when would you use them?", difficulty: "medium" },
      { id: "java-28", text: "What are sealed classes?", difficulty: "medium" },
      { id: "java-29", text: "How do you use pattern matching in Java?", difficulty: "medium" },
      
      // Best Practices
      { id: "java-30", text: "What are the SOLID principles?", difficulty: "medium" },
      { id: "java-31", text: "What are clean code principles?", difficulty: "medium" },
      { id: "java-32", text: "How do you write effective unit tests in Java?", difficulty: "medium" },
      
      // Common Questions
      { id: "java-33", text: "What's the difference between == and equals()?", difficulty: "easy", hint: "Think about reference vs value comparison, and special behavior for String objects" },
      { id: "java-34", text: "What's the difference between HashMap and Hashtable?", difficulty: "easy", hint: "Consider thread safety, null values, and legacy vs modern collections" },
      { id: "java-35", text: "What is the difference between final, finally, and finalize?", difficulty: "medium", hint: "One is a keyword for variables, one is for exception handling, one is a method" },
      { id: "java-36", text: "What is the difference between String, StringBuilder, and StringBuffer?", difficulty: "medium", hint: "Think about mutability, thread safety, and performance" },
      
      // Advanced - Design Patterns
      { id: "java-37", text: "How would you implement the Builder pattern?", difficulty: "hard" },
      { id: "java-38", text: "How would you implement the Factory pattern?", difficulty: "hard" },
      { id: "java-39", text: "How would you implement the Observer pattern?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "java-40", text: "How do you optimize Java performance?", difficulty: "hard" },
      { id: "java-41", text: "How do you identify and fix memory leaks?", difficulty: "hard" },
      { id: "java-42", text: "How do you optimize concurrent code?", difficulty: "hard" },
      
      // Advanced - Collections
      { id: "java-43", text: "How would you implement a custom collection?", difficulty: "hard" },
      { id: "java-44", text: "How do you handle large datasets efficiently?", difficulty: "hard" },
      { id: "java-45", text: "How would you design a thread-safe collection?", difficulty: "hard" },
      
      // Advanced - JVM
      { id: "java-46", text: "How do you debug JVM performance issues?", difficulty: "hard" },
      { id: "java-47", text: "How do you analyze heap dumps?", difficulty: "hard" },
      { id: "java-48", text: "How do you tune garbage collection for specific workloads?", difficulty: "hard" },
      
      // Advanced - Modern Java
      { id: "java-49", text: "How do you migrate from Java 8 to Java 17?", difficulty: "hard" },
      { id: "java-50", text: "What are the most important features introduced in Java 11-17?", difficulty: "hard" },
      { id: "java-51", text: "How do you use Project Lombok effectively?", difficulty: "medium" },
      
      // Advanced - Architecture
      { id: "java-52", text: "How would you design a scalable Java application?", difficulty: "hard" },
      { id: "java-53", text: "How do you handle microservices in Java?", difficulty: "hard" },
      { id: "java-54", text: "How would you implement event-driven architecture in Java?", difficulty: "hard" },
      
      // Advanced - Testing
      { id: "java-55", text: "How do you test concurrent code?", difficulty: "hard" },
      { id: "java-56", text: "How do you mock dependencies effectively?", difficulty: "medium" },
      { id: "java-57", text: "How do you write integration tests for Java applications?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "java-58", text: "How do you implement secure Java applications?", difficulty: "hard" },
      { id: "java-59", text: "How do you handle authentication and authorization?", difficulty: "hard" },
      { id: "java-60", text: "How do you prevent common security vulnerabilities in Java?", difficulty: "hard" }
    ]
  };
