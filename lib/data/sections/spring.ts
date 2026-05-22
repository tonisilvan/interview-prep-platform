import { Section } from '../types';

export const springSection: Section = {
    id: "spring",
    title: "Spring / Spring Boot / Spring Cloud",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Spring framework, Spring Boot, Spring Cloud, and enterprise Java development for senior engineers.",
    topics: [
      "Spring Core & IoC", "Dependency Injection", "Bean lifecycle", "Configuration",
      "Spring Boot", "Auto-configuration", "Actuator", "Profiles",
      "Spring MVC", "REST controllers", "Validation", "Exception handling",
      "Spring Data", "JPA", "Repositories", "Transactions",
      "Spring Security", "Authentication", "Authorization", "JWT",
      "Spring Cloud", "Microservices", "Config server", "Service discovery"
    ],
    content: `# Spring / Spring Boot / Spring Cloud

## 1. Spring Core Concepts

### What is Spring?

**Spring Framework**: Comprehensive framework for Java enterprise development.

**Key features**:
- **Inversion of Control (IoC)**: Container manages dependencies
- **Aspect-Oriented Programming (AOP)**: Cross-cutting concerns
- **Transaction Management**: Declarative transactions
- **MVC Framework**: Web application framework

### Inversion of Control (IoC)

**IoC**: Control flow inverted - framework calls application code.

**Benefits**:
- **Loose coupling**: Components don't create dependencies
- **Easy testing**: Mock dependencies easily
- **Configuration**: External configuration
- **Reusability**: Components are reusable

### Dependency Injection

**Dependency Injection**: Framework provides dependencies to components.

**Types**:
- **Constructor injection**: Preferred for required dependencies
- **Setter injection**: For optional dependencies
- **Field injection**: Not recommended (testing issues)

**Example**:
\`\`\`java
@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final PaymentService paymentService;
    
    // Constructor injection (preferred)
    public OrderService(OrderRepository orderRepository, 
                        PaymentService paymentService) {
        this.orderRepository = orderRepository;
        this.paymentService = paymentService;
    }
    
    public Order createOrder(OrderRequest request) {
        Order order = new Order(request);
        order = orderRepository.save(order);
        paymentService.processPayment(order);
        return order;
    }
}
\`\`\`

### Bean Lifecycle

**Bean**: Object managed by Spring container.

**Lifecycle phases**:
1. **Instantiate**: Create bean instance
2. **Populate properties**: Inject dependencies
3. **Initialize**: Custom initialization
4. **Use**: Bean ready for use
5. **Destroy**: Cleanup before destruction

**Lifecycle callbacks**:
\`\`\`java
@Component
public class DatabaseInitializer implements InitializingBean, DisposableBean {
    
    @Override
    public void afterPropertiesSet() throws Exception {
        // Custom initialization
        System.out.println("Database initialized");
    }
    
    @Override
    public void destroy() throws Exception {
        // Cleanup
        System.out.println("Database cleanup");
    }
}
\`\`\`

## 2. Spring Boot

### What is Spring Boot?

**Spring Boot**: Convention over configuration approach to Spring.

**Key features**:
- **Auto-configuration**: Automatic setup based on classpath
- **Embedded servers**: Tomcat, Jetty, Undertow
- **Starter dependencies**: Simplified dependency management
- **Production-ready**: Health checks, metrics, externalized configuration

### Auto-configuration

**Auto-configuration**: Automatically configures beans based on classpath.

**How it works**:
1. **Classpath scanning**: Detect available libraries
2. **Conditional configuration**: Configure if conditions met
3. **Bean creation**: Create appropriate beans
4. **Override**: User configuration overrides auto-config

**Example**:
\`\`\`java
// Auto-configured when H2 on classpath
@Configuration
@ConditionalOnClass(DataSource.class)
@EnableConfigurationProperties(DataSourceProperties.class)
public class DataSourceAutoConfiguration {
    
    @Bean
    @ConditionalOnMissingBean
    public DataSource dataSource(DataSourceProperties properties) {
        // Create DataSource based on properties
        return properties.initializeDataSourceBuilder().build();
    }
}
\`\`\`

### Spring Boot Starters

**Starter dependencies**: Include related dependencies automatically.

**Common starters**:
- **spring-boot-starter-web**: Web applications
- **spring-boot-starter-data-jpa**: Database access
- **spring-boot-starter-security**: Security
- **spring-boot-starter-test**: Testing

**Example pom.xml**:
\`\`\`xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
</dependencies>
\`\`\`

### Spring Boot Application

**Main application class**:
\`\`\`java
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
\`\`\`

**@SpringBootApplication** combines:
- **@Configuration**: Configuration class
- **@EnableAutoConfiguration**: Enable auto-configuration
- **@ComponentScan**: Scan for components

## 3. Spring MVC

### What is Spring MVC?

**Spring MVC**: Web framework for building web applications.

**Components**:
- **DispatcherServlet**: Central servlet
- **Controllers**: Handle requests
- **Views**: Render responses
- **Resolvers**: Resolve views and exceptions

### REST Controllers

**Controller**: Handle HTTP requests.

**Example**:
\`\`\`java
@RestController
@RequestMapping("/api/orders")
public class OrderController {
    
    private final OrderService orderService;
    
    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable Long id) {
        Order order = orderService.findById(id);
        return ResponseEntity.ok(order);
    }
    
    @PostMapping
    public ResponseEntity<Order> createOrder(@Valid @RequestBody OrderRequest request) {
        Order order = orderService.createOrder(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(order);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Order> updateOrder(@PathVariable Long id, 
                                           @Valid @RequestBody OrderRequest request) {
        Order order = orderService.updateOrder(id, request);
        return ResponseEntity.ok(order);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        return ResponseEntity.noContent().build();
    }
}
\`\`\`

### Request Mapping

**Annotations**:
- **@GetMapping**: GET requests
- **@PostMapping**: POST requests
- **@PutMapping**: PUT requests
- **@DeleteMapping**: DELETE requests
- **@PatchMapping**: PATCH requests
- **@RequestMapping**: Multiple HTTP methods

**Path variables**:
\`\`\`java
@GetMapping("/users/{userId}/orders/{orderId}")
public ResponseEntity<Order> getUserOrder(@PathVariable Long userId,
                                           @PathVariable Long orderId) {
    Order order = orderService.getUserOrder(userId, orderId);
    return ResponseEntity.ok(order);
}
\`\`\`

**Request parameters**:
\`\`\`java
@GetMapping("/search")
public ResponseEntity<List<Order>> searchOrders(
        @RequestParam(required = false) String status,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size) {
    Page<Order> orders = orderService.searchOrders(status, page, size);
    return ResponseEntity.ok(orders.getContent());
}
\`\`\`

### Validation

**Bean Validation**: Validate request data.

**DTO with validation**:
\`\`\`java
public class OrderRequest {
    
    @NotBlank(message = "Customer ID is required")
    private String customerId;
    
    @NotNull(message = "Amount is required")
    @Positive(message = "Amount must be positive")
    private BigDecimal amount;
    
    @NotBlank(message = "Currency is required")
    @Size(min = 3, max = 3, message = "Currency must be 3 characters")
    private String currency;
    
    // Getters and setters
}
\`\`\`

**Controller validation**:
\`\`\`java
@PostMapping
public ResponseEntity<Order> createOrder(@Valid @RequestBody OrderRequest request) {
    Order order = orderService.createOrder(request);
    return ResponseEntity.status(HttpStatus.CREATED).body(order);
}
\`\`\`

### Exception Handling

**Global exception handler**:
\`\`\`java
@ControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleResourceNotFound(ResourceNotFoundException ex) {
        ErrorResponse error = new ErrorResponse("NOT_FOUND", ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
    
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationException(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(error -> 
            errors.put(error.getField(), error.getDefaultMessage())
        );
        
        ErrorResponse error = new ErrorResponse("VALIDATION_ERROR", "Validation failed");
        error.setDetails(errors);
        
        return ResponseEntity.badRequest().body(error);
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex) {
        ErrorResponse error = new ErrorResponse("INTERNAL_ERROR", "Internal server error");
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(error);
    }
}
\`\`\`

## 4. Spring Data

### Spring Data JPA

**Spring Data JPA**: Simplifies database access.

**Repository interface**:
\`\`\`java
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    List<Order> findByCustomerId(String customerId);
    
    List<Order> findByStatus(OrderStatus status);
    
    @Query("SELECT o FROM Order o WHERE o.customerId = :customerId AND o.status = :status")
    List<Order> findByCustomerAndStatus(@Param("customerId") String customerId, 
                                       @Param("status") OrderStatus status);
    
    @Query("SELECT o FROM Order o WHERE o.createdAt BETWEEN :start AND :end")
    List<Order> findByDateRange(@Param("start") LocalDateTime start, 
                                 @Param("end") LocalDateTime end);
    
    @Modifying
    @Query("UPDATE Order o SET o.status = :status WHERE o.id = :id")
    int updateOrderStatus(@Param("id") Long id, @Param("status") OrderStatus status);
}
\`\`\`

### Entity Mapping

**Entity**: Database table mapping.

**Example**:
\`\`\`java
@Entity
@Table(name = "orders")
public class Order {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String customerId;
    
    @Column(nullable = false, precision = 19, scale = 2)
    private BigDecimal amount;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OrderStatus status;
    
    @Column(nullable = false)
    private LocalDateTime createdAt;
    
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    
    // Relationships
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    private Customer customer;
    
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items = new ArrayList<>();
    
    // Getters and setters
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
\`\`\`

### Transactions

**Transactional**: Manage database transactions.

**Declarative transactions**:
\`\`\`java
@Service
@Transactional
public class OrderService {
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        // All operations in this method are transactional
        Order order = new Order(request);
        order = orderRepository.save(order);
        
        // Create order items
        for (OrderItemRequest itemRequest : request.getItems()) {
            OrderItem item = new OrderItem(itemRequest);
            item.setOrder(order);
            orderItemRepository.save(item);
        }
        
        // Update inventory
        inventoryService.updateInventory(request.getItems());
        
        return order;
    }
    
    @Transactional(readOnly = true)
    public Order findById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }
    
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void logOrderActivity(Long orderId, String activity) {
        // Runs in separate transaction
        OrderActivityLog log = new OrderActivityLog(orderId, activity);
        activityLogRepository.save(log);
    }
}
\`\`\`

**Transaction propagation**:
- **REQUIRED**: Join existing transaction (default)
- **REQUIRES_NEW**: Create new transaction
- **MANDATORY**: Must have existing transaction
- **SUPPORTS**: Use transaction if exists
- **NOT_SUPPORTED**: Suspend existing transaction
- **NEVER**: Run without transaction
- **NESTED**: Nested transaction

## 5. Spring Security

### Authentication

**Authentication**: Verify user identity.

**Security configuration**:
\`\`\`java
@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    private final UserDetailsService userDetailsService;
    private final JwtAuthenticationFilter jwtAuthFilter;
    
    public SecurityConfig(UserDetailsService userDetailsService,
                          JwtAuthenticationFilter jwtAuthFilter) {
        this.userDetailsService = userDetailsService;
        this.jwtAuthFilter = jwtAuthFilter;
    }
    
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated()
            )
            .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .and()
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
        
        return http.build();
    }
    
    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        return authProvider;
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
\`\`\`

### JWT Authentication

**JWT filter**:
\`\`\`java
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) throws ServletException, IOException {
        
        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String userEmail;
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }
        
        jwt = authHeader.substring(7);
        userEmail = jwtService.extractUsername(jwt);
        
        if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = this.userDetailsService.loadUserByUsername(userEmail);
            
            if (jwtService.isTokenValid(jwt, userDetails)) {
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                    userDetails, null, userDetails.getAuthorities()
                );
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }
        
        filterChain.doFilter(request, response);
    }
}
\`\`\`

### Authorization

**Method-level security**:
\`\`\`java
@Configuration
@EnableMethodSecurity
public class MethodSecurityConfig {
}

@Service
public class OrderService {
    
    @PreAuthorize("hasRole('ADMIN')")
    public Order updateOrderStatus(Long orderId, OrderStatus status) {
        // Only admin can update order status
        return orderRepository.updateStatus(orderId, status);
    }
    
    @PreAuthorize("hasRole('USER') and @orderService.isOwner(#orderId, authentication.name)")
    public Order cancelOrder(Long orderId, Authentication authentication) {
        // Users can cancel their own orders
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
        
        order.setStatus(OrderStatus.CANCELLED);
        return orderRepository.save(order);
    }
    
    @PostAuthorize("returnObject.customerId == authentication.name")
    public Order getOrder(Long orderId, Authentication authentication) {
        // PostAuthorize checks after method execution
        return orderRepository.findById(orderId)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }
}
\`\`\`

## 6. Spring Cloud

### Microservices with Spring Cloud

**Spring Cloud**: Tools for building distributed systems.

**Key components**:
- **Config Server**: Centralized configuration
- **Service Discovery**: Eureka, Consul
- **API Gateway**: Spring Cloud Gateway
- **Circuit Breaker**: Resilience4j
- **Load Balancer**: Spring Cloud LoadBalancer

### Config Server

**Configuration server**:
\`\`\`java
@SpringBootApplication
@EnableConfigServer
public class ConfigServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(ConfigServerApplication.class, args);
    }
}
\`\`\`

**Client configuration**:
\`\`\`yaml
# application.yml
spring:
  application:
    name: order-service
  cloud:
    config:
      uri: http://localhost:8888
      fail-fast: true
      retry:
        initial-interval: 1000
        max-attempts: 6
\`\`\`

### Service Discovery

**Eureka server**:
\`\`\`java
@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}
\`\`\`

**Eureka client**:
\`\`\`java
@SpringBootApplication
@EnableEurekaClient
public class OrderServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(OrderServiceApplication.class, args);
    }
}
\`\`\`

### API Gateway

**Gateway configuration**:
\`\`\`yaml
spring:
  cloud:
    gateway:
      routes:
        - id: order-service
          uri: lb://order-service
          predicates:
            - Path=/api/orders/**
          filters:
            - StripPrefix=1
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/api/users/**
          filters:
            - StripPrefix=1
\`\`\`

## 7. Testing

### Unit Testing

**JUnit 5 + Mockito**:
\`\`\`java
@ExtendWith(MockitoExtension.class)
class OrderServiceTest {
    
    @Mock
    private OrderRepository orderRepository;
    
    @Mock
    private PaymentService paymentService;
    
    @InjectMocks
    private OrderService orderService;
    
    @Test
    void createOrder_ShouldSaveOrderAndProcessPayment() {
        // Given
        OrderRequest request = new OrderRequest();
        request.setCustomerId("customer123");
        request.setAmount(new BigDecimal("100.00"));
        
        Order savedOrder = new Order();
        savedOrder.setId(1L);
        
        when(orderRepository.save(any(Order.class))).thenReturn(savedOrder);
        
        // When
        Order result = orderService.createOrder(request);
        
        // Then
        assertThat(result.getId()).isEqualTo(1L);
        verify(orderRepository).save(any(Order.class));
        verify(paymentService).processPayment(savedOrder);
    }
}
\`\`\`

### Integration Testing

**@SpringBootTest**:
\`\`\`java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@TestPropertySource(properties = {
    "spring.datasource.url=jdbc:h2:mem:testdb",
    "spring.jpa.hibernate.ddl-auto=create-drop"
})
class OrderControllerIntegrationTest {
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Test
    void createOrder_ShouldReturnCreatedOrder() {
        // Given
        OrderRequest request = new OrderRequest();
        request.setCustomerId("customer123");
        request.setAmount(new BigDecimal("100.00"));
        
        // When
        ResponseEntity<Order> response = restTemplate.postForEntity(
            "/api/orders", request, Order.class);
        
        // Then
        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.CREATED);
        assertThat(response.getBody().getCustomerId()).isEqualTo("customer123");
    }
}
\`\`\`

## 8. Best Practices

### Configuration

**Externalize configuration**:
\`\`\`yaml
# application.yml
spring:
  datasource:
    url: \${DB_URL:jdbc:h2:mem:testdb}
    username: \${DB_USERNAME:sa}
    password: \${DB_PASSWORD:}
  jpa:
    hibernate:
      ddl-auto: \${DDL_AUTO:validate}
    show-sql: \${SHOW_SQL:false}
\`\`\`

### Error Handling

**Global exception handling**:
- Centralized error handling
- Consistent error responses
- Proper HTTP status codes
- Logging of exceptions

### Performance

**Caching**:
\`\`\`java
@Service
public class OrderService {
    
    @Cacheable(value = "orders", key = "#id")
    public Order findById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }
    
    @CacheEvict(value = "orders", key = "#order.id")
    public Order updateOrder(Order order) {
        return orderRepository.save(order);
    }
}
\`\`\`

### Security

**Security best practices**:
- Use HTTPS everywhere
- Implement proper authentication
- Apply principle of least privilege
- Validate all inputs
- Log security events

## 9. Common Patterns

### Service Layer Pattern

**Service layer**: Business logic implementation.

\`\`\`java
@Service
@Transactional
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final PaymentService paymentService;
    private final InventoryService inventoryService;
    
    public OrderService(OrderRepository orderRepository,
                       PaymentService paymentService,
                       InventoryService inventoryService) {
        this.orderRepository = orderRepository;
        this.paymentService = paymentService;
        this.inventoryService = inventoryService;
    }
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        // Business logic
        validateOrderRequest(request);
        
        Order order = new Order(request);
        order = orderRepository.save(order);
        
        // Process payment
        paymentService.processPayment(order);
        
        // Update inventory
        inventoryService.updateInventory(request.getItems());
        
        return order;
    }
    
    private void validateOrderRequest(OrderRequest request) {
        if (request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Amount must be positive");
        }
    }
}
\`\`\`

### Repository Pattern

**Repository**: Data access abstraction.

\`\`\`java
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    // Custom query methods
    List<Order> findByCustomerId(String customerId);
    
    @Query("SELECT o FROM Order o WHERE o.customerId = :customerId AND o.status = :status")
    List<Order> findByCustomerAndStatus(@Param("customerId") String customerId, 
                                       @Param("status") OrderStatus status);
    
    // Custom implementation
    @Query(value = "SELECT * FROM orders WHERE status = ?1", nativeQuery = true)
    List<Order> findByStatusNative(String status);
}
\`\`\`

### Factory Pattern

**Factory**: Create objects without specifying exact class.

\`\`\`java
@Component
public class OrderFactory {
    
    private final PaymentService paymentService;
    private final InventoryService inventoryService;
    
    public OrderFactory(PaymentService paymentService,
                        InventoryService inventoryService) {
        this.paymentService = paymentService;
        this.inventoryService = inventoryService;
    }
    
    public Order createOrder(OrderType type, OrderRequest request) {
        switch (type) {
            case REGULAR:
                return createRegularOrder(request);
            case EXPRESS:
                return createExpressOrder(request);
            case BULK:
                return createBulkOrder(request);
            default:
                throw new IllegalArgumentException("Unknown order type: " + type);
        }
    }
    
    private Order createRegularOrder(OrderRequest request) {
        Order order = new Order(request);
        order.setDeliveryType(DeliveryType.STANDARD);
        return order;
    }
    
    private Order createExpressOrder(OrderRequest request) {
        Order order = new Order(request);
        order.setDeliveryType(DeliveryType.EXPRESS);
        order.setPriority(Priority.HIGH);
        return order;
    }
    
    private Order createBulkOrder(OrderRequest request) {
        Order order = new Order(request);
        order.setDeliveryType(DeliveryType.BULK);
        order.setPriority(Priority.LOW);
        return order;
    }
}
\`\`\`

## 10. Performance Optimization

### Database Optimization

**Connection pooling**:
\`\`\`yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      idle-timeout: 30000
      max-lifetime: 1800000
      connection-timeout: 30000
\`\`\`

**JPA optimization**:
\`\`\`java
@Entity
@Table(name = "orders")
@NamedQueries({
    @NamedQuery(name = "Order.findByCustomerId", 
               query = "SELECT o FROM Order o WHERE o.customerId = :customerId"),
    @NamedQuery(name = "Order.findByStatus", 
               query = "SELECT o FROM Order o WHERE o.status = :status")
})
public class Order {
    // Entity fields
}
\`\`\`

### Caching

**Redis caching**:
\`\`\`java
@Configuration
@EnableCaching
public class CacheConfig {
    
    @Bean
    public CacheManager cacheManager(RedisConnectionFactory redisConnectionFactory) {
        RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(10))
            .serializeKeysWith(RedisSerializationContext.SerializationPair.fromSerializer(new StringRedisSerializer()))
            .serializeValuesWith(RedisSerializationContext.SerializationPair.fromSerializer(new GenericJackson2JsonRedisSerializer()));
        
        return RedisCacheManager.builder(redisConnectionFactory)
            .cacheDefaults(config)
            .build();
    }
}
\`\`\`

## 11. Monitoring and Observability

### Spring Boot Actuator

**Actuator endpoints**:
\`\`\`yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      show-details: always
  metrics:
    export:
      prometheus:
        enabled: true
\`\`\`

### Custom Health Checks

\`\`\`java
@Component
public class DatabaseHealthIndicator implements HealthIndicator {
    
    private final OrderRepository orderRepository;
    
    public DatabaseHealthIndicator(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }
    
    @Override
    public Health health() {
        try {
            // Check database connectivity
            long count = orderRepository.count();
            return Health.up()
                .withDetail("database", "Available")
                .withDetail("recordCount", count)
                .build();
        } catch (Exception e) {
            return Health.down()
                .withDetail("database", "Unavailable")
                .withDetail("error", e.getMessage())
                .build();
        }
    }
}
\`\`\`

## 12. Microservices Architecture

### Service Communication

**Feign client**:
\`\`\`java
@FeignClient(name = "user-service", url = "\${user-service.url}")
public interface UserServiceClient {
    
    @GetMapping("/api/users/{id}")
    User getUser(@PathVariable("id") Long id);
    
    @PostMapping("/api/users")
    User createUser(@RequestBody UserRequest request);
}
\`\`\`

### Circuit Breaker

**Resilience4j**:
\`\`\`java
@Service
public class OrderService {
    
    private final UserServiceClient userServiceClient;
    
    public OrderService(UserServiceClient userServiceClient) {
        this.userServiceClient = userServiceClient;
    }
    
    @CircuitBreaker(name = "userService", fallbackMethod = "getUserFallback")
    public User getUser(Long userId) {
        return userServiceClient.getUser(userId);
    }
    
    public User getUserFallback(Long userId, Exception e) {
        log.error("Failed to get user {}: {}", userId, e.getMessage());
        return new User(userId, "Unknown", "unknown@example.com");
    }
}
\`\`\`

## 13. Real-World Examples

### E-commerce Order Service

**Complete service implementation**:
\`\`\`java
@Service
@Transactional
@Slf4j
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final PaymentService paymentService;
    private final InventoryService inventoryService;
    private final NotificationService notificationService;
    
    public OrderService(OrderRepository orderRepository,
                       OrderItemRepository orderItemRepository,
                       PaymentService paymentService,
                       InventoryService inventoryService,
                       NotificationService notificationService) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.paymentService = paymentService;
        this.inventoryService = inventoryService;
        this.notificationService = notificationService;
    }
    
    @Cacheable(value = "orders", key = "#id")
    public Order findById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found: " + id));
    }
    
    @Transactional
    @CacheEvict(value = "orders", allEntries = true)
    public Order createOrder(OrderRequest request) {
        log.info("Creating order for customer: {}", request.getCustomerId());
        
        // Validate request
        validateOrderRequest(request);
        
        // Check inventory
        inventoryService.checkAvailability(request.getItems());
        
        // Create order
        Order order = new Order(request);
        order.setStatus(OrderStatus.PENDING);
        order = orderRepository.save(order);
        
        // Create order items
        List<OrderItem> items = request.getItems().stream()
            .map(itemRequest -> {
                OrderItem item = new OrderItem(itemRequest);
                item.setOrder(order);
                return item;
            })
            .collect(Collectors.toList());
        
        orderItemRepository.saveAll(items);
        
        // Reserve inventory
        inventoryService.reserveInventory(request.getItems());
        
        // Process payment
        try {
            PaymentResult paymentResult = paymentService.processPayment(order);
            order.setPaymentId(paymentResult.getPaymentId());
            order.setStatus(OrderStatus.CONFIRMED);
            
            // Update inventory
            inventoryService.updateInventory(request.getItems());
            
            // Send notification
            notificationService.sendOrderConfirmation(order);
            
            log.info("Order created successfully: {}", order.getId());
            
        } catch (PaymentException e) {
            order.setStatus(OrderStatus.PAYMENT_FAILED);
            
            // Release inventory
            inventoryService.releaseInventory(request.getItems());
            
            log.error("Payment failed for order {}: {}", order.getId(), e.getMessage());
            
            throw new OrderCreationException("Payment failed", e);
        }
        
        return orderRepository.save(order);
    }
    
    @Transactional
    @CacheEvict(value = "orders", key = "#id")
    public Order cancelOrder(Long id) {
        Order order = findById(id);
        
        if (!order.canBeCancelled()) {
            throw new OrderCannotBeCancelledException("Order cannot be cancelled: " + id);
        }
        
        order.setStatus(OrderStatus.CANCELLED);
        
        // Refund payment
        if (order.getPaymentId() != null) {
            paymentService.refundPayment(order.getPaymentId());
        }
        
        // Release inventory
        List<OrderItem> items = orderItemRepository.findByOrderId(id);
        inventoryService.releaseInventory(items.stream()
            .map(item -> new InventoryRequest(item.getProductId(), item.getQuantity()))
            .collect(Collectors.toList()));
        
        // Send notification
        notificationService.sendOrderCancellation(order);
        
        log.info("Order cancelled: {}", id);
        
        return orderRepository.save(order);
    }
    
    private void validateOrderRequest(OrderRequest request) {
        if (request.getCustomerId() == null || request.getCustomerId().trim().isEmpty()) {
            throw new InvalidOrderException("Customer ID is required");
        }
        
        if (request.getItems() == null || request.getItems().isEmpty()) {
            throw new InvalidOrderException("Order must contain at least one item");
        }
        
        if (request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidOrderException("Order amount must be positive");
        }
    }
}
\`\`\`

## 14. Future Trends

### Spring Boot 3.0

**Key features**:
- **GraalVM Native Images**: Ahead-of-time compilation
- **Observability**: Built-in observability
- **Virtual Threads**: Project Loom integration
- **Native Metrics**: Micrometer integration

### Spring Framework 6.0

**Improvements**:
- **AOT compilation**: Ahead-of-time compilation
- **GraalVM support**: Native image compilation
- **Observability**: Built-in observability
- **Performance**: Optimized runtime

### Cloud Native

**Cloud native patterns**:
- **12-factor apps**: Cloud-native principles
- **Kubernetes**: Container orchestration
- **Service mesh**: Istio, Linkerd
- **Serverless**: Function as a service

## Summary

Spring provides a comprehensive framework for building enterprise Java applications. Understanding these concepts enables you to:

- Build robust web applications
- Implement secure authentication and authorization
- Manage data persistence effectively
- Create microservices architecture
- Test applications thoroughly

The key is to understand not just the APIs but the patterns and best practices that make Spring applications successful.

## 15. Advanced Architecture

### Spring Microservices Architecture

**Architecture principles**:
- **Single responsibility**: Each service has one purpose
- **API-first**: Design contracts first
- **Event-driven**: Async communication
- **Fault tolerance**: Handle failures gracefully

**Implementation patterns**:
- **Service discovery**: Eureka, Consul
- **API gateway**: Spring Cloud Gateway
- **Circuit breaker**: Resilience4j
- **Distributed tracing**: Sleuth, Zipkin

**Best practices**:
- **Domain boundaries**: Clear separation
- **Data ownership**: Service owns data
- **Idempotency**: Safe operations
- **Versioning**: API version management

### Distributed Transaction Management

**Transaction challenges**:
- **Multiple databases**: Cross-service transactions
- **Eventual consistency**: Accept delays
- **Compensation**: Rollback actions
- **Idempotency**: Safe retries

**Implementation patterns**:
- **Saga pattern**: Long-running transactions
- **Two-phase commit**: Traditional approach
- **Event sourcing**: Immutable events
- **CQRS**: Separate read/write models

**Best practices**:
- **Timeout handling**: Prevent deadlocks
- **Retry mechanisms**: Handle failures
- **Monitoring**: Track transaction health
- **Testing**: Validate scenarios

### Event-Driven Architecture with Spring

**Event patterns**:
- **Domain events**: Business events
- **Integration events**: System events
- **Event sourcing**: Event store
- **CQRS**: Command query separation

**Implementation tools**:
- **Spring Boot Events**: Application events
- **Kafka**: Message broker
- **RabbitMQ**: Message queue
- **Apache Pulsar**: Streaming platform

**Best practices**:
- **Event versioning**: Schema evolution
- **Idempotency**: Safe processing
- **Error handling**: Failed events
- **Monitoring**: Event tracking

## 16. Advanced Performance

### Spring Boot Performance Optimization

**Performance tuning**:
- **JVM tuning**: Heap size, GC settings
- **Connection pooling**: Database connections
- **Caching**: Multi-layer caching
- **Lazy loading**: On-demand initialization

**Configuration optimization**:
- **application.properties**: Optimal settings
- **Profile-specific**: Environment configs
- **External configuration**: Config server
- **Dynamic configuration**: Runtime updates

**Monitoring and profiling**:
- **Spring Boot Actuator**: Health checks
- **Micrometer**: Metrics collection
- **Profiler tools**: Performance analysis
- **APM tools**: Application monitoring

### Caching Implementation

**Caching strategies**:
- **Local caching**: In-memory cache
- **Distributed caching**: Redis, Memcached
- **Multi-level caching**: Layered approach
- **Cache warming**: Pre-load data

**Spring Cache abstraction**:
- **@Cacheable**: Cache results
- **@CacheEvict**: Remove entries
- **@CachePut**: Update cache
- **CacheManager**: Cache configuration

**Best practices**:
- **Cache keys**: Consistent naming
- **TTL management**: Time-to-live
- **Cache invalidation**: Smart updates
- **Monitoring**: Cache metrics

### Database Performance Optimization

**Database optimization**:
- **Connection pooling**: HikariCP
- **JPA tuning**: Query optimization
- **Batch processing**: Bulk operations
- **Database indexing**: Performance indexes

**JPA optimization**:
- **Fetch strategies**: Lazy vs eager
- **Query optimization**: JPQL, Criteria
- **Caching**: Second-level cache
- **Database-specific**: Optimizations

**Monitoring and tuning**:
- **Slow queries**: Identify bottlenecks
- **Connection pool metrics**: Monitor usage
- **Database statistics**: Performance data
- **Query plans**: Execution analysis

## 17. Advanced Security

### OAuth 2.0 Implementation

**OAuth 2.0 flows**:
- **Authorization code**: Web applications
- **Client credentials**: Service-to-service
- **Resource owner**: Mobile apps
- **Device code**: Limited input devices

**Spring Security OAuth2**:
- **Authorization server**: Spring Authorization Server
- **Resource server**: Protect APIs
- **Client registration**: OAuth2 clients
- **Token management**: JWT tokens

**Implementation patterns**:
- **JWT tokens**: Stateless authentication
- **Refresh tokens**: Token renewal
- **Scope management**: Access control
- **Token validation**: Security checks

### Multi-Tenant Security

**Multi-tenant patterns**:
- **Shared database**: Row-level security
- **Database per tenant**: Isolated data
- **Schema per tenant**: Shared instance
- **Hybrid approach**: Mixed strategy

**Security implementation**:
- **Tenant isolation**: Data separation
- **Authentication**: Tenant-specific
- **Authorization**: Role-based access
- **Audit logging**: Track access

**Best practices**:
- **Data encryption**: Protect sensitive data
- **Access control**: Least privilege
- **Compliance**: Regulatory requirements
- **Monitoring**: Security events

### Spring Microservices Security

**Security challenges**:
- **Service-to-service**: Authentication
- **API security**: Protect endpoints
- **Data encryption**: Protect data
- **Audit logging**: Track actions

**Implementation strategies**:
- **OAuth2**: Service authentication
- **JWT tokens**: Stateless auth
- **API gateway**: Security layer
- **Service mesh**: Security policies

**Best practices**:
- **Zero trust**: Verify everything
- **Encryption everywhere**: Protect data
- **Regular security audits**: Review policies
- **Security testing**: Validate security

## 18. Advanced Cloud

### Cloud Deployment Strategies

**Cloud platforms**:
- **AWS**: Elastic Beanstalk, ECS
- **Azure**: App Service, AKS
- **Google Cloud**: App Engine, GKE
- **Heroku**: Platform as a service

**Deployment patterns**:
- **Container deployment**: Docker, Kubernetes
- **Serverless**: AWS Lambda, Azure Functions
- **Platform as a service**: Managed platforms
- **Infrastructure as code**: Terraform, CloudFormation

**Best practices**:
- **Environment management**: Dev/staging/prod
- **Configuration management**: External config
- **Health checks**: Application monitoring
- **Scaling**: Auto-scaling policies

### Kubernetes Integration

**Kubernetes concepts**:
- **Pods**: Application instances
- **Services**: Network endpoints
- **Deployments**: Application updates
- **ConfigMaps**: Configuration data

**Spring Boot on Kubernetes**:
- **Docker images**: Containerize apps
- **Kubernetes manifests**: Deployment configs
- **Service discovery**: Kubernetes services
- **Health checks**: Readiness/liveness probes

**Implementation patterns**:
- **Microservices**: Service deployment
- **Load balancing**: Service traffic
- **Rolling updates**: Zero downtime
- **Auto-scaling**: Resource management

### Docker Integration

**Docker concepts**:
- **Images**: Application packages
- **Containers**: Running instances
- **Dockerfile**: Build instructions
- **Docker Compose**: Multi-container apps

**Spring Boot with Docker**:
- **Dockerfile**: Optimize images
- **Multi-stage builds**: Efficient images
- **Layer caching**: Build optimization
- **Base images**: Choose wisely

**Best practices**:
- **Small images**: Reduce attack surface
- **Security scanning**: Vulnerability checks
- **Environment variables**: Configuration
- **Health checks**: Application monitoring

## 19. Advanced Topics

### Reactive Programming with Spring

**Reactive concepts**:
- **Reactive streams**: Async data flow
- **Backpressure**: Flow control
- **Non-blocking**: Async processing
- **Event-driven**: Message passing

**Spring WebFlux**:
- **Reactive controllers**: Non-blocking endpoints
- **Reactive repositories**: Database access
- **WebClient**: Reactive HTTP client
- **R2DBC**: Reactive database access

**Implementation patterns**:
- **Mono**: Single item
- **Flux**: Multiple items
- **Operators**: Data transformation
- **Schedulers**: Thread management

### GraphQL Implementation

**GraphQL concepts**:
- **Schema**: Type definitions
- **Queries**: Data fetching
- **Mutations**: Data modification
- **Subscriptions**: Real-time updates

**Spring GraphQL**:
- **Schema definition**: GraphQL schema
- **Data fetchers**: Resolvers
- **Scalar types**: Custom types
- **Error handling**: GraphQL errors

**Best practices**:
- **Schema design**: Think in graphs
- **N+1 queries**: Avoid with DataLoader
- **Authorization**: Field-level security
- **Performance**: Query optimization

### WebSocket Implementation

**WebSocket concepts**:
- **WebSocket protocol**: Bidirectional communication
- **STOMP**: Messaging protocol
- **SockJS**: Fallback support
- **Message handling**: Event processing

**Spring WebSocket**:
- **@EnableWebSocket**: Enable support
- **WebSocketHandler**: Handle connections
- **@MessageMapping**: Handle messages
- **@SendTo**: Send responses

**Implementation patterns**:
- **Chat applications**: Real-time messaging
- **Notifications**: Push updates
- **Collaboration**: Real-time editing
- **Monitoring**: Live updates

## 20. Advanced Testing

### Spring Security Testing

**Security testing strategies**:
- **Mock authentication**: Test with users
- **Authorization testing**: Test permissions
- **Security configuration**: Test setup
- **Integration testing**: End-to-end security

**Testing tools**:
- **@WithMockUser**: Mock authentication
- **@WithUserDetails**: Custom user details
- **SecurityMockMvc**: Test security
- **TestSecurityContextHolder**: Manual setup

**Best practices**:
- **Test all security rules**: Comprehensive coverage
- **Test edge cases**: Boundary conditions
- **Test failure scenarios**: Error handling
- **Test performance**: Security overhead

### Spring Data Repository Testing

**Repository testing strategies**:
- **@DataJpaTest**: Slice testing
- **TestContainers**: Integration testing
- **In-memory databases**: H2, HSQLDB
- **Mock repositories**: Unit testing

**Testing approaches**:
- **Unit tests**: Repository logic
- **Integration tests**: Database interaction
- **Performance tests**: Query optimization
- **Migration tests**: Schema changes

**Best practices**:
- **Test data management**: Fixtures, builders
- **Test isolation**: Independent tests
- **Test coverage**: Comprehensive testing
- **Test performance**: Fast execution

### Spring MVC Controller Testing

**Controller testing strategies**:
- **@WebMvcTest**: Slice testing
- **MockMvc**: HTTP simulation
- **JSON testing**: Request/response
- **Form testing**: Form submission

**Testing scenarios**:
- **Happy path**: Normal operations
- **Error handling**: Exception scenarios
- **Validation**: Input validation
- **Authorization**: Access control

**Best practices**:
- **Test all endpoints**: Comprehensive coverage
- **Test request/response**: Data validation
- **Test error scenarios**: Exception handling
- **Test security**: Authentication/authorization

## 21. Advanced Monitoring

### Application Monitoring Implementation

**Monitoring strategies**:
- **Metrics collection**: Application metrics
- **Health checks**: Application health
- **Performance monitoring**: Response times
- **Error tracking**: Exception monitoring

**Monitoring tools**:
- **Spring Boot Actuator**: Built-in monitoring
- **Micrometer**: Metrics collection
- **Prometheus**: Metrics storage
- **Grafana**: Visualization

**Implementation patterns**:
- **Custom metrics**: Business metrics
- **Health indicators**: Custom health checks
- **Performance metrics**: Response times
- **Business metrics**: KPI tracking

### Spring Boot Actuator Usage

**Actuator endpoints**:
- **/health**: Application health
- **/metrics**: Application metrics
- **/info**: Application information
- **/env**: Environment properties

**Custom endpoints**:
- **@Endpoint**: Custom endpoints
- **@ReadOperation**: Read operations
- **@WriteOperation**: Write operations
- **@DeleteOperation**: Delete operations

**Best practices**:
- **Security**: Protect endpoints
- **Documentation**: Endpoint docs
- **Monitoring**: Track health
- **Alerting**: Automated notifications

### Custom Health Checks

**Health check concepts**:
- **Health indicators**: Component health
- **Status reporting**: Health status
- **Dependency checking**: External services
- **Custom metrics**: Business health

**Implementation patterns**:
- **HealthIndicator**: Custom checks
- **Composite health**: Multiple checks
- **Async health**: Non-blocking checks
- **Conditional health**: Environment-specific

**Best practices**:
- **Comprehensive checks**: All components
- **Fast execution**: Quick responses
- **Error handling**: Graceful failures
- **Documentation**: Check descriptions

## 22. Advanced Future Trends

### Spring Boot 3.0 Features

**New features**:
- **GraalVM native images**: Ahead-of-time compilation
- **Virtual threads**: Project Loom integration
- **Observability**: Built-in observability
- **Spring Framework 6**: Latest framework

**Performance improvements**:
- **Native image compilation**: Faster startup
- **Memory efficiency**: Reduced footprint
- **Startup time**: Quick initialization
- **Runtime performance**: Better performance

**Migration considerations**:
- **Java 17+**: Minimum Java version
- **Jakarta EE**: Namespace changes
- **Configuration updates**: Property changes
- **Dependency updates**: Library versions

### GraalVM Native Images Support

**Native image benefits**:
- **Fast startup**: Millisecond startup
- **Low memory**: Small footprint
- **Instant performance**: No warm-up
- **Container optimization**: Efficient containers

**Implementation strategies**:
- **Native build**: GraalVM compilation
- **Reflection configuration**: Runtime reflection
- **Resource configuration**: Resource handling
- **Testing**: Native image testing

**Challenges and solutions**:
- **Reflection**: Configure reflection
- **Resources**: Include resources
- **Dynamic features**: Limit dynamic code
- **Testing**: Comprehensive testing

### Spring Development Trends

**Emerging trends**:
- **Serverless**: Function as a service
- **Reactive programming**: Non-blocking
- **Cloud-native**: Designed for cloud
- **AI/ML integration**: Intelligent applications

**Technology evolution**:
- **Kubernetes**: Container orchestration
- **Docker**: Containerization
- **Microservices**: Service architecture
- **Event-driven**: Async communication

**Best practices**:
- **Cloud-native design**: Scalable applications
- **Observability**: Built-in monitoring
- **Security**: Default security
- **Performance**: Optimized performance

## 23. Advanced Troubleshooting

### Spring Application Debugging

**Debugging strategies**:
- **Logging**: Comprehensive logging
- **Debugging tools**: IDE debuggers
- **Profiling**: Performance analysis
- **Monitoring**: Real-time monitoring

**Common issues**:
- **Configuration problems**: Property issues
- **Bean creation**: Dependency injection
- **Database connectivity**: Connection issues
- **Performance bottlenecks**: Slow operations

**Debugging tools**:
- **Spring Boot DevTools**: Auto-restart
- **Spring Boot Actuator**: Application info
- **JProfiler**: Performance profiling
- **VisualVM**: JVM monitoring

### Spring Configuration Troubleshooting

**Configuration challenges**:
- **Property conflicts**: Overriding issues
- **Profile activation**: Environment selection
- **External configuration**: Loading issues
- **Bean creation**: Dependency problems

**Troubleshooting approaches**:
- **Configuration validation**: Validate settings
- **Profile testing**: Environment testing
- **Bean debugging**: Dependency analysis
- **Logging configuration**: Debug logging

**Best practices**:
- **Clear configuration**: Understandable settings
- **Environment separation**: Different configs
- **Validation**: Configuration validation
- **Documentation**: Configuration docs

### Spring Startup Issues

**Startup problems**:
- **Bean creation failures**: Dependency issues
- **Configuration errors**: Property problems
- **Database connectivity**: Connection issues
- **Port conflicts**: Port binding issues

**Troubleshooting methods**:
- **Startup logs**: Analyze logs
- **Configuration validation**: Check settings
- **Dependency analysis**: Check dependencies
- **Environment testing**: Test environment

**Resolution strategies**:
- **Fix configuration**: Correct properties
- **Resolve dependencies**: Fix conflicts
- **Check environment**: Verify setup
- **Monitor startup**: Track progress`,
    questions: [
      // Spring Core & IoC
      { id: "spring-1", text: "What is dependency injection?", difficulty: "easy" },
      { id: "spring-2", text: "What is Inversion of Control (IoC)?", difficulty: "easy" },
      { id: "spring-3", text: "What is the Spring bean lifecycle?", difficulty: "medium" },
      { id: "spring-4", text: "What are different types of dependency injection?", difficulty: "medium" },
      
      // Spring Boot
      { id: "spring-5", text: "What is Spring Boot?", difficulty: "easy" },
      { id: "spring-6", text: "How does Spring Boot auto-configuration work?", difficulty: "medium" },
      { id: "spring-7", text: "What are Spring Boot starters?", difficulty: "medium" },
      { id: "spring-8", text: "How do you create a Spring Boot application?", difficulty: "easy" },
      
      // Spring MVC
      { id: "spring-9", text: "What is Spring MVC?", difficulty: "easy" },
      { id: "spring-10", text: "How do you create REST controllers?", difficulty: "medium" },
      { id: "spring-11", text: "What are Spring MVC request mapping annotations?", difficulty: "medium" },
      { id: "spring-12", text: "How do you handle validation in Spring MVC?", difficulty: "medium" },
      { id: "spring-13", text: "How do you handle exceptions in Spring MVC?", difficulty: "medium" },
      
      // Spring Data
      { id: "spring-14", text: "What is Spring Data JPA?", difficulty: "easy" },
      { id: "spring-15", text: "How do you create Spring Data repositories?", difficulty: "medium" },
      { id: "spring-16", text: "How do you map entities with JPA?", difficulty: "medium" },
      { id: "spring-17", text: "How do you manage transactions in Spring?", difficulty: "medium" },
      
      // Spring Security
      { id: "spring-18", text: "How do you configure Spring Security?", difficulty: "medium" },
      { id: "spring-19", text: "How do you implement JWT authentication?", difficulty: "hard" },
      { id: "spring-20", text: "How do you implement method-level security?", difficulty: "hard" },
      
      // Spring Cloud
      { id: "spring-21", text: "What is Spring Cloud?", difficulty: "easy" },
      { id: "spring-22", text: "How do you implement a config server?", difficulty: "medium" },
      { id: "spring-23", text: "How do you implement service discovery?", difficulty: "medium" },
      { id: "spring-24", text: "How do you implement an API gateway?", difficulty: "hard" },
      
      // Testing
      { id: "spring-25", text: "How do you test Spring applications?", difficulty: "medium" },
      { id: "spring-26", text: "What is @SpringBootTest?", difficulty: "medium" },
      { id: "spring-27", text: "How do you mock dependencies in Spring tests?", difficulty: "medium" },
      
      // Best Practices
      { id: "spring-28", text: "What are Spring configuration best practices?", difficulty: "medium" },
      { id: "spring-29", text: "How do you handle errors in Spring applications?", difficulty: "medium" },
      { id: "spring-30", text: "How do you optimize Spring application performance?", difficulty: "hard" },
      
      // Patterns
      { id: "spring-31", text: "What is the service layer pattern?", difficulty: "medium" },
      { id: "spring-32", text: "What is the repository pattern?", difficulty: "medium" },
      { id: "spring-33", text: "How do you implement the factory pattern in Spring?", difficulty: "hard" },
      
      // Advanced - Architecture
      { id: "spring-34", text: "How would you design a Spring microservices architecture?", difficulty: "hard" },
      { id: "spring-35", text: "How do you handle distributed transactions in Spring?", difficulty: "hard" },
      { id: "spring-36", text: "How do you implement event-driven architecture with Spring?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "spring-37", text: "How do you optimize Spring Boot performance?", difficulty: "hard" },
      { id: "spring-38", text: "How do you implement caching in Spring?", difficulty: "hard" },
      { id: "spring-39", text: "How do you optimize database performance in Spring?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "spring-40", text: "How do you implement OAuth 2.0 with Spring Security?", difficulty: "hard" },
      { id: "spring-41", text: "How do you implement multi-tenant security?", difficulty: "hard" },
      { id: "spring-42", text: "How do you secure Spring microservices?", difficulty: "hard" },
      
      // Advanced - Cloud
      { id: "spring-43", text: "How do you deploy Spring applications to the cloud?", difficulty: "hard" },
      { id: "spring-44", text: "How do you implement Spring with Kubernetes?", difficulty: "hard" },
      { id: "spring-45", text: "How do you implement Spring Boot with Docker?", difficulty: "hard" },
      
      // Advanced - Advanced Topics
      { id: "spring-46", text: "How do you implement reactive programming with Spring?", difficulty: "hard" },
      { id: "spring-47", text: "How do you implement GraphQL with Spring?", difficulty: "hard" },
      { id: "spring-48", text: "How do you implement WebSockets with Spring?", difficulty: "hard" },
      
      // Advanced - Testing
      { id: "spring-49", text: "How do you test Spring Security?", difficulty: "hard" },
      { id: "spring-50", text: "How do you test Spring Data repositories?", difficulty: "hard" },
      { id: "spring-51", text: "How do you test Spring MVC controllers?", difficulty: "hard" },
      
      // Advanced - Monitoring
      { id: "spring-52", text: "How do you implement monitoring in Spring applications?", difficulty: "hard" },
      { id: "spring-53", text: "How do you use Spring Boot Actuator?", difficulty: "medium" },
      { id: "spring-54", text: "How do you implement custom health checks?", difficulty: "hard" },
      
      // Advanced - Future Trends
      { id: "spring-55", text: "What are the new features in Spring Boot 3.0?", difficulty: "medium" },
      { id: "spring-56", text: "How does Spring support GraalVM native images?", difficulty: "hard" },
      { id: "spring-57", text: "What are the trends in Spring development?", difficulty: "medium" },
      
      // Advanced - Troubleshooting
      { id: "spring-58", text: "How do you debug Spring applications?", difficulty: "medium" },
      { id: "spring-59", text: "How do you troubleshoot Spring configuration issues?", difficulty: "hard" },
      { id: "spring-60", text: "How do you handle Spring application startup issues?", difficulty: "hard" }
    ]
  };
