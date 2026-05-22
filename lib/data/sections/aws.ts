import { Section } from '../types';

export const awsSection: Section = {
    id: "aws",
    title: "AWS / Cloud",
    phase: 1,
    phaseLabel: "Phase 1 - Essential Foundation",
    description: "Cloud architecture, AWS services, and cost optimization for senior engineers.",
    topics: [
      "AWS fundamentals", "EC2, S3, RDS", "Lambda", "API Gateway",
      "VPC and networking", "Security groups", "IAM", "CloudFormation",
      "Elastic Load Balancer", "Auto Scaling", "CloudWatch", "SNS/SQS",
      "DynamoDB", "CloudFront", "Route 53", "Cost optimization",
      "Security best practices", "High availability", "Disaster recovery",
      "Migration strategies", "Serverless", "Containers on AWS"
    ],
    content: `# AWS / Cloud

## 1. AWS Fundamentals

### What is AWS?

**Amazon Web Services**: Cloud computing platform offering on-demand computing resources.

**Key benefits**:
- **Pay-as-you-go**: Pay only for what you use
- **Scalability**: Scale up or down as needed
- **Global infrastructure**: Data centers worldwide
- **Managed services**: AWS handles infrastructure

### Core Services

**Compute**:
- **EC2**: Virtual servers
- **Lambda**: Serverless functions
- **ECS/EKS**: Container orchestration

**Storage**:
- **S3**: Object storage
- **EBS**: Block storage
- **Glacier**: Archive storage

**Database**:
- **RDS**: Relational databases
- **DynamoDB**: NoSQL database
- **ElastiCache**: In-memory cache

### AWS Global Infrastructure

**Regions**: Geographic areas (us-east-1, eu-west-1, etc.)
**Availability Zones**: Isolated data centers within regions
**Edge Locations**: CDN endpoints for lower latency

## 2. EC2 (Elastic Compute Cloud)

### What is EC2?

**EC2**: Virtual servers in the cloud.

**Components**:
- **Instances**: Virtual machines
- **AMIs**: Machine images
- **Security groups**: Network firewalls
- **Key pairs**: SSH access

### Instance Types

**Families**:
- **General purpose**: t3, m5
- **Compute optimized**: c5, c6
- **Memory optimized**: r5, r6
- **Storage optimized**: i3, d3

**Selection criteria**:
- **CPU**: Compute-intensive workloads
- **Memory**: Memory-intensive applications
- **Storage**: Database applications
- **Network**: High throughput

### EC2 Best Practices

**Security**:
- Use IAM roles instead of access keys
- Configure security groups properly
- Enable VPC flow logs
- Regular security updates

**Performance**:
- Right-size instances
- Use enhanced networking
- Enable detailed monitoring
- Optimize EBS volumes

## 3. S3 (Simple Storage Service)

### What is S3?

**S3**: Object storage service for virtually unlimited data.

**Characteristics**:
- **Scalable**: Store any amount of data
- **Durable**: 99.999999999% durability
- **Available**: 99.99% availability
- **Cost-effective**: Pay per GB/month

### S3 Concepts

**Buckets**: Containers for objects
**Objects**: Files (up to 5TB)
**Keys**: Unique identifiers for objects
**Versions**: Multiple versions of objects

### Storage Classes

**Standard**: Frequently accessed data
**Intelligent-Tiering**: Automatic optimization
**IA**: Infrequently accessed data
**Glacier**: Archive storage
**Deep Archive**: Long-term archive

### S3 Best Practices

**Performance**:
- Use multipart uploads for large files
- Enable S3 Transfer Acceleration
- Use CloudFront for global access
- Optimize key names for performance

**Security**:
- Enable bucket policies
- Use encryption at rest and in transit
- Configure access logging
- Use IAM policies for fine-grained access

## 4. Lambda

### What is Lambda?

**Lambda**: Serverless compute service.

**Benefits**:
- **No servers**: AWS manages infrastructure
- **Pay per use**: Pay only for execution time
- **Auto scaling**: Automatic scaling
- **Event-driven**: Respond to events

### Lambda Concepts

**Functions**: Code that runs in response to events
**Triggers**: Events that invoke functions
**Layers**: Shared code and dependencies
**Concurrency**: Number of simultaneous executions

### Use Cases

**Event processing**:
- S3 event notifications
- DynamoDB streams
- API Gateway requests
- CloudWatch alarms

**Data processing**:
- Image resizing
- Data validation
- File processing
- Real-time analytics

### Lambda Best Practices

**Performance**:
- Keep functions small and focused
- Use appropriate memory size
- Enable provisioned concurrency
- Optimize cold starts

**Security**:
- Use least privilege IAM roles
- Enable VPC for private resources
- Encrypt environment variables
- Monitor with CloudWatch

## 5. VPC (Virtual Private Cloud)

### What is VPC?

**VPC**: Isolated network environment in AWS.

**Components**:
- **Subnets**: IP address ranges
- **Route tables**: Network routing
- **Internet Gateway**: Internet access
- **NAT Gateway**: Outbound internet access

### VPC Design

**Public subnets**: Internet-facing resources
**Private subnets**: Internal resources
**Database subnets**: Isolated databases
**Bastion hosts**: Secure access

### Network Security

**Security groups**: Stateful firewalls
**Network ACLs**: Stateless firewalls
**VPC flow logs**: Network traffic logging
**VPN/Direct Connect**: Secure connections

### VPC Best Practices

**Design**:
- Use multiple AZs for high availability
- Separate public and private resources
- Use NAT gateways for outbound access
- Implement proper IP addressing

**Security**:
- Restrict security group rules
- Use network ACLs for additional protection
- Enable VPC flow logs
- Monitor network traffic

## 6. IAM (Identity and Access Management)

### What is IAM?

**IAM**: Manage access to AWS services.

**Components**:
- **Users**: Individual people
- **Groups**: Collections of users
- **Roles**: Temporary access
- **Policies**: Access permissions

### IAM Policies

**Structure**:
- **Effect**: Allow or deny
- **Action**: Specific operations
- **Resource**: Target resources
- **Condition**: Additional constraints

**Example**:
\`\`\`json
{
  "Effect": "Allow",
  "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::bucket/*"
}
\`\`\`

### Best Practices

**Security**:
- Use least privilege principle
- Enable MFA for root account
- Regularly rotate access keys
- Use IAM roles instead of keys

**Organization**:
- Group users by function
- Use policy inheritance
- Document access patterns
- Regular access reviews

## 7. RDS (Relational Database Service)

### What is RDS?

**RDS**: Managed relational database service.

**Supported engines**:
- **MySQL**: Open-source relational
- **PostgreSQL**: Advanced open-source
- **SQL Server**: Microsoft database
- **Oracle**: Enterprise database
- **Aurora**: AWS-optimized database

### RDS Features

**High availability**:
- **Multi-AZ**: Standby in different AZ
- **Read replicas**: Read scaling
- **Automated backups**: Point-in-time recovery
- **Maintenance windows**: Updates without downtime

### Database Design

**Instance selection**:
- **db.t**: Burstable performance
- **db.r**: Memory optimized
- **db.m**: General purpose
- **db.g**: Storage optimized

**Storage options**:
- **General Purpose SSD**: Balanced performance
- **Provisioned IOPS**: High performance
- **Magnetic**: Legacy storage

### RDS Best Practices

**Performance**:
- Right-size instances
- Use read replicas for scaling
- Enable enhanced monitoring
- Optimize queries

**Security**:
- Use VPC for network isolation
- Enable encryption at rest
- Use SSL for data in transit
- Implement proper access controls

## 8. DynamoDB

### What is DynamoDB?

**DynamoDB**: NoSQL database service.

**Characteristics**:
- **Fast**: Single-digit millisecond latency
- **Scalable**: Virtually unlimited throughput
- **Flexible**: Schema-less design
- **Durable**: Multi-AZ replication

### DynamoDB Concepts

**Tables**: Collections of items
**Items**: Groups of attributes
**Attributes**: Key-value pairs
**Primary keys**: Unique identifiers

### Data Models

**Simple primary key**: One attribute (partition key)
**Composite primary key**: Two attributes (partition + sort key)

### Best Practices

**Performance**:
- Use appropriate primary keys
- Distribute traffic evenly
- Use provisioned throughput
- Enable DAX for caching

**Cost optimization**:
- Use on-demand pricing
- Enable TTL for data expiration
- Use appropriate capacity
- Monitor storage usage

## 9. CloudFormation

### What is CloudFormation?

**CloudFormation**: Infrastructure as code service.

**Benefits**:
- **Automation**: Repeatable deployments
- **Version control**: Track changes
- **Documentation**: Self-documenting
- **Consistency**: Standardized resources

### Templates

**Format**: YAML or JSON
**Resources**: AWS components
**Parameters**: Input variables
**Outputs**: Return values

**Example**:
\`\`\`yaml
Resources:
  MyBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: my-unique-bucket
\`\`\`

### Best Practices

**Design**:
- Use nested stacks for complexity
- Implement change sets for safety
- Use parameters for flexibility
- Enable rollback protection

**Security**:
- Use IAM roles for execution
- Validate templates
- Test in non-production
- Monitor stack events

## 10. Auto Scaling

### What is Auto Scaling?

**Auto Scaling**: Automatically adjust capacity.

**Components**:
- **Scaling groups**: Collection of instances
- **Launch templates**: Instance configuration
- **Scaling policies**: When to scale
- **Health checks**: Monitor instance health

### Scaling Policies

**Dynamic scaling**:
- **Target tracking**: Maintain target metric
- **Simple scaling**: Fixed adjustments
- **Step scaling**: Variable adjustments

**Predictive scaling**:
- **Machine learning**: Predict future traffic
- **Schedule-based**: Time-based scaling
- **Hybrid**: Combine approaches

### Best Practices

**Configuration**:
- Use multiple AZs
- Set appropriate cooldowns
- Monitor scaling activities
- Test scaling policies

**Optimization**:
- Use instance types efficiently
- Implement health checks
- Monitor costs
- Adjust based on usage patterns

## 11. CloudWatch

### What is CloudWatch?

**CloudWatch**: Monitoring and observability service.

**Features**:
- **Metrics**: Performance data
- **Alarms**: Automated notifications
- **Logs**: Centralized logging
- **Dashboards**: Visualizations

### Monitoring

**Key metrics**:
- **CPU utilization**: Processing power
- **Memory usage**: Memory consumption
- **Network traffic**: Data transfer
- **Disk I/O**: Storage performance

### Best Practices

**Implementation**:
- Monitor critical metrics
- Set appropriate alarm thresholds
- Use custom metrics for applications
- Create useful dashboards

**Optimization**:
- Use metric filters
- Implement log aggregation
- Set up automated responses
- Regular review and adjustment

## 12. Cost Optimization

### Cost Principles

**Pay for value**: Only pay for what you use
**Right-size resources**: Use appropriate sizes
**Use spot instances**: Save on compute
**Implement tagging**: Track costs by project

### Cost Management Tools

**AWS Cost Explorer**: Analyze costs
**AWS Budgets**: Set spending limits
**AWS Trusted Advisor**: Optimization recommendations
**AWS Compute Optimizer**: Instance recommendations

### Optimization Strategies

**Compute**:
- Use spot instances for flexible workloads
- Implement auto scaling
- Right-size instances
- Use reserved instances for steady workloads

**Storage**:
- Use appropriate storage classes
- Implement lifecycle policies
- Use S3 Intelligent-Tiering
- Clean up unused resources

**Network**:
- Use CloudFront for CDN
- Optimize data transfer
- Use regional endpoints
- Implement compression

## 13. Security Best Practices

### Security Fundamentals

**Defense in depth**: Multiple security layers
**Least privilege**: Minimum necessary access
**Encryption**: Protect data everywhere
**Monitoring**: Detect and respond to threats

### AWS Security Services

**IAM**: Identity and access management
**Security Hub**: Centralized security
**GuardDuty**: Threat detection
**Inspector**: Vulnerability assessment

### Implementation

**Network security**:
- Use VPC with private subnets
- Configure security groups properly
- Implement network ACLs
- Use VPN/Direct Connect

**Data security**:
- Enable encryption at rest
- Use SSL/TLS in transit
- Implement key management
- Regular security audits

## 14. High Availability

### HA Architecture

**Multi-AZ**: Distribute across availability zones
**Load balancing**: Distribute traffic
**Failover**: Automatic recovery
**Monitoring**: Detect failures quickly

### Implementation

**Database**:
- Use Multi-AZ deployments
- Implement read replicas
- Enable automated backups
- Test failover procedures

**Compute**:
- Use Auto Scaling groups
- Distribute across AZs
- Implement health checks
- Use load balancers

### Best Practices

**Design**:
- No single points of failure
- Automated recovery procedures
- Regular testing
- Documentation

**Monitoring**:
- Health checks
- Performance metrics
- Error rates
- Capacity planning

## 15. Disaster Recovery

### DR Strategies

**Backup and restore**: Simple, slow recovery
**Pilot light**: Minimal resources ready
**Warm standby**: Partially running environment
**Multi-site**: Full active-active

### Implementation

**Backup**:
- Regular automated backups
- Cross-region replication
- Test restoration procedures
- Document recovery steps

**Recovery**:
- Define RTO/RPO requirements
- Implement automated failover
- Test recovery procedures
- Train response teams

### Best Practices

**Planning**:
- Define recovery objectives
- Document procedures
- Regular testing
- Team training

**Implementation**:
- Use AWS Backup
- Implement cross-region replication
- Use Route 53 for failover
- Monitor recovery metrics

## 16. Migration Strategies

### Migration Approaches

**Rehost**: Lift and shift
**Replatform**: Minor optimizations
**Repurchase**: Move to SaaS
**Refactor**: Rebuild for cloud

### Migration Process

**Assessment**:
- Inventory applications
- Analyze dependencies
- Estimate costs
- Plan timeline

**Execution**:
- Proof of concept
- Pilot migration
- Full migration
- Optimization

### Best Practices

**Planning**:
- Start with non-critical applications
- Use migration tools
- Plan for rollback
- Monitor closely

**Execution**:
- Test thoroughly
- Communicate with stakeholders
- Document everything
- Optimize post-migration

## 17. Serverless Architecture

### Serverless Components

**Lambda**: Compute functions
**API Gateway**: HTTP endpoints
**DynamoDB**: Database
**S3**: Storage
**SNS/SQS**: Messaging

### Benefits

**Cost**: Pay per execution
**Scalability**: Automatic scaling
**Operations**: No server management
**Speed**: Faster development

### Implementation

**Design patterns**:
- Event-driven architecture
- Microservices
- API-first design
- Event sourcing

**Best practices**:
- Keep functions small
- Use appropriate timeouts
- Implement error handling
- Monitor and log

## 18. Containers on AWS

### Container Services

**ECS**: Elastic Container Service
**EKS**: Elastic Kubernetes Service
**Fargate**: Serverless containers
**ECR**: Elastic Container Registry

### Implementation

**ECS**:
- Task definitions
- Services
- Clusters
- Load balancers

**EKS**:
- Kubernetes clusters
- Managed control plane
- Worker nodes
- Add-ons

### Best Practices

**Security**:
- Use IAM roles for tasks
- Scan images for vulnerabilities
- Use private repositories
- Network isolation

**Performance**:
- Right-size containers
- Use appropriate instance types
- Implement health checks
- Monitor resource usage

## 19. Real-World Examples

### E-commerce Platform

**Architecture**:
- **Frontend**: CloudFront + S3
- **API**: API Gateway + Lambda
- **Database**: DynamoDB + RDS
- **Search**: OpenSearch
- **Queue**: SQS

**Benefits**:
- Scalable for traffic spikes
- Cost-effective for variable load
- High availability
- Fast performance

### Data Processing Pipeline

**Architecture**:
- **Ingestion**: Kinesis
- **Processing**: Lambda + ECS
- **Storage**: S3 + Redshift
- **Monitoring**: CloudWatch
- **Alerting**: SNS

**Benefits**:
- Real-time processing
- Scalable storage
- Cost optimization
- Reliable processing

### Microservices Application

**Architecture**:
- **API**: API Gateway
- **Services**: Lambda + ECS
- **Database**: DynamoDB
- **Cache**: ElastiCache
- **Messaging**: SQS

**Benefits**:
- Independent scaling
- Fault isolation
- Technology flexibility
- Faster development

## 20. Best Practices Summary

### Design Principles

**Security first**: Implement security from start
**Cost awareness**: Monitor and optimize costs
**Automation**: Use infrastructure as code
**Monitoring**: Observe everything

### Operational Excellence

**Automation**: Automate repetitive tasks
**Documentation**: Document architectures
**Testing**: Test thoroughly
**Review**: Regular architecture reviews

### Continuous Improvement

**Learning**: Stay updated with AWS services
**Optimization**: Regular cost and performance reviews
**Innovation**: Experiment with new services
**Sharing**: Share knowledge with team

## 21. Common Pitfalls

### Mistakes to Avoid

**Over-provisioning**: Using too large instances
**Ignoring costs**: Not monitoring spending
**Poor security**: Weak access controls
**No monitoring**: Missing visibility

### How to Avoid

**Planning**:
- Understand requirements
- Plan for growth
- Consider costs
- Design for security

**Implementation**:
- Start small
- Monitor closely
- Optimize gradually
- Document decisions

### Recovery

**When things go wrong**:
- Identify root cause
- Implement fixes
- Monitor closely
- Learn from mistakes

## 22. Future Trends

### Emerging Services

**Machine Learning**: SageMaker, Bedrock
**IoT**: IoT Core, Greengrass
**Quantum**: Braket
**Blockchain**: Managed Blockchain

### Architecture Evolution

**Serverless first**: Default to serverless
**Edge computing**: Process closer to users
**AI integration**: AI-powered operations
**Sustainability**: Green computing

### Skills Development

**Technical skills**:
- Service expertise
- Architecture patterns
- Security practices
- Cost optimization

**Soft skills**:
- Communication
- Problem-solving
- Business understanding
- Project management

## 16. Advanced Architecture

### E-Commerce Platform Design

**Scalable e-commerce architecture**:
- **Load balancing**: Distribute traffic across multiple instances
- **Auto Scaling**: Handle traffic spikes during sales
- **CDN**: Global content delivery for static assets
- **Database**: Multi-AZ RDS for high availability
- **Cache**: ElastiCache for session and product data
- **Queue**: SQS for order processing

**Key components**:
- **Web tier**: EC2 instances with Auto Scaling
- **Application tier**: Load balanced services
- **Database tier**: RDS with read replicas
- **Search tier**: CloudSearch or Elasticsearch
- **Payment tier**: PCI compliant processing
- **Analytics**: Kinesis for real-time data

**Design considerations**:
- **High availability**: Multi-AZ deployment
- **Performance**: Low latency responses
- **Security**: Data encryption and access control
- **Scalability**: Handle peak loads
- **Cost optimization**: Right-sizing resources

### Data Processing Pipeline

**ETL pipeline architecture**:
- **Data ingestion**: Kinesis streams
- **Data processing**: Lambda functions
- **Data storage**: S3 data lake
- **Data transformation**: Glue ETL jobs
- **Data analysis**: Redshift Spectrum
- **Data visualization**: QuickSight dashboards

**Pipeline stages**:
1. **Ingestion**: Collect data from various sources
2. **Validation**: Ensure data quality and format
3. **Transformation**: Clean and enrich data
4. **Storage**: Store processed data
5. **Analysis**: Generate insights
6. **Visualization**: Present results

**Implementation considerations**:
- **Data quality**: Validation and cleansing
- **Error handling**: Retry and dead letter queues
- **Monitoring**: Pipeline health and performance
- **Security**: Data encryption and access control

### Microservices Architecture

**Microservices on AWS**:
- **API Gateway**: Centralized API management
- **ECS/EKS**: Container orchestration
- **Service discovery**: Cloud Map or Consul
- **Configuration**: Parameter Store or Secrets Manager
- **Logging**: CloudWatch Logs
- **Monitoring**: CloudWatch and X-Ray

**Service communication**:
- **Synchronous**: REST APIs with API Gateway
- **Asynchronous**: SQS and SNS for messaging
- **Event-driven**: EventBridge for event routing
- **Service mesh**: App Mesh for traffic management

**Best practices**:
- **Single responsibility**: Each service does one thing
- **Independent deployment**: Deploy services independently
- **Data isolation**: Separate databases per service
- **Fault tolerance**: Circuit breakers and retries

## 17. Advanced Cost Management

### High-Traffic Cost Optimization

**Cost optimization strategies**:
- **Right-sizing**: Choose appropriate instance types
- **Reserved instances**: Commit to 1-3 years for discounts
- **Spot instances**: Use for fault-tolerant workloads
- **Auto Scaling**: Scale based on demand
- **Serverless**: Pay per use with Lambda

**Architecture optimization**:
- **Multi-AZ vs Single-AZ**: Balance cost and availability
- **Instance selection**: Match workload requirements
- **Storage optimization**: Use appropriate storage classes
- **Data transfer**: Minimize cross-AZ traffic
- **Monitoring**: Track cost drivers

**Cost monitoring tools**:
- **Cost Explorer**: Analyze spending patterns
- **Budgets**: Set spending alerts
- **Trusted Advisor**: Cost optimization recommendations
- **Compute Optimizer**: Instance right-sizing suggestions

### Cost Monitoring and Alerts

**Monitoring setup**:
- **Budget creation**: Set monthly spending limits
- **Alert configuration**: Notify when thresholds exceeded
- **Cost allocation**: Track spending by project/team
- **Forecasting**: Predict future costs

**Alert strategies**:
- **Absolute thresholds**: Fixed spending limits
- **Relative thresholds**: Percentage increases
- **Anomaly detection**: Unusual spending patterns
- **Forecast alerts**: Predicted overspending

### Performance vs Cost Balance

**Trade-off analysis**:
- **Performance requirements**: Response time, throughput
- **Cost constraints**: Budget limitations
- **Business impact**: Revenue vs infrastructure costs
- **User experience**: Performance affects satisfaction

**Optimization techniques**:
- **Performance testing**: Measure actual requirements
- **Cost modeling**: TCO analysis
- **Benchmarking**: Compare alternatives
- **Continuous optimization**: Regular review and adjustment`,
    questions: [
      // AWS Fundamentals
      { id: "aws-1", text: "What is AWS?", difficulty: "easy" },
      { id: "aws-2", text: "What are the core AWS services?", difficulty: "medium" },
      { id: "aws-3", text: "What is the AWS global infrastructure?", difficulty: "medium" },
      
      // EC2
      { id: "aws-4", text: "What is EC2?", difficulty: "easy" },
      { id: "aws-5", text: "How do you choose EC2 instance types?", difficulty: "medium" },
      { id: "aws-6", text: "What are EC2 best practices?", difficulty: "medium" },
      
      // S3
      { id: "aws-7", text: "What is S3?", difficulty: "easy" },
      { id: "aws-8", text: "What are S3 storage classes?", difficulty: "medium" },
      { id: "aws-9", text: "What are S3 best practices?", difficulty: "medium" },
      
      // Lambda
      { id: "aws-10", text: "What is Lambda?", difficulty: "easy" },
      { id: "aws-11", text: "What are Lambda use cases?", difficulty: "medium" },
      { id: "aws-12", text: "What are Lambda best practices?", difficulty: "medium" },
      
      // VPC
      { id: "aws-13", text: "What is VPC?", difficulty: "easy" },
      { id: "aws-14", text: "How do you design a VPC?", difficulty: "medium" },
      { id: "aws-15", text: "What are VPC security best practices?", difficulty: "hard" },
      
      // IAM
      { id: "aws-16", text: "What is IAM?", difficulty: "easy" },
      { id: "aws-17", text: "How do IAM policies work?", difficulty: "medium" },
      { id: "aws-18", text: "What are IAM best practices?", difficulty: "medium" },
      
      // RDS
      { id: "aws-19", text: "What is RDS?", difficulty: "easy" },
      { id: "aws-20", text: "How do you ensure RDS high availability?", difficulty: "medium" },
      { id: "aws-21", text: "How do you choose RDS instances?", difficulty: "medium" },
      
      // DynamoDB
      { id: "aws-22", text: "What is DynamoDB?", difficulty: "easy" },
      { id: "aws-23", text: "What are DynamoDB data models?", difficulty: "medium" },
      { id: "aws-24", text: "What are DynamoDB best practices?", difficulty: "hard" },
      
      // CloudFormation
      { id: "aws-25", text: "What is CloudFormation?", difficulty: "easy" },
      { id: "aws-26", text: "How do you write CloudFormation templates?", difficulty: "medium" },
      { id: "aws-27", text: "What are CloudFormation best practices?", difficulty: "medium" },
      
      // Auto Scaling
      { id: "aws-28", text: "What is Auto Scaling?", difficulty: "easy" },
      { id: "aws-29", text: "What are Auto Scaling policies?", difficulty: "medium" },
      { id: "aws-30", text: "What are Auto Scaling best practices?", difficulty: "medium" },
      
      // CloudWatch
      { id: "aws-31", text: "What is CloudWatch?", difficulty: "easy" },
      { id: "aws-32", text: "What metrics should you monitor?", difficulty: "medium" },
      { id: "aws-33", text: "What are CloudWatch best practices?", difficulty: "medium" },
      
      // Cost Optimization
      { id: "aws-34", text: "What are AWS cost optimization principles?", difficulty: "medium" },
      { id: "aws-35", text: "What tools does AWS provide for cost management?", difficulty: "medium" },
      { id: "aws-36", text: "How do you optimize AWS costs?", difficulty: "hard" },
      
      // Security
      { id: "aws-37", text: "What are AWS security fundamentals?", difficulty: "medium" },
      { id: "aws-38", text: "What AWS services provide security?", difficulty: "medium" },
      { id: "aws-39", text: "How do you implement AWS security best practices?", difficulty: "hard" },
      
      // High Availability
      { id: "aws-40", text: "What is high availability in AWS?", difficulty: "medium" },
      { id: "aws-41", text: "How do you implement HA for databases?", difficulty: "medium" },
      { id: "aws-42", text: "What are HA best practices?", difficulty: "medium" },
      
      // Disaster Recovery
      { id: "aws-43", text: "What are disaster recovery strategies?", difficulty: "medium" },
      { id: "aws-44", text: "How do you implement DR in AWS?", difficulty: "hard" },
      { id: "aws-45", text: "What are DR best practices?", difficulty: "medium" },
      
      // Migration
      { id: "aws-46", text: "What are AWS migration strategies?", difficulty: "medium" },
      { id: "aws-47", text: "How do you plan an AWS migration?", difficulty: "hard" },
      { id: "aws-48", text: "What are migration best practices?", difficulty: "medium" },
      
      // Serverless
      { id: "aws-49", text: "What are serverless components in AWS?", difficulty: "medium" },
      { id: "aws-50", text: "What are serverless benefits and challenges?", difficulty: "medium" },
      { id: "aws-51", text: "What are serverless best practices?", difficulty: "hard" },
      
      // Containers
      { id: "aws-52", text: "What container services does AWS provide?", difficulty: "medium" },
      { id: "aws-53", text: "How do you implement ECS vs EKS?", difficulty: "medium" },
      { id: "aws-54", text: "What are container best practices?", difficulty: "medium" },
      
      // Advanced - Architecture
      { id: "aws-55", text: "How would you design a scalable e-commerce platform on AWS?", difficulty: "hard" },
      { id: "aws-56", text: "How would you design a data processing pipeline on AWS?", difficulty: "hard" },
      { id: "aws-57", text: "How would you design a microservices architecture on AWS?", difficulty: "hard" },
      
      // Advanced - Cost
      { id: "aws-58", text: "How would you optimize costs for a high-traffic application?", difficulty: "hard" },
      { id: "aws-59", text: "How would you implement cost monitoring and alerts?", difficulty: "hard" },
      { id: "aws-60", text: "How would you balance performance and cost in AWS?", difficulty: "hard" }
    ]
  };
