import { Section } from '../types';

export const architectureSection: Section = {
    id: "architecture",
    title: "Architecture / System Design",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Designing scalable, maintainable systems with senior-level architectural thinking.",
    topics: [
      "System design fundamentals", "Scalability patterns", "Microservices", "API design",
      "Database design", "Caching strategies", "Load balancing", "Message queues",
      "Event-driven architecture", "CQRS", "Event sourcing", "Distributed systems",
      "Security architecture", "Performance optimization", "Monitoring", "Observability",
      "Trade-offs", "Technical debt", "Architecture patterns", "System evolution"
    ],
    content: `# Architecture / System Design

## 1. System Design Fundamentals

### What is System Design?

**System design**: Process of defining architecture, components, and interfaces for a system.

**Goals**:
- Meet functional requirements
- Handle non-functional requirements
- Support scalability and maintainability
- Balance trade-offs

### Key Components

**Essential elements**:
- **Load balancer**: Distribute traffic
- **Web servers**: Handle requests
- **Application servers**: Business logic
- **Database**: Data persistence
- **Cache**: Performance optimization
- **Message queue**: Asynchronous processing

### Design Process

**Steps**:
1. **Requirements**: Understand needs and constraints
2. **High-level design**: Major components and interactions
3. **Detailed design**: APIs, data models, algorithms
4. **Scalability**: Handle growth
5. **Bottlenecks**: Identify and address limitations

## 2. Scalability Patterns

### Vertical vs Horizontal Scaling

**Vertical scaling**:
- Increase resources of single machine
- Simpler to implement
- Single point of failure
- Limited by hardware

**Horizontal scaling**:
- Add more machines
- Better fault tolerance
- More complex coordination
- Virtually unlimited scaling

### Load Balancing

**Algorithms**:
- **Round robin**: Sequential distribution
- **Least connections**: Route to least busy
- **IP hash**: Consistent routing
- **Weighted**: Based on capacity

**Types**:
- **L4**: Transport layer (IP, port)
- **L7**: Application layer (HTTP, URLs)

### Database Scaling

**Read replicas**:
- Master for writes
- Multiple slaves for reads
- Eventual consistency
- Simple to implement

**Sharding**:
- Distribute data across servers
- Partition by key
- Complex queries
- High scalability

## 3. Microservices

### What are Microservices?

**Microservices**: Architectural style with small, independent services.

**Characteristics**:
- Single responsibility
- Independent deployment
- Own data store
- Communicate via APIs

### Benefits

**Advantages**:
- **Scalability**: Scale individual services
- **Technology diversity**: Use best tools for each service
- **Fault isolation**: Failure doesn't affect entire system
- **Team autonomy**: Independent teams

### Challenges

**Drawbacks**:
- **Complexity**: More moving parts
- **Network latency**: Service communication
- **Data consistency**: Distributed transactions
- **Operational overhead**: More services to manage

### When to Use

**Good for**:
- Large, complex applications
- Multiple teams working independently
- Different scaling requirements
- Technology diversity needed

**Avoid for**:
- Simple applications
- Small teams
- Strong consistency requirements
- Limited resources

## 4. API Design

### RESTful APIs

**Principles**:
- **Resources**: Nouns, not verbs
- **HTTP methods**: GET, POST, PUT, DELETE
- **Status codes**: Proper HTTP status
- **Stateless**: No session state

**Example**:
\`\`\`http
GET /users/123
POST /users
PUT /users/123
DELETE /users/123
\`\`\`

### GraphQL

**Benefits**:
- **Single endpoint**: One URL for all operations
- **Flexible queries**: Request only needed data
- **Strong typing**: Schema validation
- **Real-time**: Subscriptions

**Trade-offs**:
- More complex setup
- Caching challenges
- Query complexity
- N+1 problems

### API Design Best Practices

**Guidelines**:
1. **Versioning**: Use URL versioning (/v1/users)
2. **Pagination**: Limit response size
3. **Error handling**: Consistent error format
4. **Documentation**: Clear API specs
5. **Security**: Authentication and authorization

## 5. Database Design

### SQL vs NoSQL

**SQL (Relational)**:
- Structured data
- ACID transactions
- Complex queries
- Strong consistency

**NoSQL (Non-relational)**:
- Flexible schema
- Horizontal scaling
- Simple queries
- Eventual consistency

### Database Patterns

**Database per service**:
- Each microservice owns its data
- No shared databases
- Clear boundaries
- Data duplication

**CQRS (Command Query Responsibility Segregation)**:
- Separate models for reads and writes
- Optimized for each use case
- Complex implementation
- Eventual consistency

### Data Modeling

**Normalization**:
- Reduce redundancy
- Data integrity
- Complex joins
- Write performance

**Denormalization**:
- Faster reads
- Simpler queries
- Data duplication
- Update complexity

## 6. Caching Strategies

### Cache Types

**In-memory cache**:
- Fast access
- Limited size
- Single server
- Redis, Memcached

**Distributed cache**:
- Multiple servers
- Shared cache
- Network latency
- Redis Cluster

**CDN cache**:
- Geographic distribution
- Static content
- Edge locations
- Cloudflare, AWS CloudFront

### Cache Patterns

**Cache-aside**:
- Application manages cache
- Check cache first
- Load from DB on miss
- Update cache on write

**Write-through**:
- Write to cache and DB
- Synchronous operation
- Always consistent
- Slower writes

**Write-behind**:
- Write to cache only
- Async DB write
- Faster writes
- Risk of data loss

### Cache Invalidation

**Strategies**:
- **TTL**: Time-based expiration
- **Write-through**: Update on write
- **Manual**: Explicit invalidation
- **Event-driven**: Automatic invalidation

## 7. Message Queues

### Why Use Message Queues?

**Benefits**:
- **Decoupling**: Services don't need to know about each other
- **Asynchronous**: Non-blocking operations
- **Reliability**: Guaranteed delivery
- **Load leveling**: Smooth traffic spikes

### Queue Types

**Point-to-point**:
- One producer, one consumer
- Guaranteed delivery
- Message ordering
- RabbitMQ, SQS

**Publish-subscribe**:
- One producer, multiple consumers
- Fan-out pattern
- Loose coupling
- Kafka, SNS

### Message Patterns

**Request-response**:
- Synchronous over async
- Correlation IDs
- Reply queues
- Complex coordination

**Event streaming**:
- Immutable events
- Event sourcing
- Replay capability
- Kafka, Kinesis

## 8. Event-Driven Architecture

### What is Event-Driven Architecture?

**EDA**: Systems communicate through events.

**Components**:
- **Event producers**: Generate events
- **Event consumers**: Process events
- **Event bus**: Transport events
- **Event store**: Persist events

### Benefits

**Advantages**:
- **Loose coupling**: Services don't directly call each other
- **Scalability**: Process events independently
- **Flexibility**: Add consumers without changing producers
- **Resilience**: Continue processing if some consumers fail

### Challenges

**Complexity**:
- Event ordering
- Debugging
- Testing
- Monitoring

**Consistency**:
- Eventual consistency
- Duplicate events
- Lost events
- Schema evolution

## 9. CQRS and Event Sourcing

### CQRS

**Command Query Responsibility Segregation**:
- Separate models for reads and writes
- Optimized for each use case
- Different databases
- Complex implementation

**When to use**:
- Read/write patterns differ
- High read/write ratio
- Complex business logic
- Multiple data sources

### Event Sourcing

**Event sourcing**: Store all changes as events.

**Benefits**:
- Complete audit trail
- Time travel debugging
- Event replay
- Business insights

**Challenges**:
- Storage requirements
- Schema evolution
- Query complexity
- Learning curve

## 10. Distributed Systems

### CAP Theorem

**CAP**: Can only have 2 of 3:
- **Consistency**: All nodes see same data
- **Availability**: System always responds
- **Partition tolerance**: Handle network splits

**Trade-offs**:
- **CP**: Consistency + Availability (no partitions)
- **AP**: Availability + Partition tolerance
- **CP**: Consistency + Partition tolerance

### Consistency Models

**Strong consistency**:
- All nodes see same data
- Higher latency
- Lower availability
- Traditional databases

**Eventual consistency**:
- Nodes converge over time
- Lower latency
- Higher availability
- NoSQL databases

### Distributed Transactions

**Two-phase commit**:
- Prepare phase
- Commit phase
- Blocking coordinator
- Performance issues

**Saga pattern**:
- Sequence of local transactions
- Compensation actions
- Non-blocking
- Complex coordination

## 11. Security Architecture

### Security Layers

**Defense in depth**:
- **Network**: Firewalls, DDoS protection
- **Application**: Authentication, authorization
- **Data**: Encryption at rest and in transit
- **Infrastructure**: Hardening, monitoring

### Authentication vs Authorization

**Authentication**: Who you are
- Passwords, tokens, biometrics
- Multi-factor authentication
- Single sign-on
- OAuth 2.0, OpenID Connect

**Authorization**: What you can do
- Role-based access control
- Attribute-based access control
- Permission models
- API gateways

### Security Best Practices

**Guidelines**:
1. **Principle of least privilege**: Minimum access needed
2. **Zero trust**: Verify everything
3. **Encryption**: Protect data everywhere
4. **Monitoring**: Detect and respond to threats
5. **Regular updates**: Patch vulnerabilities

## 12. Performance Optimization

### Performance Metrics

**Key indicators**:
- **Latency**: Response time
- **Throughput**: Requests per second
- **Error rate**: Failed requests
- **Availability**: Uptime percentage

### Optimization Strategies

**Frontend**:
- **Caching**: Browser, CDN, edge
- **Compression**: Gzip, Brotli
- **Minification**: CSS, JS, HTML
- **Lazy loading**: Load on demand

**Backend**:
- **Database optimization**: Indexes, queries
- **Connection pooling**: Reuse connections
- **Async processing**: Non-blocking operations
- **Load balancing**: Distribute load

### Monitoring and Profiling

**Tools**:
- **APM**: Application performance monitoring
- **Profiling**: Identify bottlenecks
- **Logging**: Track issues
- **Metrics**: Quantitative analysis

## 13. Monitoring and Observability

### Three Pillars of Observability

**Logs**:
- Structured logging
- Correlation IDs
- Log aggregation
- Analysis tools

**Metrics**:
- System metrics
- Business metrics
- Custom metrics
- Time series data

**Tracing**:
- Distributed tracing
- Request flow
- Performance analysis
- Service dependencies

### Monitoring Strategy

**Implementation**:
1. **Define requirements**: What to monitor
2. **Choose tools**: Monitoring stack
3. **Instrument code**: Add telemetry
4. **Set alerts**: Automated notifications
5. **Review and refine**: Continuous improvement

### Alerting

**Best practices**:
- **Meaningful alerts**: Actionable information
- **Severity levels**: Critical, warning, info
- **Escalation**: Tiered response
- **Documentation**: Runbooks, procedures

## 14. Architecture Patterns

### Common Patterns

**Microkernel**:
- Core system + plug-ins
- Extensible architecture
- Clear boundaries
- Operating systems

**Event-driven**:
- Loose coupling
- Asynchronous communication
- Scalable processing
- Message queues

**Layered architecture**:
- Presentation layer
- Business logic layer
- Data access layer
- Database layer

### Pattern Selection

**Considerations**:
- **Requirements**: Functional and non-functional
- **Team size**: Small vs large teams
- **Complexity**: Simple vs complex systems
- **Constraints**: Time, budget, resources

### Anti-patterns

**Common mistakes**:
- **Big ball of mud**: No structure
- **Golden hammer**: One solution for everything
- **Premature optimization**: Optimize too early
- **Analysis paralysis**: Over-engineering

## 15. System Evolution

### Managing Technical Debt

**Strategies**:
- **Regular refactoring**: Continuous improvement
- **Architecture review**: Periodic assessment
- **Documentation**: Capture decisions
- **Knowledge sharing**: Team understanding

### Migration Strategies

**Approaches**:
- **Big bang**: Complete replacement
- **Strangler fig**: Gradual replacement
- **Parallel run**: Old and new together
- **Phased rollout**: Incremental deployment

### Architecture Governance

**Practices**:
- **Design reviews**: Peer evaluation
- **Standards**: Consistent patterns
- **Principles**: Guiding rules
- **Training**: Team education

## 16. Trade-offs

### Common Trade-offs

**Performance vs maintainability**:
- Optimized code vs readable code
- Caching vs complexity
- Denormalization vs normalization

**Consistency vs availability**:
- Strong consistency vs lower latency
- Immediate updates vs eventual consistency
- Distributed transactions vs local operations

**Cost vs quality**:
- Development speed vs code quality
- Infrastructure costs vs performance
- Team size vs productivity

### Decision Making

**Framework**:
1. **Identify options**: List alternatives
2. **Evaluate criteria**: Define requirements
3. **Assess trade-offs**: Compare options
4. **Make decision**: Choose best fit
5. **Document**: Record rationale

### Communicating Decisions

**ADR (Architecture Decision Records)**:
- **Context**: Problem statement
- **Options**: Alternatives considered
- **Decision**: Chosen solution
- **Consequences**: Results and trade-offs

## 17. Real-World Examples

### E-commerce Platform

**Requirements**:
- High availability
- Scalable catalog
- Fast checkout
- Inventory management

**Architecture**:
- **Frontend**: React/Next.js
- **API**: GraphQL gateway
- **Services**: Product, Order, User, Payment
- **Database**: PostgreSQL + Redis
- **Queue**: RabbitMQ
- **Cache**: Redis + CDN

### Social Media Platform

**Requirements**:
- Real-time updates
- High write volume
- Graph queries
- Media storage

**Architecture**:
- **Frontend**: Mobile apps + web
- **API**: REST + WebSocket
- **Services**: User, Post, Feed, Media
- **Database**: NoSQL + Graph database
- **Queue**: Kafka
- **Storage**: Object storage

### IoT Platform

**Requirements**:
- High device volume
- Real-time processing
- Time-series data
- Device management

**Architecture**:
- **Ingestion**: MQTT brokers
- **Processing**: Stream processing
- **Storage**: Time-series database
- **Analytics**: Real-time dashboards
- **Alerting**: Event-driven notifications

## 18. Best Practices

### Design Principles

**SOLID**:
- **S**ingle responsibility
- **O**pen/closed
- **L**iskov substitution
- **I**nterface segregation
- **D**ependency inversion

**DRY**: Don't repeat yourself
**KISS**: Keep it simple, stupid
**YAGNI**: You aren't gonna need it

### Code Organization

**Structure**:
- **Layered**: Clear separation of concerns
- **Modular**: Independent components
- **Testable**: Easy to unit test
- **Documented**: Clear documentation

### Team Practices

**Collaboration**:
- **Code reviews**: Peer feedback
- **Pair programming**: Knowledge sharing
- **Documentation**: Living documentation
- **Knowledge sharing**: Regular sessions

## 19. Common Pitfalls

### Architecture Mistakes

**Common errors**:
- **Over-engineering**: Too complex
- **Under-engineering**: Too simple
- **Technology focus**: Solution before problem
- **No documentation**: Lost knowledge

### How to Avoid

**Prevention**:
- **Start simple**: Add complexity as needed
- **Focus on problems**: Not solutions
- **Regular reviews**: Catch issues early
- **Measure everything**: Data-driven decisions

### Recovery

**When things go wrong**:
- **Identify root cause**: Don't treat symptoms
- **Incremental fixes**: Small, safe changes
- **Monitor closely**: Watch for regressions
- **Learn from mistakes**: Document and share

## 20. Future Trends

### Emerging Technologies

**Serverless**:
- Function as a service
- Event-driven
- Auto-scaling
- Pay-per-use

**Edge computing**:
- Distributed processing
- Low latency
- Local processing
- 5G networks

**AI/ML integration**:
- Intelligent systems
- Automated optimization
- Predictive scaling
- Natural language interfaces

### Architecture Evolution

**Trends**:
- **Microservices to serverless**: Even finer granularity
- **Monolith revival**: Simpler deployment
- **Event-driven**: Default communication
- **Multi-cloud**: Avoid vendor lock-in

### Skills Development

**Keep learning**:
- **New technologies**: Stay current
- **Patterns**: Understand trade-offs
- **Business context**: Align with goals
- **Communication**: Explain complex concepts

## 16. Advanced System Design

### Large-Scale System Design

**Million-user system design**:
- **Load estimation**: 1M users = 100K concurrent
- **Traffic patterns**: Peak vs average load
- **Geographic distribution**: Global user base
- **Growth planning**: Scalable from day one

**Key components**:
- **CDN**: Static content delivery
- **Load balancers**: Traffic distribution
- **Web servers**: Application logic
- **Database**: Data persistence
- **Cache**: Performance optimization
- **Message queue**: Async processing

**Design considerations**:
- **High availability**: No single point of failure
- **Scalability**: Handle growth
- **Performance**: Fast response times
- **Security**: Protect user data
- **Cost efficiency**: Optimize resources

### URL Shortener Design

**Requirements analysis**:
- **Short URLs**: Generate unique short codes
- **Redirection**: Fast URL lookup
- **Custom URLs**: User-defined aliases
- **Analytics**: Click tracking
- **Expiration**: Time-based URL validity

**System components**:
- **URL generation**: Hash or base62 encoding
- **Database**: URL mapping storage
- **Cache**: Frequently accessed URLs
- **Analytics**: Click tracking system
- **API**: URL creation and retrieval

**Technical challenges**:
- **Collision handling**: Duplicate short codes
- **Scalability**: High redirection volume
- **Analytics processing**: Large click data
- **Security**: Malicious URL detection

### Messaging System Design

**WhatsApp-like system requirements**:
- **Real-time messaging**: Instant delivery
- **Group chats**: Multi-user conversations
- **Media sharing**: Images, videos, documents
- **Presence status**: Online/offline indicators
- **Message synchronization**: Cross-device sync

**Architecture components**:
- **Connection manager**: WebSocket handling
- **Message router**: Delivery coordination
- **Presence service**: Status management
- **Media storage**: File handling
- **Push notification**: Offline alerts

**Scalability considerations**:
- **Sharding**: User-based data distribution
- **Message queuing**: Reliable delivery
- **Caching**: Frequently accessed data
- **Load balancing**: Connection distribution

## 17. Advanced Scalability

### Database Sharding

**Sharding strategies**:
- **Horizontal partitioning**: Split by key ranges
- **Vertical partitioning**: Split by feature
- **Hash-based sharding**: Consistent hashing
- **Directory-based sharding**: Lookup service

**Implementation considerations**:
- **Shard key selection**: Even distribution
- **Cross-shard queries**: Join operations
- **Rebalancing**: Data redistribution
- **Failover handling**: Shard failures

**Challenges**:
- **Complex queries**: Cross-shard operations
- **Data consistency**: Maintaining integrity
- **Operational overhead**: Multiple databases
- **Monitoring**: Shard performance tracking

### Distributed Caching

**Caching architecture**:
- **Client-side caching**: Browser storage
- **Edge caching**: CDN locations
- **Application caching**: In-memory storage
- **Database caching**: Query results

**Distributed cache patterns**:
- **Cache aside**: Application-managed
- **Write-through**: Immediate cache update
- **Write-behind**: Async cache update
- **Refresh-ahead**: Proactive cache loading

**Implementation strategies**:
- **Consistent hashing**: Even distribution
- **Replication**: Data redundancy
- **Eviction policies**: Cache management
- **Monitoring**: Cache performance

### Global Distribution

**Multi-region architecture**:
- **Data locality**: Close to users
- **Latency optimization**: Fast response
- **Disaster recovery**: Region failover
- **Compliance**: Data sovereignty

**Data synchronization**:
- **Eventual consistency**: Acceptable delays
- **Conflict resolution**: Concurrent updates
- **Replication lag**: Sync delays
- **Network partitioning**: Connectivity issues

**Implementation challenges**:
- **Data consistency**: Maintaining sync
- **Network latency**: Cross-region delays
- **Operational complexity**: Multiple regions
- **Cost optimization**: Resource usage

## 18. Advanced Performance

### Database Performance

**Optimization techniques**:
- **Indexing**: Query performance
- **Query optimization**: Execution plans
- **Connection pooling**: Resource management
- **Read replicas**: Load distribution

**Performance monitoring**:
- **Query analysis**: Slow query detection
- **Resource usage**: CPU, memory, I/O
- **Connection metrics**: Pool utilization
- **Cache hit rates**: Effectiveness measurement

**Scaling strategies**:
- **Vertical scaling**: More powerful hardware
- **Horizontal scaling**: Multiple instances
- **Read scaling**: Replica distribution
- **Write scaling**: Partitioning strategies

### Real-time Analytics

**Stream processing**:
- **Event streaming**: Real-time data flow
- **Window operations**: Time-based analysis
- **Aggregation**: Real-time calculations
- **Alerting**: Threshold notifications

**Architecture components**:
- **Message brokers**: Event distribution
- **Stream processors**: Data transformation
- **Storage systems**: Time-series data
- **Visualization**: Real-time dashboards

**Implementation considerations**:
- **Throughput**: High volume processing
- **Latency**: Real-time requirements
- **Fault tolerance**: System reliability
- **Scalability**: Growth handling

### High-Throughput Processing

**Processing patterns**:
- **Batch processing**: Group operations
- **Stream processing**: Real-time handling
- **Micro-batching**: Hybrid approach
- **Parallel processing**: Concurrent execution

**Optimization strategies**:
- **Data partitioning**: Parallel processing
- **Load balancing**: Work distribution
- **Caching**: Frequent data access
- **Connection pooling**: Resource reuse

**Performance metrics**:
- **Throughput**: Operations per second
- **Latency**: Response time
- **Resource utilization**: System efficiency
- **Error rates**: System reliability

## 19. Advanced Security

### Secure Payment System

**Security requirements**:
- **PCI DSS compliance**: Payment industry standards
- **Data encryption**: Sensitive information protection
- **Access control**: User authentication
- **Audit logging**: Transaction tracking

**System components**:
- **Payment gateway**: Transaction processing
- **Tokenization**: Card data protection
- **Fraud detection**: Risk assessment
- **Compliance monitoring**: Regulatory adherence

**Security measures**:
- **Encryption at rest**: Database protection
- **Encryption in transit**: Network security
- **Multi-factor authentication**: User verification
- **Regular security audits**: Vulnerability assessment

**Implementation considerations**:
- **Risk assessment**: Threat analysis
- **Security testing**: Penetration testing
- **Compliance verification**: Standard adherence
- **Incident response**: Security breach handling`,
    questions: [
      // System Design Fundamentals
      { id: "arch-1", text: "What is system design?", difficulty: "easy" },
      { id: "arch-2", text: "What are the key components of a system?", difficulty: "medium" },
      { id: "arch-3", text: "What is the system design process?", difficulty: "medium" },
      
      // Scalability
      { id: "arch-4", text: "What is the difference between vertical and horizontal scaling?", difficulty: "easy" },
      { id: "arch-5", text: "How does load balancing work?", difficulty: "medium" },
      { id: "arch-6", text: "How do you scale databases?", difficulty: "hard" },
      
      // Microservices
      { id: "arch-7", text: "What are microservices?", difficulty: "easy" },
      { id: "arch-8", text: "What are the benefits and challenges of microservices?", difficulty: "medium" },
      { id: "arch-9", text: "When should you use microservices?", difficulty: "hard" },
      
      // API Design
      { id: "arch-10", text: "What are the principles of RESTful API design?", difficulty: "medium" },
      { id: "arch-11", text: "What is GraphQL and when would you use it?", difficulty: "medium" },
      { id: "arch-12", text: "What are API design best practices?", difficulty: "medium" },
      
      // Database Design
      { id: "arch-13", text: "When would you use SQL vs NoSQL?", difficulty: "medium" },
      { id: "arch-14", text: "What is the database per service pattern?", difficulty: "medium" },
      { id: "arch-15", text: "What is CQRS?", difficulty: "hard" },
      
      // Caching
      { id: "arch-16", text: "What are different types of caches?", difficulty: "easy" },
      { id: "arch-17", text: "What are cache-aside, write-through, and write-behind patterns?", difficulty: "medium" },
      { id: "arch-18", text: "How do you handle cache invalidation?", difficulty: "hard" },
      
      // Message Queues
      { id: "arch-19", text: "Why use message queues?", difficulty: "easy" },
      { id: "arch-20", text: "What is the difference between point-to-point and publish-subscribe?", difficulty: "medium" },
      { id: "arch-21", text: "What are common message patterns?", difficulty: "medium" },
      
      // Event-Driven Architecture
      { id: "arch-22", text: "What is event-driven architecture?", difficulty: "easy" },
      { id: "arch-23", text: "What are the benefits and challenges of EDA?", difficulty: "medium" },
      { id: "arch-24", text: "What is the difference between CQRS and event sourcing?", difficulty: "hard" },
      
      // Distributed Systems
      { id: "arch-25", text: "What is the CAP theorem?", difficulty: "medium" },
      { id: "arch-26", text: "What is the difference between strong and eventual consistency?", difficulty: "medium" },
      { id: "arch-27", text: "What are distributed transactions?", difficulty: "hard" },
      
      // Security
      { id: "arch-28", text: "What are the layers of security architecture?", difficulty: "medium" },
      { id: "arch-29", text: "What is the difference between authentication and authorization?", difficulty: "easy" },
      { id: "arch-30", text: "What are security best practices?", difficulty: "medium" },
      
      // Performance
      { id: "arch-31", text: "What are key performance metrics?", difficulty: "easy" },
      { id: "arch-32", text: "How do you optimize frontend and backend performance?", difficulty: "medium" },
      { id: "arch-33", text: "What tools do you use for monitoring and profiling?", difficulty: "medium" },
      
      // Monitoring
      { id: "arch-34", text: "What are the three pillars of observability?", difficulty: "medium" },
      { id: "arch-35", text: "How do you implement a monitoring strategy?", difficulty: "medium" },
      { id: "arch-36", text: "What are alerting best practices?", difficulty: "medium" },
      
      // Architecture Patterns
      { id: "arch-37", text: "What are common architecture patterns?", difficulty: "medium" },
      { id: "arch-38", text: "How do you select the right architecture pattern?", difficulty: "hard" },
      { id: "arch-39", text: "What are architecture anti-patterns?", difficulty: "medium" },
      
      // System Evolution
      { id: "arch-40", text: "How do you manage technical debt?", difficulty: "medium" },
      { id: "arch-41", text: "What are different migration strategies?", difficulty: "hard" },
      { id: "arch-42", text: "What is architecture governance?", difficulty: "medium" },
      
      // Trade-offs
      { id: "arch-43", text: "What are common architecture trade-offs?", difficulty: "medium" },
      { id: "arch-44", text: "How do you make architecture decisions?", difficulty: "hard" },
      { id: "arch-45", text: "What are ADRs?", difficulty: "medium" },
      
      // Best Practices
      { id: "arch-46", text: "What are SOLID principles?", difficulty: "medium" },
      { id: "arch-47", text: "How should you organize code?", difficulty: "medium" },
      { id: "arch-48", text: "What are good team practices?", difficulty: "medium" },
      
      // Common Pitfalls
      { id: "arch-49", text: "What are common architecture mistakes?", difficulty: "medium" },
      { id: "arch-50", text: "How do you avoid architecture pitfalls?", difficulty: "hard" },
      
      // Advanced - Design
      { id: "arch-51", text: "How would you design a system for 1 million users?", difficulty: "hard" },
      { id: "arch-52", text: "How would you design a URL shortener?", difficulty: "hard" },
      { id: "arch-53", text: "How would you design a messaging system like WhatsApp?", difficulty: "hard" },
      
      // Advanced - Scalability
      { id: "arch-54", text: "How would you handle database sharding?", difficulty: "hard" },
      { id: "arch-55", text: "How would you implement distributed caching?", difficulty: "hard" },
      { id: "arch-56", text: "How would you design a globally distributed system?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "arch-57", text: "How would you optimize database performance?", difficulty: "hard" },
      { id: "arch-58", text: "How would you implement real-time analytics?", difficulty: "hard" },
      { id: "arch-59", text: "How would you handle high-throughput data processing?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "arch-60", text: "How would you design a secure payment system?", difficulty: "hard" }
    ]
  };
