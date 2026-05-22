import { Section } from '../types';

export const kafkaSection: Section = {
    id: "kafka",
    title: "Kafka / Messaging / Event-Driven Architecture",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Event-driven architecture, messaging systems, Kafka, and distributed data processing for senior engineers.",
    topics: [
      "Kafka fundamentals", "Producers and consumers", "Topics and partitions", "Brokers and clusters",
      "Message ordering", "Exactly-once semantics", "Consumer groups", "Offset management",
      "Schema registry", "Avro serialization", "Kafka Streams", "KSQL",
      "Performance tuning", "Monitoring", "Security", "Best practices",
      "Event-driven architecture", "Message patterns", "Integration patterns", "Microservices"
    ],
    content: `# Kafka / Messaging / Event-Driven Architecture

## 1. Kafka Fundamentals

### What is Kafka?

**Apache Kafka**: Distributed streaming platform for building real-time data pipelines and streaming applications.

**Key characteristics**:
- **Distributed**: Runs as a cluster of brokers
- **Scalable**: Horizontally scalable throughput
- **Fault-tolerant**: Replicated data across brokers
- **High performance**: Millions of messages per second

### Core Concepts

**Topic**: Category or feed name to which records are published
- **Partitions**: Parallelism unit within a topic
- **Offset**: Unique identifier within a partition
- **Broker**: Server in Kafka cluster

**Producer**: Publishes messages to topics
**Consumer**: Subscribes to topics and processes messages
**Consumer Group**: Group of consumers sharing a topic

### Kafka Architecture

**Cluster components**:
- **Zookeeper**: Cluster coordination (deprecated in newer versions)
- **Brokers**: Message storage and serving
- **Producers**: Message publishers
- **Consumers**: Message subscribers

**Data flow**:
1. Producer sends message to topic
2. Broker stores message in partition
3. Consumer reads from partition
4. Offset tracks consumer position

## 2. Topics and Partitions

### Topics

**Topic**: Logical channel for organizing messages

**Properties**:
- **Name**: Unique identifier
- **Partitions**: Parallelism units
- **Replication factor**: Data redundancy
- **Retention**: Message retention policy

**Topic configuration**:
\`\`\`bash
# Create topic with 3 partitions and 2 replicas
kafka-topics.sh --create \
  --topic orders \
  --partitions 3 \
  --replication-factor 2 \
  --bootstrap-server localhost:9092
\`\`\`

### Partitions

**Partition**: Ordered, immutable sequence of messages

**Benefits**:
- **Parallelism**: Multiple consumers per topic
- **Scalability**: Distribute load across brokers
- **Ordering**: Guaranteed order within partition
- **Performance**: Parallel processing

**Partitioning strategies**:
- **Round-robin**: Even distribution
- **Hash**: Key-based routing
- **Custom**: Business logic based
- **Sticky**: Same key to same partition

### Message Ordering

**Guaranteed ordering**:
- **Within partition**: Strict ordering
- **Across partitions**: No global ordering
- **Producer**: Order preservation per partition
- **Consumer**: Sequential consumption

**Ordering challenges**:
- **Global ordering**: Requires single partition
- **Cross-topic ordering**: Application-level coordination
- **Reordering**: Network issues, retries
- **Exactly-once**: Complex to implement

## 3. Producers

### Producer Configuration

**Essential configs**:
- **bootstrap.servers**: Kafka cluster addresses
- **key.serializer**: Key serialization class
- **value.serializer**: Value serialization class
- **acks**: Acknowledgment level
- **retries**: Retry attempts

**Example producer**:
\`\`\`java
Properties props = new Properties();
props.put("bootstrap.servers", "localhost:9092");
props.put("key.serializer", "org.apache.kafka.common.serialization.StringSerializer");
props.put("value.serializer", "org.apache.kafka.common.serialization.StringSerializer");

Producer<String, String> producer = new KafkaProducer<>(props);

// Send message
ProducerRecord<String, String> record = new ProducerRecord<>("orders", "order-123", orderJson);
producer.send(record, (metadata, exception) -> {
    if (exception != null) {
        exception.printStackTrace();
    } else {
        System.out.println("Message sent to partition " + metadata.partition());
    }
});

producer.close();
\`\`\`

### Producer Guarantees

**Message delivery**:
- **At least once**: Message delivered, possibly duplicate
- **At most once**: Message delivered at most once
- **Exactly once**: Message delivered exactly once (complex)

**Acknowledgment levels**:
- **acks=0**: No acknowledgment (fire and forget)
- **acks=1**: Leader acknowledgment
- **acks=all**: All replicas acknowledgment

### Producer Best Practices

**Performance**:
- **Batching**: Group messages for efficiency
- **Compression**: Reduce network bandwidth
- **Idempotence**: Prevent duplicates
- **Buffering**: Optimize memory usage

**Reliability**:
- **Retries**: Handle temporary failures
- **Error handling**: Log and monitor errors
- **Backpressure**: Handle slow consumers
- **Circuit breakers**: Fail fast on issues

## 4. Consumers

### Consumer Configuration

**Essential configs**:
- **bootstrap.servers**: Kafka cluster addresses
- **group.id**: Consumer group identifier
- **key.deserializer**: Key deserialization class
- **value.deserializer**: Value deserialization class
- **auto.offset.reset**: Offset reset strategy

**Example consumer**:
\`\`\`java
Properties props = new Properties();
props.put("bootstrap.servers", "localhost:9092");
props.put("group.id", "order-processor");
props.put("key.deserializer", "org.apache.kafka.common.serialization.StringDeserializer");
props.put("value.deserializer", "org.apache.kafka.common.serialization.StringDeserializer");

KafkaConsumer<String, String> consumer = new KafkaConsumer<>(props);

// Subscribe to topics
consumer.subscribe(Arrays.asList("orders"));

// Poll for messages
try {
    while (true) {
        ConsumerRecords<String, String> records = consumer.poll(Duration.ofMillis(100));
        for (ConsumerRecord<String, String> record : records) {
            System.out.println("Received: " + record.value());
        }
    }
} finally {
    consumer.close();
}
\`\`\`

### Consumer Groups

**Consumer group**: Multiple consumers sharing topic load

**Partition assignment**:
- **Automatic**: Kafka assigns partitions
- **Manual**: Consumer specifies partitions
- **Cooperative**: Rebalancing without stopping
- **Sticky**: Maintain assignments when possible

**Group coordination**:
- **Leader election**: Group coordinator
- **Heartbeat**: Consumer liveness
- **Rebalancing**: Partition redistribution
- **Offset commits**: Progress tracking

### Offset Management

**Offset tracking**:
- **Automatic**: Periodic commits
- **Manual**: Explicit commits
- **Synchronous**: Blocking commits
- **Asynchronous**: Non-blocking commits

**Offset strategies**:
\`\`\`java
// Manual commit
consumer.commitSync();  // Synchronous
consumer.commitAsync();  // Asynchronous

// Seek to specific offset
consumer.seek(new TopicPartition("orders", 0), 100);

// Reset to beginning
consumer.seekToBeginning(Arrays.asList(new TopicPartition("orders", 0)));
\`\`\`

## 5. Message Serialization

### Serialization Formats

**JSON**: Human-readable, verbose
- **Pros**: Easy to debug, widely supported
- **Cons**: Larger size, schema evolution issues

**Avro**: Schema-based, compact
- **Pros**: Schema evolution, compact, efficient
- **Cons**: Requires schema registry, less readable

**Protobuf**: Google's format
- **Pros**: Efficient, versioning support
- **Cons**: Schema required, less flexible

### Schema Registry

**Purpose**: Centralized schema management

**Benefits**:
- **Schema evolution**: Backward compatibility
- **Validation**: Enforce schema compliance
- **Documentation**: Self-documenting schemas
- **Versioning**: Multiple schema versions

**Schema evolution rules**:
- **Forward compatibility**: New consumers read old data
- **Backward compatibility**: Old consumers read new data
- **Full compatibility**: Both directions supported

### Avro Example

**Schema definition**:
\`\`\`json
{
  "type": "record",
  "name": "Order",
  "fields": [
    {"name": "orderId", "type": "string"},
    {"name": "customerId", "type": "string"},
    {"name": "amount", "type": "double"},
    {"name": "timestamp", "type": "long"}
  ]
}
\`\`\`

**Producer with Avro**:
\`\`\`java
Properties props = new Properties();
props.put("bootstrap.servers", "localhost:9092");
props.put("key.serializer", "org.apache.kafka.common.serialization.StringSerializer");
props.put("value.serializer", "io.confluent.kafka.serializers.KafkaAvroSerializer");
props.put("schema.registry.url", "http://localhost:8081");

KafkaProducer<String, Order> producer = new KafkaProducer<>(props);

Order order = new Order("order-123", "customer-456", 99.99, System.currentTimeMillis());
ProducerRecord<String, Order> record = new ProducerRecord<>("orders", order.getOrderId(), order);

producer.send(record);
\`\`\`

## 6. Kafka Streams

### What is Kafka Streams?

**Kafka Streams**: Client library for building stream processing applications.

**Features**:
- **Stateful processing**: Maintain state
- **Windowing**: Time-based operations
- **Aggregations**: Group and summarize
- **Joins**: Multiple stream operations

### Stream Processing Concepts

**Stream**: Unbounded sequence of records
**Table**: Changelog stream with latest values
**KStream**: Abstraction for record streams
**KTable**: Abstraction for changelog streams

**Topology**: Stream processing DAG

### Stream Processing Example

**Word count example**:
\`\`\`java
Properties props = new Properties();
props.put(StreamsConfig.APPLICATION_ID_CONFIG, "word-count");
props.put(StreamsConfig.BOOTSTRAP_SERVERS_CONFIG, "localhost:9092");
props.put(StreamsConfig.DEFAULT_KEY_SERDE_CLASS_CONFIG, Serdes.String().getClass());
props.put(StreamsConfig.DEFAULT_VALUE_SERDE_CLASS_CONFIG, Serdes.String().getClass());

StreamsBuilder builder = new StreamsBuilder();

KStream<String, String> textLines = builder.stream("text-lines");

KTable<String, Long> wordCounts = textLines
    .flatMapValues(textLine -> Arrays.asList(textLine.toLowerCase().split("\\W+")))
    .groupBy((key, word) -> word)
    .count();

wordCounts.toStream().to("word-count-output", Produced.with(Serdes.String(), Serdes.Long()));

KafkaStreams streams = new KafkaStreams(builder.build(), props);
streams.start();
\`\`\`

### Stream Processing Patterns

**Filtering**:
\`\`\`java
KStream<String, Order> orders = builder.stream("orders");
KStream<String, Order> highValueOrders = orders.filter((key, order) -> order.getAmount() > 1000);
\`\`\`

**Mapping/Transformation**:
\`\`\`java
KStream<String, Order> orders = builder.stream("orders");
KStream<String, EnrichedOrder> enriched = orders.mapValues(order -> 
    new EnrichedOrder(order, customerService.getCustomer(order.getCustomerId()))
);
\`\`\`

**Aggregation**:
\`\`\`java
KStream<String, Order> orders = builder.stream("orders");
KTable<String, Double> totalByCustomer = orders
    .groupBy((key, order) -> order.getCustomerId())
    .aggregate(
        () -> 0.0,
        (customerId, order, total) -> total + order.getAmount()
    );
\`\`\`

## 7. Performance Tuning

### Producer Optimization

**Batching**:
- **linger.ms**: Wait time for batching
- **batch.size**: Maximum batch size
- **compression.type**: Compression algorithm
- **buffer.memory**: Buffer size

**Example config**:
\`\`\`java
props.put("linger.ms", 5);
props.put("batch.size", 16384);
props.put("compression.type", "snappy");
props.put("buffer.memory", 33554432);
\`\`\`

### Consumer Optimization

**Polling**:
- **fetch.min.bytes**: Minimum fetch size
- **fetch.max.wait.ms**: Maximum wait time
- **max.poll.records**: Maximum records per poll
- **max.poll.interval.ms**: Time between polls

**Example config**:
\`\`\`java
props.put("fetch.min.bytes", 1024);
props.put("fetch.max.wait.ms", 500);
props.put("max.poll.records", 500);
props.put("max.poll.interval.ms", 300000);
\`\`\`

### Broker Optimization

**Memory**:
- **heap.size**: JVM heap size
- **log.segment.bytes**: Segment size
- **num.network.threads**: Network threads
- **num.io.threads**: I/O threads

**Storage**:
- **log.dirs**: Data directories
- **log.retention.hours**: Retention period
- **log.segment.bytes**: Segment size
- **log.cleaner.enable**: Log compaction

## 8. Monitoring and Observability

### Key Metrics

**Producer metrics**:
- **record-send-rate**: Messages per second
- **record-error-rate**: Failed messages
- **request-latency-avg**: Average latency
- **buffer-available-bytes**: Available buffer

**Consumer metrics**:
- **records-consumed-rate**: Consumption rate
- **records-lag-max**: Maximum lag
- **fetch-rate**: Fetch requests
- **commit-rate**: Offset commits

**Broker metrics**:
- **messages-in-per-sec**: Incoming messages
- **messages-out-per-sec**: Outgoing messages
- **bytes-in-per-sec**: Incoming bytes
- **bytes-out-per-sec**: Outgoing bytes

### Monitoring Tools

**JMX**: Java Management Extensions
- **MBeans**: Kafka metrics
- **JConsole**: GUI monitoring
- **VisualVM**: Advanced monitoring
- **Custom tools**: Grafana dashboards

**Kafka tools**:
- **kafka-run-class.sh**: Run Kafka tools
- **kafka-consumer-groups.sh**: Consumer group status
- **kafka-topics.sh**: Topic management
- **kafka-configs.sh**: Configuration management

### Alerting

**Critical alerts**:
- **Broker down**: Node failure
- **Under-replicated partitions**: Data loss risk
- **Consumer lag**: Processing delays
- **Disk full**: Storage issues

**Warning alerts**:
- **High latency**: Performance degradation
- **Error rates**: Processing issues
- **Connection failures**: Network issues
- **Resource usage**: Capacity planning

## 9. Security

### Authentication

**SASL**: Simple Authentication and Security Layer
- **PLAIN**: Username/password
- **SCRAM**: Salted Challenge Response
- **GSSAPI**: Kerberos authentication
- **OAUTHBEARER**: OAuth 2.0 tokens

**SSL/TLS**: Transport layer security
- **Encryption**: Data in transit
- **Authentication**: Certificate-based
- **Integrity**: Message integrity

### Authorization

**ACL**: Access Control Lists
- **Resource-based**: Topic, consumer group
- **Operation-based**: Read, write, admin
- **Principal-based**: User/service identity
- **Host-based**: Network restrictions

**Example ACL**:
\`\`\`bash
# Allow user alice to read from orders topic
kafka-acls.sh --authorizer-properties zookeeper.connect=localhost:2181 \
  --add --allow-principal User:alice \
  --operation Read --topic orders
\`\`\`

### Security Best Practices

**Network security**:
- **Firewall**: Restrict access
- **VPN**: Secure connections
- **Private networks**: Isolate clusters
- **DMZ**: Buffer zone

**Data security**:
- **Encryption**: At rest and in transit
- **Key management**: Secure key storage
- **Access control**: Least privilege
- **Audit logging**: Track access

## 10. Integration Patterns

### Event-Driven Architecture

**Benefits**:
- **Decoupling**: Loose coupling between services
- **Scalability**: Independent scaling
- **Resilience**: Fault isolation
- **Flexibility**: Easy to add consumers

**Challenges**:
- **Event ordering**: Complex to guarantee
- **Event versioning**: Schema evolution
- **Event sourcing**: Duplicate handling
- **Testing**: Complex interactions

### Common Patterns

**Event sourcing**:
- **Event store**: Immutable event log
- **State reconstruction**: Replay events
- **Snapshots**: Periodic state saves
- **Event versioning**: Schema evolution

**CQRS**: Command Query Responsibility Segregation
- **Write model**: Command processing
- **Read model**: Query optimization
- **Synchronization**: Event-driven updates
- **Eventual consistency**: Acceptable delays

**Saga pattern**:
- **Choreography**: Event-driven coordination
- **Orchestration**: Central coordinator
- **Compensation**: Rollback actions
- **Timeout handling**: Dead letter queues

### Microservices Integration

**Service communication**:
- **Events**: Asynchronous communication
- **APIs**: Synchronous communication
- **Message queues**: Reliable delivery
- **Event buses**: Publish/subscribe

**Data consistency**:
- **Eventual consistency**: Acceptable delays
- **Distributed transactions**: Complex coordination
- **Compensation**: Rollback mechanisms
- **Idempotency**: Safe retries

## 11. Best Practices

### Topic Design

**Naming conventions**:
- **Descriptive names**: Clear purpose
- **Environment prefixes**: dev, prod, test
- **Version suffixes**: v1, v2
- **Domain separation**: Domain prefixes

**Partition strategy**:
- **Key-based**: Related data together
- **Hash distribution**: Even spread
- **Business logic**: Semantic grouping
- **Performance**: Hot key avoidance

### Producer Best Practices

**Message design**:
- **Immutable messages**: No modification
- **Idempotent operations**: Safe retries
- **Schema evolution**: Backward compatibility
- **Message size**: Optimize for network

**Error handling**:
- **Retry logic**: Exponential backoff
- **Dead letter queues**: Failed messages
- **Circuit breakers**: Fail fast
- **Monitoring**: Track errors

### Consumer Best Practices

**Offset management**:
- **Manual commits**: Control timing
- **Error handling**: Process failures
- **Rebalancing**: Handle group changes
- **State management**: Persistent state

**Performance**:
- **Batch processing**: Process multiple messages
- **Parallel processing**: Multiple threads
- **Async processing**: Non-blocking
- **Resource management**: Memory, connections

## 12. Troubleshooting

### Common Issues

**Producer issues**:
- **Connection failures**: Network issues
- **Serialization errors**: Schema mismatch
- **Buffer exhaustion**: Memory issues
- **Authentication failures**: Security issues

**Consumer issues**:
- **Rebalancing loops**: Group instability
- **Offset issues**: Wrong position
- **Deserialization errors**: Schema mismatch
- **Processing delays**: Performance issues

**Broker issues**:
- **Disk full**: Storage exhaustion
- **Network partitions**: Split brain
- **Memory issues**: Out of memory
- **GC pauses**: Performance degradation

### Debugging Tools

**Logs**: Application and broker logs
- **Log levels**: DEBUG, INFO, WARN, ERROR
- **Log aggregation**: Centralized logging
- **Log analysis**: Pattern matching
- **Alerting**: Automated notifications

**Metrics**: Performance and health metrics
- **JMX metrics**: JVM and Kafka metrics
- **Custom metrics**: Application-specific
- **Dashboards**: Visual monitoring
- **Alerting**: Threshold-based notifications

**Diagnostics**: Deep troubleshooting
- **Thread dumps**: Thread analysis
- **Heap dumps**: Memory analysis
- **Network traces**: Connection analysis
- **Performance profiling**: Bottleneck identification

## 13. Real-World Examples

### E-commerce Platform

**Order processing**:
- **Orders topic**: New orders
- **Inventory topic**: Stock updates
- **Payment topic**: Payment events
- **Shipping topic**: Shipping updates

**Event flow**:
1. Customer places order
2. Order published to orders topic
3. Inventory service updates stock
4. Payment service processes payment
5. Shipping service schedules delivery
6. Notification service sends confirmation

### Financial Services

**Transaction processing**:
- **Transactions topic**: Financial transactions
- **Accounts topic**: Account updates
- **Risk topic**: Risk assessments
- **Compliance topic**: Compliance events

**Requirements**:
- **Exactly-once**: No duplicate processing
- **Ordering**: Transaction order
- **Security**: Encrypted messages
- **Audit**: Complete audit trail

### IoT Platform

**Device data**:
- **Sensor data**: Temperature, humidity
- **Device events**: Online/offline
- **Alerts**: Threshold breaches
- **Commands**: Device control

**Challenges**:
- **High volume**: Millions of devices
- **Low latency**: Real-time processing
- **Reliability**: No data loss
- **Scalability**: Dynamic scaling

## 14. Advanced Topics

### Exactly-Once Semantics

**Challenges**:
- **Producer idempotence**: No duplicates
- **Transaction support**: Atomic operations
- **Consumer processing**: No duplicate processing
- **Offset management**: Exactly-once commits

**Implementation**:
- **Idempotent producers**: Enable idempotence
- **Transactional producers**: Atomic operations
- **Consumer processing**: Idempotent operations
- **Offset management**: Exactly-once commits

### Stream Processing

**Complex operations**:
- **Windowing**: Time-based aggregations
- **Joins**: Multiple stream operations
- **Stateful processing**: Maintain state
- **Machine learning**: Real-time predictions

**Advanced patterns**:
- **Pattern matching**: Event patterns
- **Anomaly detection**: Unusual behavior
- **Fraud detection**: Suspicious activities
- **Recommendation engines**: Personalization

### Multi-Cluster Setup

**Geo-replication**:
- **Active-active**: Multiple active clusters
- **Active-passive**: Primary/backup setup
- **Disaster recovery**: Failover mechanisms
- **Data synchronization**: Cross-cluster replication

**Challenges**:
- **Latency**: Cross-cluster delays
- **Consistency**: Data synchronization
- **Failover**: Automatic switching
- **Split brain**: Network partitions

## 15. Future Trends

### Emerging Technologies

**Kafka improvements**:
- **KRaft**: No Zookeeper mode
- **Tiered storage**: Hot/cold data
- **Exactly-once**: Improved semantics
- **Performance**: Better throughput

**Ecosystem evolution**:
- **Cloud-native**: Kubernetes integration
- **Serverless**: Function as a service
- **AI/ML**: Intelligent processing
- **Edge computing**: Local processing

### Industry Trends

**Event-driven adoption**:
- **Microservices**: Default architecture
- **Real-time analytics**: Immediate insights
- **IoT integration**: Device connectivity
- **Digital transformation**: Business agility

**Best practices**:
- **Observability**: Comprehensive monitoring
- **Security**: Zero-trust architecture
- **Performance**: Optimization focus
- **Reliability**: High availability

### Skills Development

**Technical skills**:
- **Kafka expertise**: Deep knowledge
- **Stream processing**: Complex operations
- **System design**: Architecture skills
- **Performance tuning**: Optimization

**Soft skills**:
- **Problem solving**: Systematic approach
- **Communication**: Clear documentation
- **Collaboration**: Team coordination
- **Learning**: Continuous improvement

## Summary

Kafka and event-driven architecture provide powerful tools for building scalable, real-time systems. Understanding these concepts enables you to:

- Design robust distributed systems
- Handle high-volume data streams
- Implement reliable message processing
- Build event-driven microservices
- Troubleshoot complex issues

The key is to understand not just the technology but the patterns and best practices that make event-driven systems successful.

## 15. Advanced Architecture

### Scalable Kafka Architecture

**Architecture principles**:
- **Horizontal scaling**: Add brokers as needed
- **Partitioning**: Distribute load evenly
- **Replication**: Data redundancy and availability
- **Fault tolerance**: Handle broker failures

**Scalability patterns**:
- **Cluster scaling**: Add more brokers
- **Topic partitioning**: Parallel processing
- **Consumer scaling**: Multiple consumer groups
- **Producer optimization**: Batch processing

**Implementation strategies**:
- **Capacity planning**: Resource requirements
- **Performance tuning**: Optimize configurations
- **Monitoring**: Track cluster health
- **Load testing**: Validate scalability

### Exactly-Once Processing

**Exactly-once semantics**:
- **Idempotent producers**: Prevent duplicates
- **Transactional APIs**: Atomic operations
- **Power guarantees**: Delivery semantics
- **State management**: Consumer offsets

**Implementation approaches**:
- **Transactional producers**: Atomic writes
- **Idempotent consumers**: Safe processing
- **Exactly-once streams**: Stream processing
- **State stores**: Maintain state

**Best practices**:
- **Error handling**: Retry strategies
- **Monitoring**: Track processing
- **Testing**: Validate guarantees
- **Documentation**: Clear semantics

### Multi-Region Kafka Setup

**Multi-region challenges**:
- **Data replication**: Cross-region sync
- **Latency management**: Network delays
- **Consistency**: Data synchronization
- **Failover**: Regional failover

**Replication strategies**:
- **Active-active**: Multiple active regions
- **Active-passive**: Primary-backup setup
- **Geo-replication**: Data distribution
- **Disaster recovery**: Regional resilience

**Implementation considerations**:
- **Network bandwidth**: Sufficient capacity
- **Data consistency**: Sync strategies
- **Cost management**: Resource optimization
- **Compliance**: Regional regulations

## 16. Advanced Performance

### High Throughput Optimization

**Throughput strategies**:
- **Batch sizing**: Optimize batch sizes
- **Compression**: Reduce network overhead
- **Partitioning**: Parallel processing
- **Buffer management**: Memory optimization

**Producer optimization**:
- **Batch configuration**: linger.ms, batch.size
- **Compression types**: gzip, snappy, lz4
- **Acknowledgment settings**: acks=0,1,all
- **Connection pooling**: Reuse connections

**Consumer optimization**:
- **Fetch settings**: fetch.min.bytes, fetch.max.wait
- **Batch processing**: Process in batches
- **Parallel processing**: Multiple threads
- **Offset management**: Efficient commits

### Low Latency Tuning

**Latency optimization**:
- **Network configuration**: TCP settings
- **Buffer sizes**: Reduce buffering
- **Compression trade-offs**: Speed vs size
- **Hardware optimization**: SSD, memory

**Configuration tuning**:
- **linger.ms=0**: No batching delay
- **batch.size=0**: No batch size limit
- **acks=1**: Faster acknowledgments
- **compression.type=none**: No compression

**Monitoring and tuning**:
- **Latency metrics**: Track end-to-end
- **Throughput metrics**: Monitor rates
- **Resource utilization**: CPU, memory, I/O
- **Network performance**: Bandwidth usage

### Performance Bottleneck Handling

**Common bottlenecks**:
- **Network I/O**: Bandwidth limits
- **Disk I/O**: Storage performance
- **CPU usage**: Processing capacity
- **Memory pressure**: Heap usage

**Identification methods**:
- **Metrics monitoring**: Kafka metrics
- **Performance profiling**: JVM profiling
- **Load testing**: Stress testing
- **Resource monitoring**: System metrics

**Resolution strategies**:
- **Hardware upgrades**: Better resources
- **Configuration tuning**: Optimize settings
- **Architecture changes**: Redesign system
- **Load balancing**: Distribute load

## 17. Advanced Reliability

### Disaster Recovery Implementation

**Recovery strategies**:
- **Replication**: Data redundancy
- **Backup**: Point-in-time recovery
- **Failover**: Automatic switching
- **Monitoring**: Health checks

**Backup strategies**:
- **Snapshot backups**: Cluster state
- **Topic backups**: Data replication
- **Configuration backups**: Cluster config
- **Metadata backups**: Topic metadata

**Failover procedures**:
- **Automatic failover**: Switch to backup
- **Manual failover**: Admin intervention
- **Data validation**: Verify integrity
- **Service restoration**: Resume operations

### Data Durability Assurance

**Durability mechanisms**:
- **Replication factor**: Data redundancy
- **Min ISR**: In-sync replicas
- **Acknowledgments**: Write confirmation
- **Journaling**: Write-ahead logging

**Configuration settings**:
- **replication.factor**: Data copies
- **min.insync.replicas**: Minimum replicas
- **unclean.leader.election**: Data safety
- **log.flush.messages**: Flush frequency

**Monitoring and validation**:
- **Replication lag**: Track delays
- **Under-replicated partitions**: Monitor health
- **Lost data**: Detect data loss
- **Recovery testing**: Validate procedures

### Network Partition Handling

**Partition challenges**:
- **Split brain**: Multiple leaders
- **Data inconsistency**: Divergent state
- **Availability vs consistency**: Trade-offs
- **Recovery**: Rejoin cluster

**Handling strategies**:
- **Leader election**: Single leader
- **Quorum requirements**: Majority vote
- **Network timeouts**: Detect partitions
- **Automatic recovery**: Rejoin cluster

**Best practices**:
- **Proper configuration**: Timeout settings
- **Monitoring**: Track partitions
- **Testing**: Validate handling
- **Documentation**: Recovery procedures

## 18. Advanced Security

### Comprehensive Kafka Security

**Security layers**:
- **Authentication**: Verify identity
- **Authorization**: Control access
- **Encryption**: Data protection
- **Audit logging**: Track actions

**Implementation components**:
- **SASL**: Authentication mechanisms
- **SSL/TLS**: Network encryption
- **ACLs**: Access control lists
- **Kerberos**: Enterprise authentication

**Security best practices**:
- **Principle of least privilege**: Minimal access
- **Regular security audits**: Review policies
- **Encryption everywhere**: Protect data
- **Monitor security**: Track violations

### Compliance Requirements Handling

**Compliance frameworks**:
- **GDPR**: Data protection
- **HIPAA**: Healthcare data
- **PCI DSS**: Payment data
- **SOX**: Financial reporting

**Implementation strategies**:
- **Data classification**: Sensitivity levels
- **Access controls**: Role-based access
- **Audit trails**: Complete logging
- **Data retention**: Policy compliance

**Monitoring and reporting**:
- **Compliance dashboards**: Track status
- **Audit reports**: Regular reviews
- **Violation detection**: Alert on issues
- **Remediation**: Fix problems

### Data Protection in Transit and at Rest

**Encryption strategies**:
- **TLS/SSL**: Network encryption
- **Disk encryption**: Storage protection
- **Key management**: Secure keys
- **Certificate management**: SSL certificates

**Implementation approaches**:
- **SSL encryption**: End-to-end encryption
- **Encryption at rest**: Disk encryption
- **Key rotation**: Regular key changes
- **Certificate renewal**: Maintain validity

**Security monitoring**:
- **Encryption status**: Verify encryption
- **Key usage**: Track key access
- **Certificate expiration**: Monitor validity
- **Security events**: Alert on issues

## 19. Advanced Operations

### Large-Scale Monitoring

**Monitoring architecture**:
- **Metrics collection**: Prometheus, JMX
- **Log aggregation**: ELK stack
- **Alerting**: Alertmanager
- **Visualization**: Grafana dashboards

**Key metrics**:
- **Throughput**: Messages per second
- **Latency**: End-to-end time
- **Availability**: Cluster uptime
- **Resource usage**: CPU, memory, disk

**Scalability considerations**:
- **Metric retention**: Storage optimization
- **Sampling strategies**: Reduce data volume
- **Federation**: Multi-cluster monitoring
- **Performance impact**: Monitor overhead

### Upgrade and Maintenance Handling

**Upgrade strategies**:
- **Rolling upgrades**: Zero downtime
- **Blue-green deployment**: Parallel clusters
- **Canary deployment**: Gradual rollout
- **Feature flags**: Toggle features

**Maintenance procedures**:
- **Planning**: Schedule maintenance
- **Backup**: Protect data
- **Testing**: Validate changes
- **Rollback**: Recovery plans

**Best practices**:
- **Automation**: Reduce manual work
- **Documentation**: Clear procedures
- **Testing**: Validate changes
- **Monitoring**: Track health

### Operations Automation

**Automation tools**:
- **Ansible**: Configuration management
- **Terraform**: Infrastructure as code
- **Kubernetes**: Container orchestration
- **CI/CD**: Automated deployment

**Automation strategies**:
- **Infrastructure provisioning**: Auto-setup
- **Configuration management**: Consistent config
- **Monitoring setup**: Automated alerts
- **Scaling**: Auto-scaling policies

**Implementation considerations**:
- **Idempotency**: Safe re-runs
- **Error handling**: Graceful failures
- **Testing**: Validate automation
- **Maintenance**: Keep updated

## 20. Advanced Future Trends

### Latest Kafka Features

**Recent improvements**:
- **KRaft mode**: Zookeeper-free operation
- **Tiered storage**: Cost-effective storage
- **MirrorMaker 2**: Cross-cluster replication
- **Kafka Streams improvements**: Enhanced processing

**Performance enhancements**:
- **Improved throughput**: Better performance
- **Reduced latency**: Faster processing
- **Better compression**: Efficient storage
- **Optimized memory**: Lower footprint

**Operational improvements**:
- **Simplified operations**: Easier management
- **Better monitoring**: Enhanced metrics
- **Improved security**: Enhanced features
- **Better tooling**: Enhanced ecosystem

### Cloud-Native Integration

**Cloud platforms**:
- **AWS MSK**: Managed Kafka service
- **Confluent Cloud**: Fully managed
- **Azure Event Hubs**: Microsoft offering
- **Google Cloud**: Pub/Sub integration

**Integration patterns**:
- **Serverless**: Function integration
- **Microservices**: Service communication
- **Event sourcing**: Event-driven architecture
- **CQRS**: Command query separation

**Best practices**:
- **Cost optimization**: Efficient resource use
- **Security**: Cloud security
- **Monitoring**: Cloud-native monitoring
- **Compliance**: Cloud compliance

### Future of Event-Driven Architecture

**Emerging trends**:
- **Event mesh**: Global event routing
- **Event streaming**: Real-time processing
- **Event sourcing**: Immutable events
- **CQRS**: Read/write separation

**Technology evolution**:
- **Schema evolution**: Backward compatibility
- **Multi-tenancy**: Shared infrastructure
- **Edge computing**: Local processing
- **AI/ML integration**: Intelligent processing

**Industry adoption**:
- **Financial services**: Real-time trading
- **E-commerce**: Event-driven commerce
- **IoT**: Device communication
- **Healthcare**: Patient data`,
    questions: [
      // Kafka Fundamentals
      { id: "kafka-1", text: "What is Kafka?", difficulty: "easy" },
      { id: "kafka-2", text: "What are the core concepts of Kafka?", difficulty: "medium" },
      { id: "kafka-3", text: "How does Kafka architecture work?", difficulty: "medium" },
      
      // Topics and Partitions
      { id: "kafka-4", text: "What are Kafka topics and partitions?", difficulty: "easy" },
      { id: "kafka-5", text: "How does message ordering work in Kafka?", difficulty: "medium" },
      { id: "kafka-6", text: "What are partitioning strategies?", difficulty: "medium" },
      
      // Producers
      { id: "kafka-7", text: "How do Kafka producers work?", difficulty: "easy" },
      { id: "kafka-8", text: "What are producer guarantees?", difficulty: "medium" },
      { id: "kafka-9", text: "What are producer best practices?", difficulty: "medium" },
      
      // Consumers
      { id: "kafka-10", text: "How do Kafka consumers work?", difficulty: "easy" },
      { id: "kafka-11", text: "What are consumer groups?", difficulty: "medium" },
      { id: "kafka-12", text: "How does offset management work?", difficulty: "medium" },
      
      // Serialization
      { id: "kafka-13", text: "What are common Kafka serialization formats?", difficulty: "medium" },
      { id: "kafka-14", text: "What is the Schema Registry?", difficulty: "medium" },
      { id: "kafka-15", text: "How do you use Avro with Kafka?", difficulty: "medium" },
      
      // Kafka Streams
      { id: "kafka-16", text: "What is Kafka Streams?", difficulty: "medium" },
      { id: "kafka-17", text: "What are stream processing concepts?", difficulty: "medium" },
      { id: "kafka-18", text: "How do you implement stream processing patterns?", difficulty: "hard" },
      
      // Performance
      { id: "kafka-19", text: "How do you optimize Kafka producers?", difficulty: "medium" },
      { id: "kafka-20", text: "How do you optimize Kafka consumers?", difficulty: "medium" },
      { id: "kafka-21", text: "How do you tune Kafka brokers?", difficulty: "hard" },
      
      // Monitoring
      { id: "kafka-22", text: "What are key Kafka metrics?", difficulty: "medium" },
      { id: "kafka-23", text: "How do you monitor Kafka?", difficulty: "medium" },
      { id: "kafka-24", text: "What Kafka alerts should you set up?", difficulty: "medium" },
      
      // Security
      { id: "kafka-25", text: "How do you secure Kafka?", difficulty: "medium" },
      { id: "kafka-26", text: "What are Kafka authentication methods?", difficulty: "medium" },
      { id: "kafka-27", text: "How does Kafka authorization work?", difficulty: "medium" },
      
      // Integration Patterns
      { id: "kafka-28", text: "What is event-driven architecture?", difficulty: "medium" },
      { id: "kafka-29", text: "What are common integration patterns?", difficulty: "hard" },
      { id: "kafka-30", text: "How do you integrate Kafka with microservices?", difficulty: "hard" },
      
      // Best Practices
      { id: "kafka-31", text: "What are Kafka topic design best practices?", difficulty: "medium" },
      { id: "kafka-32", text: "What are producer best practices?", difficulty: "medium" },
      { id: "kafka-33", text: "What are consumer best practices?", difficulty: "medium" },
      
      // Troubleshooting
      { id: "kafka-34", text: "What are common Kafka issues?", difficulty: "medium" },
      { id: "kafka-35", text: "How do you debug Kafka problems?", difficulty: "medium" },
      { id: "kafka-36", text: "What Kafka tools do you use for troubleshooting?", difficulty: "medium" },
      
      // Real-World Examples
      { id: "kafka-37", text: "How would you design Kafka for an e-commerce platform?", difficulty: "hard" },
      { id: "kafka-38", text: "How would you design Kafka for financial services?", difficulty: "hard" },
      { id: "kafka-39", text: "How would you design Kafka for an IoT platform?", difficulty: "hard" },
      
      // Advanced Topics
      { id: "kafka-40", text: "How does exactly-once semantics work in Kafka?", difficulty: "hard" },
      { id: "kafka-41", text: "What are advanced stream processing patterns?", difficulty: "hard" },
      { id: "kafka-42", text: "How do you set up multi-cluster Kafka?", difficulty: "hard" },
      
      // Advanced - Architecture
      { id: "kafka-43", text: "How would you design a scalable Kafka architecture?", difficulty: "hard" },
      { id: "kafka-44", text: "How would you implement exactly-once processing?", difficulty: "hard" },
      { id: "kafka-45", text: "How would you handle Kafka in a multi-region setup?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "kafka-46", text: "How would you optimize Kafka for high throughput?", difficulty: "hard" },
      { id: "kafka-47", text: "How would you tune Kafka for low latency?", difficulty: "hard" },
      { id: "kafka-48", text: "How would you handle Kafka performance bottlenecks?", difficulty: "hard" },
      
      // Advanced - Reliability
      { id: "kafka-49", text: "How would you implement disaster recovery for Kafka?", difficulty: "hard" },
      { id: "kafka-50", text: "How would you ensure data durability in Kafka?", difficulty: "hard" },
      { id: "kafka-51", text: "How would you handle Kafka network partitions?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "kafka-52", text: "How would you implement comprehensive Kafka security?", difficulty: "hard" },
      { id: "kafka-53", text: "How would you handle Kafka compliance requirements?", difficulty: "hard" },
      { id: "kafka-54", text: "How would you secure Kafka data in transit and at rest?", difficulty: "hard" },
      
      // Advanced - Operations
      { id: "kafka-55", text: "How would you monitor and operate Kafka at scale?", difficulty: "hard" },
      { id: "kafka-56", text: "How would you handle Kafka upgrades and maintenance?", difficulty: "hard" },
      { id: "kafka-57", text: "How would you automate Kafka operations?", difficulty: "hard" },
      
      // Advanced - Modern Trends
      { id: "kafka-58", text: "What are the latest Kafka features and improvements?", difficulty: "hard" },
      { id: "kafka-59", text: "How does Kafka integrate with cloud-native technologies?", difficulty: "hard" },
      { id: "kafka-60", text: "What is the future of Kafka and event-driven architecture?", difficulty: "hard" }
    ]
  };
