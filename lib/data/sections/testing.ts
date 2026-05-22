import { Section } from '../types';

export const testingSection: Section = {
    id: "testing",
    title: "Testing / Quality Engineering",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Testing strategies, test automation, quality engineering, and testing best practices for senior engineers.",
    topics: [
      "Test types", "Unit testing", "Integration testing", "End-to-end testing",
      "Test automation", "CI/CD integration", "Test frameworks", "Mocking",
      "Quality engineering", "Test-driven development", "Behavior-driven development",
      "Performance testing", "Load testing", "Security testing", "API testing",
      "Quality gates", "Static analysis", "SonarQube", "Shift-left testing"
    ],
    content: `# Testing / Quality Engineering

## 1. Test Types

### Testing Pyramid

**Unit Tests**: Fast, isolated, many
- Test individual components
- Mock dependencies
- High coverage
- Fast feedback

**Integration Tests**: Slower, fewer
- Test component interactions
- Real dependencies
- Medium coverage
- Integration feedback

**End-to-End Tests**: Slowest, fewest
- Test complete workflows
- Real environment
- Low coverage
- Business feedback

### Test Categories

**Functional Testing**:
- **Unit Tests**: Single function/class
- **Integration Tests**: Multiple components
- **System Tests**: Complete system
- **Acceptance Tests**: Business requirements

**Non-Functional Testing**:
- **Performance**: Speed, scalability
- **Security**: Vulnerabilities
- **Usability**: User experience
- **Reliability**: Stability, uptime

## 2. Unit Testing

### What is Unit Testing?

**Unit Testing**: Testing individual units of code in isolation.

**Benefits**:
- **Fast execution**: Quick feedback
- **Isolated tests**: No dependencies
- **Easy debugging**: Pinpoint issues
- **Documentation**: Living documentation

### Unit Testing Best Practices

**AAA Pattern**:
- **Arrange**: Setup test data
- **Act**: Execute test
- **Assert**: Verify results

**Example**:
\`\`\`java
class CalculatorTest {
    
    @Test
    void add_TwoPositiveNumbers_ReturnsSum() {
        // Arrange
        Calculator calculator = new Calculator();
        int a = 5;
        int b = 10;
        int expected = 15;
        
        // Act
        int result = calculator.add(a, b);
        
        // Assert
        assertEquals(expected, result);
    }
}
\`\`\`

### Test Coverage

**Coverage metrics**:
- **Line coverage**: Lines executed
- **Branch coverage**: Decisions tested
- **Function coverage**: Functions called
- **Statement coverage**: Statements executed

**Coverage goals**:
- **Critical code**: 90%+
- **Business logic**: 80%+
- **Utility code**: 70%+
- **Generated code**: 50%+

### Mocking and Stubbing

**Mock**: Verify interactions
\`\`\`java
@Test
void processOrder_ValidOrder_CallsPaymentService() {
    // Arrange
    Order order = new Order();
    PaymentService paymentService = mock(PaymentService.class);
    OrderService orderService = new OrderService(paymentService);
    
    // Act
    orderService.processOrder(order);
    
    // Assert
    verify(paymentService).processPayment(order);
}
\`\`\`

**Stub**: Provide test data
\`\`\`java
@Test
void getOrder_OrderExists_ReturnsOrder() {
    // Arrange
    Order expectedOrder = new Order(1L);
    OrderRepository repository = mock(OrderRepository.class);
    when(repository.findById(1L)).thenReturn(Optional.of(expectedOrder));
    
    OrderService orderService = new OrderService(repository);
    
    // Act
    Order result = orderService.getOrder(1L);
    
    // Assert
    assertEquals(expectedOrder, result);
}
\`\`\`

## 3. Integration Testing

### What is Integration Testing?

**Integration Testing**: Test interaction between components.

**Types**:
- **Component Integration**: Multiple classes
- **Service Integration**: Multiple services
- **Database Integration**: Database interactions
- **API Integration**: External APIs

### Integration Testing Strategies

**Database Integration**:
\`\`\`java
@SpringBootTest
@TestPropertySource(properties = {
    "spring.datasource.url=jdbc:h2:mem:testdb",
    "spring.jpa.hibernate.ddl-auto=create-drop"
})
class OrderRepositoryIntegrationTest {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Test
    void saveOrder_ValidOrder_SavesToDatabase() {
        // Arrange
        Order order = new Order();
        order.setCustomerId("customer123");
        order.setAmount(new BigDecimal("100.00"));
        
        // Act
        Order savedOrder = orderRepository.save(order);
        
        // Assert
        assertNotNull(savedOrder.getId());
        assertEquals("customer123", savedOrder.getCustomerId());
    }
}
\`\`\`

**API Integration**:
\`\`\`java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class PaymentControllerIntegrationTest {
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @MockBean
    private PaymentGateway paymentGateway;
    
    @Test
    void processPayment_ValidRequest_ProcessesPayment() {
        // Arrange
        PaymentRequest request = new PaymentRequest();
        request.setOrderId(1L);
        request.setAmount(new BigDecimal("100.00"));
        
        PaymentResponse expectedResponse = new PaymentResponse();
        expectedResponse.setStatus("SUCCESS");
        
        when(paymentGateway.process(any())).thenReturn(expectedResponse);
        
        // Act
        ResponseEntity<PaymentResponse> response = restTemplate.postForEntity(
            "/api/payments", request, PaymentResponse.class);
        
        // Assert
        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("SUCCESS", response.getBody().getStatus());
    }
}
\`\`\`

## 4. End-to-End Testing

### What is E2E Testing?

**End-to-End Testing**: Test complete user workflows.

**Benefits**:
- **Real scenarios**: User workflows
- **System integration**: All components
- **Business validation**: Requirements met
- **User experience**: Real interactions

### E2E Testing Tools

**Cypress**: Modern E2E testing
\`\`\`typescript
describe('Order Management', () => {
  it('should create and view order', () => {
    // Visit order page
    cy.visit('/orders');
    
    // Click create order
    cy.get('[data-testid="create-order"]').click();
    
    // Fill order form
    cy.get('[data-testid="customer-id"]').type('customer123');
    cy.get('[data-testid="amount"]').type('100.00');
    
    // Submit form
    cy.get('[data-testid="submit"]').click();
    
    // Verify order created
    cy.get('[data-testid="order-list"]').should('contain', 'customer123');
    cy.get('[data-testid="order-list"]').should('contain', '100.00');
  });
});
\`\`\`

**Selenium**: Traditional E2E testing
\`\`\`java
public class OrderE2ETest {
    
    private WebDriver driver;
    
    @BeforeEach
    void setUp() {
        driver = new ChromeDriver();
        driver.get("http://localhost:3000");
    }
    
    @Test
    void createOrder_ValidOrder_CreatesSuccessfully() {
        // Navigate to orders page
        driver.findElement(By.id("orders-link")).click();
        
        // Click create order
        driver.findElement(By.id("create-order")).click();
        
        // Fill form
        driver.findElement(By.id("customer-id")).sendKeys("customer123");
        driver.findElement(By.id("amount")).sendKeys("100.00");
        
        // Submit
        driver.findElement(By.id("submit")).click();
        
        // Verify
        WebElement orderList = driver.findElement(By.id("order-list"));
        assertTrue(orderList.getText().contains("customer123"));
    }
}
\`\`\`

## 5. Test Automation

### CI/CD Integration

**Pipeline integration**:
\`\`\`yaml
# .github/workflows/test.yml
name: Test Pipeline

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Set up Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run unit tests
      run: npm run test:unit
      
    - name: Run integration tests
      run: npm run test:integration
      
    - name: Run E2E tests
      run: npm run test:e2e
      
    - name: Generate coverage report
      run: npm run coverage
      
    - name: Upload coverage to Codecov
      uses: codecov/codecov-action@v1
\`\`\`

### Test Frameworks

**Java**:
- **JUnit**: Most popular
- **TestNG**: Feature-rich
- **Mockito**: Mocking framework
- **AssertJ**: Fluent assertions

**JavaScript**:
- **Jest**: All-in-one
- **Mocha**: Flexible
- **Jasmine**: BDD style
- **Cypress**: E2E testing

**Python**:
- **pytest**: Modern
- **unittest**: Standard library
- **unittest.mock**: Mocking
- **pytest-cov**: Coverage

### Test Data Management

**Test data builders**:
\`\`\`java
public class OrderBuilder {
    private Long id;
    private String customerId = "default-customer";
    private BigDecimal amount = new BigDecimal("100.00");
    private OrderStatus status = OrderStatus.PENDING;
    
    public static OrderBuilder anOrder() {
        return new OrderBuilder();
    }
    
    public OrderBuilder withId(Long id) {
        this.id = id;
        return this;
    }
    
    public OrderBuilder withCustomerId(String customerId) {
        this.customerId = customerId;
        return this;
    }
    
    public OrderBuilder withAmount(BigDecimal amount) {
        this.amount = amount;
        return this;
    }
    
    public Order build() {
        Order order = new Order();
        order.setId(id);
        order.setCustomerId(customerId);
        order.setAmount(amount);
        order.setStatus(status);
        return order;
    }
}

// Usage in tests
Order order = OrderBuilder.anOrder()
    .withCustomerId("customer123")
    .withAmount(new BigDecimal("200.00"))
    .build();
\`\`\`

## 6. Test-Driven Development (TDD)

### TDD Process

**Red-Green-Refactor**:
1. **Red**: Write failing test
2. **Green**: Write minimal code to pass
3. **Refactor**: Improve code design

### TDD Benefits

**Design benefits**:
- **Better design**: Testable code
- **Loose coupling**: Easier to test
- **Documentation**: Tests as docs
- **Confidence**: Refactor safely

**Quality benefits**:
- **High coverage**: Tests drive code
- **Fewer bugs**: Early detection
- **Regression protection**: Test suite
- **Continuous feedback**: Fast feedback

### TDD Example

**Step 1: Write failing test**
\`\`\`java
@Test
void calculateDiscount_OrderAmountOver100_Returns10PercentDiscount() {
    // Arrange
    Order order = new Order();
    order.setAmount(new BigDecimal("150.00"));
    
    DiscountCalculator calculator = new DiscountCalculator();
    
    // Act
    BigDecimal discount = calculator.calculateDiscount(order);
    
    // Assert
    assertEquals(new BigDecimal("15.00"), discount);
}
\`\`\`

**Step 2: Write minimal implementation**
\`\`\`java
public class DiscountCalculator {
    
    public BigDecimal calculateDiscount(Order order) {
        if (order.getAmount().compareTo(new BigDecimal("100.00")) > 0) {
            return order.getAmount().multiply(new BigDecimal("0.10"));
        }
        return BigDecimal.ZERO;
    }
}
\`\`\`

**Step 3: Refactor**
\`\`\`java
public class DiscountCalculator {
    
    private static final BigDecimal DISCOUNT_THRESHOLD = new BigDecimal("100.00");
    private static final BigDecimal DISCOUNT_RATE = new BigDecimal("0.10");
    
    public BigDecimal calculateDiscount(Order order) {
        if (order.getAmount().compareTo(DISCOUNT_THRESHOLD) > 0) {
            return order.getAmount().multiply(DISCOUNT_RATE);
        }
        return BigDecimal.ZERO;
    }
}
\`\`\`

## 7. Behavior-Driven Development (BDD)

### BDD Concepts

**BDD**: Test behavior, not implementation.

**Gherkin syntax**:
- **Feature**: User story
- **Scenario**: Test case
- **Given**: Precondition
- **When**: Action
- **Then**: Expected outcome

### BDD Example

**Feature file**:
\`\`\`gherkin
Feature: Order Management

  Scenario: Create order with valid data
    Given I am logged in as a customer
    When I create an order with amount $100.00
    Then the order should be created successfully
    And the order status should be "PENDING"
    And I should receive an order confirmation

  Scenario: Create order with invalid amount
    Given I am logged in as a customer
    When I create an order with amount $-50.00
    Then the order creation should fail
    And I should see an error message "Invalid amount"
\`\`\`

**Step definitions**:
\`\`\`java
public class OrderStepDefinitions {
    
    private OrderService orderService;
    private Order currentOrder;
    private Exception lastException;
    
    @Given("I am logged in as a customer")
    public void iAmLoggedInAsACustomer() {
        // Setup authenticated user
    }
    
    @When("I create an order with amount {double}")
    public void iCreateAnOrderWithAmount(double amount) {
        try {
            OrderRequest request = new OrderRequest();
            request.setAmount(new BigDecimal(amount));
            currentOrder = orderService.createOrder(request);
        } catch (Exception e) {
            lastException = e;
        }
    }
    
    @Then("the order should be created successfully")
    public void theOrderShouldBeCreatedSuccessfully() {
        assertNotNull(currentOrder);
        assertNotNull(currentOrder.getId());
    }
    
    @Then("the order status should be {string}")
    public void theOrderStatusShouldBe(String status) {
        assertEquals(OrderStatus.valueOf(status), currentOrder.getStatus());
    }
}
\`\`\`

## 8. Performance Testing

### Performance Testing Types

**Load Testing**: Normal load
- **Expected users**: Normal traffic
- **Response time**: Acceptable limits
- **Resource usage**: Normal consumption

**Stress Testing**: High load
- **Peak users**: Maximum traffic
- **Breaking point**: System limits
- **Recovery**: System recovery

**Endurance Testing**: Long duration
- **Sustained load**: Extended period
- **Memory leaks**: Resource leaks
- **Stability**: System stability

### Performance Testing Tools

**JMeter**: Load testing
\`\`\`xml
<TestPlan>
  <ThreadGroup>
    <stringProp name="ThreadGroup.numThreads">100</stringProp>
    <stringProp name="ThreadGroup.rampTime">10</stringProp>
    <stringProp name="ThreadGroup.duration">300</stringProp>
  </ThreadGroup>
  
  <HTTPSamplerProxy>
    <stringProp name="HTTPSampler.domain">api.example.com</stringProp>
    <stringProp name="HTTPSampler.path">/api/orders</stringProp>
    <stringProp name="HTTPSampler.method">POST</stringProp>
  </HTTPSamplerProxy>
</TestPlan>
\`\`\`

**Gatling**: Performance testing
\`\`\`scala
class OrderSimulation extends Simulation {
  
  val httpProtocol = http
    .baseUrl("http://api.example.com")
    .acceptHeader("application/json")
  
  val scn = scenario("Create Order")
    .exec(http("Create Order Request")
      .post("/api/orders")
      .body(StringBody("""{"customerId": "test", "amount": 100.00}"""))
      .check(status.is(201)))
  
  setUp(
    scn.inject(
      rampUsers(100) during (10 seconds)
    )
  ).protocols(httpProtocol)
}
\`\`\`

### Performance Metrics

**Key metrics**:
- **Response time**: Request duration
- **Throughput**: Requests per second
- **Error rate**: Failed requests
- **Resource usage**: CPU, memory, disk

**Benchmarks**:
- **Response time**: < 200ms (95th percentile)
- **Throughput**: > 1000 RPS
- **Error rate**: < 0.1%
- **CPU usage**: < 80%

## 9. Security Testing

### Security Testing Types

**Static Analysis**: Code analysis
- **SAST**: Static Application Security Testing
- **Code review**: Manual review
- **Tools**: SonarQube, Checkmarx

**Dynamic Analysis**: Runtime testing
- **DAST**: Dynamic Application Security Testing
- **Penetration testing**: Manual testing
- **Tools**: OWASP ZAP, Burp Suite

### Common Security Tests

**Authentication testing**:
\`\`\`java
@Test
void login_InvalidCredentials_ReturnsUnauthorized() {
    // Arrange
    LoginRequest request = new LoginRequest();
    request.setUsername("invalid");
    request.setPassword("invalid");
    
    // Act
    ResponseEntity<AuthResponse> response = restTemplate.postForEntity(
        "/api/auth/login", request, AuthResponse.class);
    
    // Assert
    assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
    assertNull(response.getBody().getToken());
}
\`\`\`

**Authorization testing**:
\`\`\`java
@Test
void deleteOrder_UserWithoutPermission_ReturnsForbidden() {
    // Arrange
    String userToken = authenticateAsRegularUser();
    HttpHeaders headers = new HttpHeaders();
    headers.setBearerAuth(userToken);
    
    // Act
    ResponseEntity<Void> response = restTemplate.exchange(
        "/api/orders/1", HttpMethod.DELETE, 
        new HttpEntity<>(headers), Void.class);
    
    // Assert
    assertEquals(HttpStatus.FORBIDDEN, response.getStatusCode());
}
\`\`\`

### Security Testing Tools

**OWASP ZAP**: Automated security testing
\`\`\`bash
# Run ZAP baseline scan
docker run -t owasp/zap2docker-stable zap-baseline.py \
  -t http://localhost:8080
\`\`\`

**SonarQube**: Code quality and security
\`\`\`xml
<!-- pom.xml -->
<plugin>
    <groupId>org.sonarsource.scanner.maven</groupId>
    <artifactId>sonar-maven-plugin</artifactId>
    <version>3.9.1.2184</version>
</plugin>
\`\`\`

## 10. Quality Engineering

### Quality Gates

**Quality gates**: Automated quality checks.

**Gate criteria**:
- **Code coverage**: > 80%
- **Test success**: 100%
- **Security scan**: No critical issues
- **Performance**: Response time < 200ms

**Implementation**:
\`\`\`yaml
# SonarQube quality gate
sonar.qualitygate.wait=true

sonar.coverage.exclusions=**/*Test*.java,**/generated/**/*
sonar.cpd.exclusions=**/*Test*.java

sonar.security.hotspots.enabled=true
sonar.security.hotspots.check=true
\`\`\`

### Static Analysis

**Code analysis tools**:
- **SonarQube**: Comprehensive analysis
- **ESLint**: JavaScript linting
- **Checkstyle**: Java style checking
- **PMD**: Java code analysis

**SonarQube configuration**:
\`\`\`xml
<!-- sonar-project.properties -->
sonar.projectKey=my-project
sonar.projectName=My Project
sonar.projectVersion=1.0

sonar.sources=src/main/java
sonar.tests=src/test/java

sonar.java.binaries=target/classes
sonar.java.test.binaries=target/test-classes

sonar.coverage.jacoco.xmlReportPaths=target/site/jacoco/jacoco.xml
\`\`\`

### Shift-Left Testing

**Shift-left**: Test early and often.

**Benefits**:
- **Early detection**: Find issues early
- **Lower cost**: Cheaper to fix
- **Better quality**: Higher quality
- **Faster feedback**: Quick feedback

**Implementation**:
- **Unit tests**: Developer responsibility
- **Integration tests**: CI pipeline
- **Security scans**: Pre-commit hooks
- **Performance tests**: Staging environment

## 11. Test Data Management

### Test Data Strategies

**Test data approaches**:
- **Static data**: Fixed test data
- **Generated data**: Dynamic creation
- **Database snapshots**: Real data
- **API mocks**: Simulated responses

### Test Data Builders

**Builder pattern**:
\`\`\`java
public class TestDataFactory {
    
    public static Order createOrder() {
        return OrderBuilder.anOrder()
            .withCustomerId("test-customer")
            .withAmount(new BigDecimal("100.00"))
            .withStatus(OrderStatus.PENDING)
            .build();
    }
    
    public static Order createCompletedOrder() {
        return OrderBuilder.anOrder()
            .withCustomerId("test-customer")
            .withAmount(new BigDecimal("100.00"))
            .withStatus(OrderStatus.COMPLETED)
            .build();
    }
    
    public static User createAdminUser() {
        return UserBuilder.aUser()
            .withUsername("admin")
            .withRole("ADMIN")
            .build();
    }
}
\`\`\`

### Test Containers

**Database containers**:
\`\`\`java
@Testcontainers
class OrderRepositoryTest {
    
    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:13")
        .withDatabaseName("testdb")
        .withUsername("test")
        .withPassword("test");
    
    @Test
    void saveOrder_ValidOrder_SavesToDatabase() {
        // Test with real PostgreSQL container
    }
}
\`\`\`

## 12. Best Practices

### Test Organization

**Test structure**:
- **Package structure**: Mirror source
- **Naming conventions**: Descriptive names
- **Test grouping**: Related tests
- **Documentation**: Clear purpose

**Example structure**:
\`\`\`
src/
├── main/
│   └── java/
│       └── com/example/
│           ├── service/
│           │   └── OrderService.java
│           └── repository/
│               └── OrderRepository.java
└── test/
    └── java/
        └── com/example/
            ├── service/
            │   └── OrderServiceTest.java
            └── repository/
                └── OrderRepositoryTest.java
\`\`\`

### Test Maintenance

**Maintenance strategies**:
- **Regular updates**: Keep tests current
- **Refactoring**: Improve test design
- **Documentation**: Update docs
- **Monitoring**: Track test health

### Continuous Improvement

**Improvement areas**:
- **Test coverage**: Increase coverage
- **Test speed**: Optimize performance
- **Test reliability**: Reduce flakiness
- **Test effectiveness**: Better assertions

## 13. Real-World Examples

### E-commerce Order Testing

**Complete test suite**:
\`\`\`java
@SpringBootTest
@TestMethodOrder(OrderAnnotation.class)
class OrderServiceIntegrationTest {
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Test
    @Order(1)
    void createOrder_ValidRequest_CreatesOrderSuccessfully() {
        // Arrange
        OrderRequest request = TestDataFactory.createOrderRequest();
        
        // Act
        Order result = orderService.createOrder(request);
        
        // Assert
        assertNotNull(result.getId());
        assertEquals(request.getCustomerId(), result.getCustomerId());
        assertEquals(request.getAmount(), result.getAmount());
        assertEquals(OrderStatus.PENDING, result.getStatus());
    }
    
    @Test
    @Order(2)
    void processPayment_ValidOrder_UpdatesOrderStatus() {
        // Arrange
        Order order = orderService.createOrder(TestDataFactory.createOrderRequest());
        
        // Act
        orderService.processPayment(order.getId());
        
        // Assert
        Order updatedOrder = orderService.findById(order.getId());
        assertEquals(OrderStatus.CONFIRMED, updatedOrder.getStatus());
        assertNotNull(updatedOrder.getPaymentId());
    }
    
    @Test
    @Order(3)
    void cancelOrder_PendingOrder_CancelsSuccessfully() {
        // Arrange
        Order order = orderService.createOrder(TestDataFactory.createOrderRequest());
        
        // Act
        orderService.cancelOrder(order.getId());
        
        // Assert
        Order cancelledOrder = orderService.findById(order.getId());
        assertEquals(OrderStatus.CANCELLED, cancelledOrder.getStatus());
    }
    
    @Test
    @Order(4)
    void cancelOrder_ConfirmedOrder_ThrowsException() {
        // Arrange
        Order order = orderService.createOrder(TestDataFactory.createOrderRequest());
        orderService.processPayment(order.getId());
        
        // Act & Assert
        assertThrows(OrderCannotBeCancelledException.class, 
            () -> orderService.cancelOrder(order.getId()));
    }
}
\`\`\`

### API Testing

**REST API test suite**:
\`\`\`java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
class OrderControllerIntegrationTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @Autowired
    private ObjectMapper objectMapper;
    
    @Test
    void createOrder_ValidRequest_ReturnsCreated() throws Exception {
        // Arrange
        OrderRequest request = TestDataFactory.createOrderRequest();
        
        // Act & Assert
        mockMvc.perform(post("/api/orders")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.customerId").value(request.getCustomerId()))
                .andExpect(jsonPath("$.amount").value(request.getAmount()))
                .andExpect(jsonPath("$.status").value("PENDING"));
    }
    
    @Test
    void createOrder_InvalidRequest_ReturnsBadRequest() throws Exception {
        // Arrange
        OrderRequest request = new OrderRequest();
        // Missing required fields
        
        // Act & Assert
        mockMvc.perform(post("/api/orders")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value("VALIDATION_ERROR"));
    }
    
    @Test
    void getOrder_ExistingOrder_ReturnsOrder() throws Exception {
        // Arrange
        Order order = TestDataFactory.createOrder();
        order = orderRepository.save(order);
        
        // Act & Assert
        mockMvc.perform(get("/api/orders/{id}", order.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(order.getId()))
                .andExpect(jsonPath("$.customerId").value(order.getCustomerId()));
    }
    
    @Test
    void getOrder_NonExistingOrder_ReturnsNotFound() throws Exception {
        // Act & Assert
        mockMvc.perform(get("/api/orders/{id}", 999L))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value("NOT_FOUND"));
    }
}
\`\`\`

## 14. Future Trends

### AI in Testing

**AI-powered testing**:
- **Test generation**: AI creates tests
- **Test optimization**: AI improves tests
- **Defect prediction**: AI predicts bugs
- **Test maintenance**: AI updates tests

### Shift-Right Testing

**Shift-right**: Test in production
- **Canary releases**: Gradual rollout
- **Feature flags**: Controlled features
- **A/B testing**: Compare versions
- **Monitoring**: Production monitoring

### Testing in DevOps

**DevOps testing**:
- **Pipeline integration**: Automated tests
- **Continuous testing**: Always testing
- **Quality gates**: Automated checks
- **Feedback loops**: Quick feedback

## Summary

Testing and quality engineering are essential for delivering reliable software. Understanding these concepts enables you to:

- Design effective test strategies
- Implement comprehensive test automation
- Ensure software quality and reliability
- Optimize testing processes
- Build quality into development

The key is to build quality into the development process, not test it in at the end. Good testing practices lead to better software and happier users.

## 15. Advanced Architecture

### Large Application Testing Strategy

**Strategy components**:
- **Test pyramid**: Balanced test distribution
- **Test organization**: Logical structure
- **Test environments**: Multiple environments
- **Test data management**: Comprehensive data

**Implementation patterns**:
- **Layered testing**: Unit → Integration → E2E
- **Feature testing**: Business functionality
- **Contract testing**: Service integration
- **Performance testing**: Load and stress

**Best practices**:
- **Test automation**: Automated execution
- **Continuous testing**: Pipeline integration
- **Test monitoring**: Track test health
- **Test reporting**: Comprehensive reports

### Distributed Systems Testing

**Testing challenges**:
- **Network latency**: Timing issues
- **Service dependencies**: External services
- **Data consistency**: State synchronization
- **Failure scenarios**: Error handling

**Testing strategies**:
- **Contract testing**: Service contracts
- **Integration testing**: Service integration
- **Chaos testing**: Failure injection
- **Performance testing**: Load testing

**Implementation approaches**:
- **Mock services**: Service simulation
- **Test containers**: Isolated environments
- **Contract testing**: Pact, Spring Cloud Contract
- **Chaos engineering**: Failure simulation

### Database Interaction Testing

**Database testing strategies**:
- **Unit testing**: Repository testing
- **Integration testing**: Database integration
- **Migration testing**: Schema changes
- **Performance testing**: Query optimization

**Testing tools**:
- **TestContainers**: Containerized databases
- **In-memory databases**: H2, HSQLDB
- **Database migrations**: Flyway, Liquibase
- **Database testing**: DBUnit, TestContainers

**Best practices**:
- **Test data isolation**: Independent tests
- **Database cleanup**: Clean state
- **Transaction management**: Test transactions
- **Performance testing**: Query optimization

## 16. Advanced Performance

### Performance Testing Strategy

**Performance testing types**:
- **Load testing**: Normal load
- **Stress testing**: Peak load
- **Endurance testing**: Sustained load
- **Spike testing**: Sudden load

**Testing methodology**:
- **Baseline measurement**: Current performance
- **Performance targets**: Define goals
- **Test scenarios**: Realistic scenarios
- **Performance monitoring**: Track metrics

**Implementation tools**:
- **JMeter**: Load testing
- **Gatling**: Performance testing
- **K6**: Modern load testing
- **Locust**: Python-based testing

### Test Performance Optimization

**Optimization strategies**:
- **Test parallelization**: Parallel execution
- **Test isolation**: Independent tests
- **Test data optimization**: Efficient data
- **Test environment optimization**: Fast setup

**Performance techniques**:
- **Test caching**: Cache test data
- **Lazy loading**: On-demand setup
- **Test sharding**: Distribute tests
- **Resource pooling**: Reuse resources

**Monitoring and measurement**:
- **Test execution time**: Track duration
- **Resource utilization**: Monitor usage
- **Test throughput**: Measure rate
- **Bottleneck identification**: Find issues

### CI/CD Performance Testing

**Pipeline integration**:
- **Automated performance tests**: Pipeline execution
- **Performance gates**: Quality thresholds
- **Performance monitoring**: Track trends
- **Performance regression**: Detect degradation

**Implementation patterns**:
- **Performance testing stages**: Pipeline stages
- **Performance thresholds**: Define limits
- **Performance reporting**: Track results
- **Performance alerts**: Notify issues

**Best practices**:
- **Early performance testing**: Shift-left
- **Continuous monitoring**: Track trends
- **Performance budgets**: Set limits
- **Performance optimization**: Continuous improvement

## 17. Advanced Security

### Comprehensive Security Testing

**Security testing types**:
- **Static analysis**: Code analysis
- **Dynamic analysis**: Runtime testing
- **Penetration testing**: Security testing
- **Vulnerability scanning**: Automated scanning

**Testing methodologies**:
- **OWASP testing**: Security standards
- **Threat modeling**: Identify threats
- **Security testing**: Validate security
- **Compliance testing**: Regulatory compliance

**Implementation tools**:
- **OWASP ZAP**: Security testing
- **Burp Suite**: Security testing
- **SonarQube**: Code analysis
- **Checkmarx**: Security scanning

### Common Vulnerability Testing

**Vulnerability categories**:
- **Injection attacks**: SQL injection, XSS
- **Authentication issues**: Weak authentication
- **Authorization flaws**: Access control
- **Data exposure**: Information leakage

**Testing approaches**:
- **Injection testing**: SQL injection, XSS
- **Authentication testing**: Login security
- **Authorization testing**: Access control
- **Data protection**: Encryption testing

**Best practices**:
- **Security testing**: Comprehensive coverage
- **Vulnerability scanning**: Regular scans
- **Security monitoring**: Continuous monitoring
- **Security training**: Team awareness

### Security Testing Integration

**Integration strategies**:
- **Security testing pipeline**: Automated testing
- **Security gates**: Quality thresholds
- **Security monitoring**: Track security
- **Security reporting**: Security reports

**Implementation patterns**:
- **Shift-left security**: Early testing
- **Continuous security**: Ongoing testing
- **Security automation**: Automated testing
- **Security monitoring**: Track security

**Best practices**:
- **Security testing**: Comprehensive coverage
- **Vulnerability management**: Track issues
- **Security training**: Team awareness
- **Security compliance**: Regulatory compliance

## 18. Advanced Automation

### Test Automation Framework

**Framework components**:
- **Test runner**: Test execution
- **Test reporting**: Results reporting
- **Test configuration**: Test setup
- **Test utilities**: Helper functions

**Framework design**:
- **Modular design**: Reusable components
- **Extensible architecture**: Easy extension
- **Configuration management**: Test configuration
- **Error handling**: Graceful failures

**Implementation approaches**:
- **Custom frameworks**: Build your own
- **Open source frameworks**: Use existing
- **Commercial frameworks**: Vendor solutions
- **Hybrid approaches**: Mix solutions

### Test Data Management at Scale

**Data management challenges**:
- **Test data volume**: Large datasets
- **Data privacy**: Sensitive data
- **Data consistency**: Data integrity
- **Data performance**: Fast access

**Management strategies**:
- **Data generation**: Automated data
- **Data masking**: Privacy protection
- **Data versioning**: Data versions
- **Data cleanup**: Data maintenance

**Implementation tools**:
- **Data builders**: Test data creation
- **Data factories**: Data generation
- **Data masking**: Privacy protection
- **Data cleanup**: Data maintenance

### Parallel Test Execution

**Parallel execution strategies**:
- **Test sharding**: Distribute tests
- **Test parallelization**: Run tests in parallel
- **Resource optimization**: Efficient resource use
- **Load balancing**: Distribute load

**Implementation approaches**:
- **Test parallelization**: Parallel execution
- **Test sharding**: Distribute tests
- **Resource pooling**: Reuse resources
- **Load balancing**: Distribute load

**Best practices**:
- **Test isolation**: Independent tests
- **Resource management**: Efficient use
- **Test optimization**: Fast execution
- **Error handling**: Graceful failures

## 19. Advanced Quality

### Quality Gates Implementation

**Quality gate components**:
- **Quality metrics**: Measure quality
- **Quality thresholds**: Define limits
- **Quality monitoring**: Track quality
- **Quality reporting**: Quality reports

**Implementation strategies**:
- **Quality metrics**: Define metrics
- **Quality thresholds**: Set limits
- **Quality monitoring**: Track quality
- **Quality reporting**: Report quality

**Best practices**:
- **Quality metrics**: Comprehensive coverage
- **Quality monitoring**: Continuous tracking
- **Quality improvement**: Ongoing improvement
- **Quality reporting**: Clear communication

### Code Quality Measurement

**Quality metrics**:
- **Code coverage**: Test coverage
- **Code complexity**: Cyclomatic complexity
- **Code duplication**: Duplicate code
- **Code maintainability**: Code health

**Measurement tools**:
- **SonarQube**: Code quality
- **CodeClimate**: Code analysis
- **Coveralls**: Code coverage
- **Codecov**: Coverage reporting

**Best practices**:
- **Quality metrics**: Comprehensive coverage
- **Quality monitoring**: Continuous tracking
- **Quality improvement**: Ongoing improvement
- **Quality reporting**: Clear communication

### Continuous Quality Improvement

**Improvement strategies**:
- **Quality metrics**: Track quality
- **Quality monitoring**: Monitor quality
- **Quality improvement**: Improve quality
- **Quality reporting**: Report quality

**Implementation approaches**:
- **Quality metrics**: Define metrics
- **Quality monitoring**: Track quality
- **Quality improvement**: Improve quality
- **Quality reporting**: Report quality

**Best practices**:
- **Quality metrics**: Comprehensive coverage
- **Quality monitoring**: Continuous tracking
- **Quality improvement**: Ongoing improvement
- **Quality reporting**: Clear communication

## 20. Advanced Future Trends

### AI in Testing

**AI applications**:
- **Test generation**: AI creates tests
- **Test optimization**: AI optimizes tests
- **Defect prediction**: AI predicts bugs
- **Test maintenance**: AI updates tests

**AI tools**:
- **Testim**: AI-powered testing
- **Applitools**: Visual testing
- **Mabl**: AI testing
- **TestCraft**: AI test automation

**Implementation strategies**:
- **AI integration**: Gradual adoption
- **AI training**: Train AI models
- **AI monitoring**: Track AI performance
- **AI improvement**: Improve AI models

### Shift-Right Testing

**Shift-right concepts**:
- **Production testing**: Test in production
- **Canary releases**: Gradual rollout
- **A/B testing**: Compare versions
- **Feature flags**: Toggle features

**Implementation strategies**:
- **Production monitoring**: Monitor production
- **Canary testing**: Gradual rollout
- **A/B testing**: Compare versions
- **Feature flags**: Toggle features

**Best practices**:
- **Production testing**: Safe testing
- **Canary releases**: Gradual rollout
- **A/B testing**: Compare versions
- **Feature flags**: Toggle features

### Testing in DevOps

**DevOps testing**:
- **Pipeline integration**: Automated testing
- **Continuous testing**: Ongoing testing
- **Quality gates**: Automated checks
- **Feedback loops**: Quick feedback

**Implementation strategies**:
- **Pipeline integration**: Automated testing
- **Continuous testing**: Ongoing testing
- **Quality gates**: Automated checks
- **Feedback loops**: Quick feedback

**Best practices**:
- **Pipeline integration**: Automated testing
- **Continuous testing**: Ongoing testing
- **Quality gates**: Automated checks
- **Feedback loops**: Quick feedback

## 21. Advanced Troubleshooting

### Flaky Test Debugging

**Flaky test causes**:
- **Test dependencies**: Test order issues
- **Timing issues**: Race conditions
- **Resource conflicts**: Resource sharing
- **Environment issues**: Test environment

**Debugging strategies**:
- **Test isolation**: Independent tests
- **Test ordering**: Fixed order
- **Resource management**: Resource isolation
- **Environment control**: Consistent environment

**Best practices**:
- **Test isolation**: Independent tests
- **Test determinism**: Predictable results
- **Test stability**: Reliable tests
- **Test monitoring**: Track flakiness

### Test Environment Issues

**Environment challenges**:
- **Environment setup**: Configuration issues
- **Resource constraints**: Limited resources
- **Network issues**: Connectivity problems
- **Data issues**: Test data problems

**Resolution strategies**:
- **Environment automation**: Automated setup
- **Resource optimization**: Efficient use
- **Network testing**: Connectivity testing
- **Data management**: Test data management

**Best practices**:
- **Environment automation**: Automated setup
- **Environment consistency**: Consistent setup
- **Environment monitoring**: Track environment
- **Environment maintenance**: Keep updated

### Test Execution Optimization

**Optimization strategies**:
- **Test parallelization**: Parallel execution
- **Test caching**: Cache results
- **Test sharding**: Distribute tests
- **Resource optimization**: Efficient use

**Performance techniques**:
- **Test parallelization**: Parallel execution
- **Test caching**: Cache results
- **Test sharding**: Distribute tests
- **Resource optimization**: Efficient use

**Best practices**:
- **Test optimization**: Fast execution
- **Resource management**: Efficient use
- **Test monitoring**: Track performance
- **Test improvement**: Continuous improvement

## 22. Advanced Strategy

### Comprehensive Testing Strategy

**Strategy components**:
- **Test planning**: Comprehensive planning
- **Test design**: Effective design
- **Test execution**: Efficient execution
- **Test reporting**: Clear reporting

**Implementation approaches**:
- **Test strategy**: Define strategy
- **Test planning**: Plan testing
- **Test execution**: Execute tests
- **Test reporting**: Report results

**Best practices**:
- **Test strategy**: Comprehensive strategy
- **Test planning**: Detailed planning
- **Test execution**: Efficient execution
- **Test reporting**: Clear reporting

### Testing Strategy Implementation

**Implementation strategies**:
- **Test planning**: Comprehensive planning
- **Test design**: Effective design
- **Test execution**: Efficient execution
- **Test reporting**: Clear reporting

**Implementation approaches**:
- **Test strategy**: Define strategy
- **Test planning**: Plan testing
- **Test execution**: Execute tests
- **Test reporting**: Report results

**Best practices**:
- **Test strategy**: Comprehensive strategy
- **Test planning**: Detailed planning
- **Test execution**: Efficient execution
- **Test reporting**: Clear reporting

### Testing Strategy Evolution

**Evolution strategies**:
- **Continuous improvement**: Ongoing improvement
- **Feedback incorporation**: Incorporate feedback
- **Technology adoption**: Adopt new tech
- **Process optimization**: Optimize processes

**Implementation approaches**:
- **Continuous improvement**: Ongoing improvement
- **Feedback incorporation**: Incorporate feedback
- **Technology adoption**: Adopt new tech
- **Process optimization**: Optimize processes

**Best practices**:
- **Continuous improvement**: Ongoing improvement
- **Feedback incorporation**: Incorporate feedback
- **Technology adoption**: Adopt new tech
- **Process optimization**: Optimize processes`,
    questions: [
      // Test Types
      { id: "test-1", text: "What is the testing pyramid?", difficulty: "easy" },
      { id: "test-2", text: "What are different types of testing?", difficulty: "medium" },
      { id: "test-3", text: "What's the difference between unit, integration, and E2E tests?", difficulty: "easy" },
      
      // Unit Testing
      { id: "test-4", text: "What is unit testing?", difficulty: "easy" },
      { id: "test-5", text: "What are unit testing best practices?", difficulty: "medium" },
      { id: "test-6", text: "How do you measure test coverage?", difficulty: "medium" },
      { id: "test-7", text: "What is the difference between mocking and stubbing?", difficulty: "medium" },
      
      // Integration Testing
      { id: "test-8", text: "What is integration testing?", difficulty: "easy" },
      { id: "test-9", text: "How do you write integration tests?", difficulty: "medium" },
      { id: "test-10", text: "What are integration testing strategies?", difficulty: "medium" },
      
      // End-to-End Testing
      { id: "test-11", text: "What is end-to-end testing?", difficulty: "easy" },
      { id: "test-12", text: "What are E2E testing tools?", difficulty: "medium" },
      { id: "test-13", text: "How do you write effective E2E tests?", difficulty: "hard" },
      
      // Test Automation
      { id: "test-14", text: "How do you integrate tests into CI/CD?", difficulty: "medium" },
      { id: "test-15", text: "What are popular test frameworks?", difficulty: "medium" },
      { id: "test-16", text: "How do you manage test data?", difficulty: "medium" },
      
      // TDD
      { id: "test-17", text: "What is test-driven development?", difficulty: "easy" },
      { id: "test-18", text: "What is the TDD process?", difficulty: "medium" },
      { id: "test-19", text: "What are the benefits of TDD?", difficulty: "medium" },
      { id: "test-20", text: "How do you implement TDD?", difficulty: "hard" },
      
      // BDD
      { id: "test-21", text: "What is behavior-driven development?", difficulty: "medium" },
      { id: "test-22", text: "What is Gherkin syntax?", difficulty: "medium" },
      { id: "test-23", text: "How do you implement BDD?", difficulty: "hard" },
      
      // Performance Testing
      { id: "test-24", text: "What are different types of performance testing?", difficulty: "medium" },
      { id: "test-25", text: "What are performance testing tools?", difficulty: "medium" },
      { id: "test-26", text: "What are key performance metrics?", difficulty: "medium" },
      
      // Security Testing
      { id: "test-27", text: "What are security testing types?", difficulty: "medium" },
      { id: "test-28", text: "How do you test authentication and authorization?", difficulty: "medium" },
      { id: "test-29", text: "What are security testing tools?", difficulty: "medium" },
      
      // Quality Engineering
      { id: "test-30", text: "What are quality gates?", difficulty: "medium" },
      { id: "test-31", text: "What is static analysis?", difficulty: "medium" },
      { id: "test-32", text: "What is shift-left testing?", difficulty: "medium" },
      
      // Best Practices
      { id: "test-33", text: "How do you organize tests effectively?", difficulty: "medium" },
      { id: "test-34", text: "How do you maintain test suites?", difficulty: "medium" },
      { id: "test-35", text: "How do you continuously improve testing?", difficulty: "hard" },
      
      // Real-World Examples
      { id: "test-36", text: "How would you test an e-commerce order system?", difficulty: "hard" },
      { id: "test-37", text: "How would you test a REST API?", difficulty: "hard" },
      { id: "test-38", text: "How would you test a microservices architecture?", difficulty: "hard" },
      
      // Advanced - Architecture
      { id: "test-39", text: "How would you design a testing strategy for a large application?", difficulty: "hard" },
      { id: "test-40", text: "How do you handle testing in distributed systems?", difficulty: "hard" },
      { id: "test-41", text: "How do you test database interactions effectively?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "test-42", text: "How would you design a performance testing strategy?", difficulty: "hard" },
      { id: "test-43", text: "How do you optimize test performance?", difficulty: "hard" },
      { id: "test-44", text: "How do you handle performance testing in CI/CD?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "test-45", text: "How would you implement comprehensive security testing?", difficulty: "hard" },
      { id: "test-46", text: "How do you test for common vulnerabilities?", difficulty: "hard" },
      { id: "test-47", text: "How do you integrate security testing into development?", difficulty: "hard" },
      
      // Advanced - Automation
      { id: "test-48", text: "How would you build a test automation framework?", difficulty: "hard" },
      { id: "test-49", text: "How do you handle test data management at scale?", difficulty: "hard" },
      { id: "test-50", text: "How do you implement parallel test execution?", difficulty: "hard" },
      
      // Advanced - Quality
      { id: "test-51", text: "How would you implement quality gates effectively?", difficulty: "hard" },
      { id: "test-52", text: "How do you measure and improve code quality?", difficulty: "hard" },
      { id: "test-53", text: "How do you implement continuous quality improvement?", difficulty: "hard" },
      
      // Advanced - Future Trends
      { id: "test-54", text: "How is AI changing testing?", difficulty: "medium" },
      { id: "test-55", text: "What is shift-right testing?", difficulty: "medium" },
      { id: "test-56", text: "How does testing fit into DevOps?", difficulty: "medium" },
      
      // Advanced - Troubleshooting
      { id: "test-57", text: "How do you debug flaky tests?", difficulty: "hard" },
      { id: "test-58", text: "How do you handle test environment issues?", difficulty: "hard" },
      { id: "test-59", text: "How do you optimize test execution time?", difficulty: "hard" },
      
      // Advanced - Strategy
      { id: "test-60", text: "How would you create a comprehensive testing strategy?", difficulty: "hard" }
    ]
  };
