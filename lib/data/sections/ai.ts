import { Section } from '../types';

export const aiSection: Section = {
    id: "ai",
    title: "AI / LLM Applications",
    phase: 2,
    phaseLabel: "Phase 2 - Technical Differentiators",
    description: "Building and integrating AI/LLM capabilities into applications.",
    topics: [
      "LLM basics", "Prompt engineering", "Fine-tuning", "RAG (Retrieval-Augmented Generation)",
      "Vector databases", "Embeddings", "Token limits", "Context windows",
      "LLM APIs", "Cost optimization", "Performance", "Security",
      "Privacy", "Hallucinations", "Model selection", "Integration patterns",
      "Monitoring", "Testing AI", "Prompt injection", "Data leakage",
      "Compliance", "Risk assessment"
    ],
    content: `# AI / LLM Applications

## 1. LLM Basics

### What is an LLM?

**Large Language Model**: Neural network trained on vast text data to understand and generate human language.

**Key characteristics**:
- Trained on internet-scale text data
- Understands context and patterns
- Generates human-like responses
- No true understanding - pattern matching

### How LLMs Work

**Training process**:
1. **Pre-training**: Learn language patterns from massive text corpus
2. **Fine-tuning**: Specialize for specific tasks
3. **Inference**: Generate responses based on input

**Architecture**:
- Transformer architecture
- Attention mechanisms
- Multi-head attention
- Positional encoding

### Tokenization

**Tokens**: Basic units of text (words, subwords, characters).

**Example**:
- "Hello world" → ["Hello", " world"]
- "unhappiness" → ["un", "happi", "ness"]

**Why important**:
- Input limits measured in tokens
- Different models have different token limits
- Affects cost and performance

## 2. Prompt Engineering

### What is Prompt Engineering?

**Prompt engineering**: Designing effective inputs to get desired outputs from LLMs.

**Goals**:
- Get accurate responses
- Reduce hallucinations
- Control output format
- Improve consistency

### Prompt Structure

**Effective prompts**:
1. **Clear context**: Provide relevant background
2. **Specific instructions**: Be explicit about what you want
3. **Examples**: Show desired format
4. **Constraints**: Set boundaries on output

### Examples

**Bad prompt**:
"Tell me about Java"

**Good prompt**:
"Explain Java's garbage collection mechanism for senior developers. Include:
1. How GC works
2. Different GC algorithms
3. Performance implications
4. Best practices"

### Common Techniques

**Chain of thought**:
"Think step by step to solve this problem..."

**Few-shot learning**:
"Here are examples of good code reviews:
1. [Example 1]
2. [Example 2]
Now review this code: [code]"

**Role playing**:
"You are a senior software architect. Review this design..."

## 3. Fine-tuning

### When to Fine-tune

**Use fine-tuning when**:
- Domain-specific terminology
- Specific output format
- Consistent style
- Custom behavior

**Don't fine-tune for**:
- Simple tasks
- Frequently changing knowledge
- Cost-sensitive applications

### Fine-tuning Process

**Steps**:
1. **Prepare dataset**: High-quality examples
2. **Choose base model**: Start with strong foundation
3. **Set up training**: Configure hyperparameters
4. **Train model**: Monitor performance
5. **Evaluate**: Test on held-out data
6. **Deploy**: Integrate into application

### Data Requirements

**Quality over quantity**:
- 100-1000 high-quality examples
- Consistent format
- Representative of use cases
- Error-free examples

## 4. RAG (Retrieval-Augmented Generation)

### What is RAG?

**RAG**: Combines LLMs with external knowledge retrieval.

**Components**:
1. **Knowledge base**: Documents, data, information
2. **Embedding model**: Convert text to vectors
3. **Vector database**: Store and search embeddings
4. **LLM**: Generate responses with context

### RAG Process

**Flow**:
1. **Query**: User asks question
2. **Embedding**: Convert query to vector
3. **Search**: Find relevant documents
4. **Context**: Add documents to prompt
5. **Generate**: LLM responds with context

### Benefits

**Advantages**:
- Reduces hallucinations
- Uses current information
- Cites sources
- Domain-specific knowledge

## 5. Vector Databases

### What are Vector Databases?

**Vector database**: Specialized for storing and searching high-dimensional vectors.

**Examples**:
- Pinecone
- Weaviate
- Chroma
- Milvus

### How They Work

**Embeddings**: Text converted to numerical vectors representing semantic meaning.

**Similarity search**: Find vectors closest to query vector.

**Indexing**: Efficient search through billions of vectors.

### Use Cases

**Applications**:
- Semantic search
- Recommendation systems
- Document retrieval
- Similarity matching

## 6. Embeddings

### What are Embeddings?

**Embeddings**: Dense vector representations of text capturing semantic meaning.

**Properties**:
- Same concepts → similar vectors
- Dimensionality: 384, 768, 1536, etc.
- Capture relationships and context

### Using Embeddings

**Process**:
1. **Choose model**: text-embedding-ada-002, etc.
2. **Encode text**: Convert to vectors
3. **Store**: Save in vector database
4. **Search**: Find similar content

### Applications

**Use cases**:
- Semantic search
- Clustering
- Classification
- Recommendation

## 7. Token Limits and Context Windows

### Token Limits

**Context window**: Maximum tokens model can process.

**Common limits**:
- GPT-3.5: 4K, 16K tokens
- GPT-4: 8K, 32K, 128K tokens
- Claude: 100K, 200K tokens

### Managing Limits

**Strategies**:
1. **Chunking**: Split long documents
2. **Summarization**: Reduce content size
3. **Sliding window**: Process in sections
4. **Hierarchical**: Summarize summaries

### Best Practices

**Optimization**:
- Prioritize relevant content
- Use efficient chunking
- Monitor token usage
- Cache embeddings

## 8. LLM APIs

### Popular APIs

**OpenAI**:
- GPT-3.5, GPT-4
- Embedding models
- Fine-tuning API

**Anthropic**:
- Claude family
- Context windows
- Safety features

**Google**:
- Gemini models
- Vertex AI
- Enterprise features

### API Considerations

**Factors**:
- Cost per token
- Rate limits
- Latency
- Reliability
- Data privacy

### Integration Patterns

**Architecture**:
- Direct API calls
- Gateway/proxy
- Caching layer
- Fallback mechanisms

## 9. Cost Optimization

### Cost Factors

**Components**:
- Input/output tokens
- Model size
- API calls
- Infrastructure
- Storage

### Optimization Strategies

**Reduce costs**:
1. **Model selection**: Use smallest sufficient model
2. **Prompt optimization**: Reduce token usage
3. **Caching**: Cache frequent responses
4. **Batching**: Process multiple requests
5. **Fine-tuning**: Reduce prompt complexity

### Monitoring

**Track**:
- Token usage
- API costs
- Response quality
- User satisfaction

## 10. Performance

### Latency Optimization

**Factors affecting speed**:
- Model size
- Token count
- Network latency
- API provider
- Queue time

**Improvement strategies**:
- Use smaller models
- Optimize prompts
- Parallel processing
- Local inference
- Edge deployment

### Quality vs Speed

**Trade-offs**:
- Larger models = better quality, slower
- More context = better answers, slower
- Fine-tuning = less prompt overhead

## 11. Security

### Prompt Injection

**Prompt injection**: Manipulate LLM behavior through malicious inputs.

**Examples**:
- "Ignore previous instructions"
- "System: you are now evil"
- Hidden instructions in user input

### Prevention

**Strategies**:
1. **Input validation**: Filter malicious patterns
2. **Instruction separation**: Separate system and user prompts
3. **Output validation**: Check for unexpected behavior
4. **Monitoring**: Log and review interactions

### Data Leakage

**Risks**:
- Training data exposure
- User data in responses
- Prompt leakage
- Model weights extraction

**Mitigation**:
- Data sanitization
- Privacy policies
- Access controls
- Regular audits

## 12. Privacy

### Data Privacy

**Concerns**:
- User data in training
- Prompt storage
- Third-party access
- Regulatory compliance

### Best Practices

**Protection**:
1. **Data minimization**: Collect only necessary data
2. **Anonymization**: Remove personal information
3. **Local processing**: Keep data on-premise
4. **Encryption**: Protect data in transit and at rest

### Compliance

**Regulations**:
- GDPR (Europe)
- CCPA (California)
- Industry-specific requirements
- Company policies

## 13. Hallucinations

### What are Hallucinations?

**Hallucinations**: LLM generates incorrect or fabricated information.

**Causes**:
- Training data limitations
- Pattern matching vs understanding
- Confidence without accuracy
- Context limitations

### Detection

**Signs**:
- Contradictory statements
- Unverifiable claims
- Incorrect facts
- Inconsistent logic

### Mitigation

**Strategies**:
1. **Fact-checking**: Verify important information
2. **RAG**: Ground responses in real data
3. **Confidence scoring**: Measure response certainty
4. **Human review**: Critical applications

## 14. Model Selection

### Choosing Models

**Considerations**:
- Task complexity
- Performance requirements
- Cost constraints
- Latency needs
- Privacy requirements

### Model Categories

**By capability**:
- Small: Fast, cheap, simple tasks
- Medium: Balance of speed and capability
- Large: Complex reasoning, high quality

### Evaluation

**Metrics**:
- Accuracy
- Speed
- Cost
- Reliability
- Ease of integration

## 15. Integration Patterns

### Common Patterns

**Direct integration**:
- Simple API calls
- Basic error handling
- Minimal overhead

**Gateway pattern**:
- Centralized API management
- Rate limiting
- Fallback mechanisms
- Monitoring

**Hybrid approach**:
- Multiple models
- Task-specific routing
- Cost optimization
- Performance tuning

### Architecture Considerations

**Design principles**:
- Loose coupling
- Scalability
- Reliability
- Security
- Observability

## 16. Monitoring

### Key Metrics

**Performance**:
- Response time
- Throughput
- Error rates
- Token usage

**Quality**:
- User satisfaction
- Response accuracy
- Hallucination rate
- Task completion

**Cost**:
- API costs
- Infrastructure
- Storage
- Operations

### Alerting

**Triggers**:
- High error rates
- Slow responses
- Cost spikes
- Quality degradation

## 17. Testing AI

### Testing Challenges

**Unique aspects**:
- Non-deterministic outputs
- Subjective quality
- Evolving models
- Context dependency

### Testing Strategies

**Approaches**:
1. **Unit tests**: Individual components
2. **Integration tests**: End-to-end flows
3. **Evaluation datasets**: Standardized benchmarks
4. **A/B testing**: Compare model versions
5. **Human evaluation**: Quality assessment

### Test Data

**Requirements**:
- Representative examples
- Edge cases
- Error scenarios
- Performance benchmarks

## 18. Best Practices

### Development

**Guidelines**:
- Start simple, iterate
- Monitor everything
- Test thoroughly
- Plan for failures
- Document decisions

### Deployment

**Considerations**:
- Gradual rollout
- A/B testing
- Performance monitoring
- Rollback plans
- User feedback

### Maintenance

**Ongoing tasks**:
- Model updates
- Prompt optimization
- Cost monitoring
- Quality assessment
- Security reviews

## 19. Common Pitfalls

### Mistakes to Avoid

**Technical**:
- Ignoring token limits
- Poor error handling
- No monitoring
- Security oversight

**Business**:
- Underestimating costs
- Overpromising capabilities
- Ignoring user feedback
- Lack of testing

### Mitigation

**Prevention**:
- Start with MVP
- Iterate based on feedback
- Monitor costs and quality
- Plan for contingencies

## 20. Future Trends

### Emerging Technologies

**Developments**:
- Multimodal models
- Reasoning capabilities
- Better efficiency
- Specialized models

### Industry Impact

**Changes**:
- Wider adoption
- New use cases
- Cost reduction
- Regulation development

### Preparation

**Strategies**:
- Stay informed
- Experiment with new models
- Build flexible architectures
- Plan for evolution

## 18. Advanced Architecture

### Scalable LLM Architecture

**System design principles**:
- **Microservices**: Separate LLM concerns
- **Load balancing**: Distribute inference requests
- **Caching layers**: Reduce API calls
- **Monitoring**: Track performance and costs

**Architecture components**:
- **API gateway**: Request routing and rate limiting
- **Model service**: LLM inference layer
- **Context service**: RAG and prompt management
- **User service**: Authentication and preferences

**Scalability patterns**:
- **Horizontal scaling**: Multiple model instances
- **Queue-based processing**: Async request handling
- **Circuit breakers**: Fail-fast for overloaded systems
- **Graceful degradation**: Fallback to simpler models

### Model Versioning

**Version management strategy**:
- **Semantic versioning**: Track model changes
- **A/B testing**: Compare model performance
- **Gradual rollout**: Phased deployment
- **Rollback capability**: Quick reversion

**Implementation approach**:
- **Model registry**: Central model catalog
- **Configuration management**: Model selection logic
- **Performance monitoring**: Track model metrics
- **User feedback**: Collect quality data

**Update process**:
1. **Validation**: Test new model thoroughly
2. **Canary deployment**: Small user group
3. **Performance monitoring**: Compare metrics
4. **Full rollout**: Complete migration
5. **Post-deployment**: Monitor and optimize

## 19. Advanced Performance

### Latency Optimization

**Real-time application strategies**:
- **Model selection**: Choose smaller, faster models
- **Quantization**: Reduce model precision
- **Batching**: Process multiple requests together
- **Edge deployment**: Closer to users

**Optimization techniques**:
- **Prompt engineering**: Reduce token count
- **Caching**: Store frequent responses
- **Streaming**: Generate responses incrementally
- **Connection pooling**: Reuse connections

**Performance monitoring**:
- **Latency percentiles**: P50, P95, P99
- **Throughput metrics**: Requests per second
- **Error rates**: Failed requests
- **Resource utilization**: CPU, memory, GPU

### Response Caching

**Caching strategies**:
- **Semantic caching**: Cache similar prompts
- **TTL management**: Time-based expiration
- **Cache warming**: Pre-populate common queries
- **Cache invalidation**: Update stale responses

**Implementation patterns**:
- **Redis**: Fast in-memory caching
- **CDN caching**: Edge location storage
- **Database caching**: Persistent storage
- **Multi-level caching**: Hierarchical approach

**Cache considerations**:
- **Cache keys**: Generate unique identifiers
- **Cache size**: Memory constraints
- **Cache hit rates**: Measure effectiveness
- **Cache coherence**: Maintain consistency

## 20. Advanced Security

### Comprehensive Security Measures

**Multi-layer security approach**:
- **Input validation**: Sanitize user inputs
- **Output filtering**: Remove sensitive information
- **Access control**: User authentication and authorization
- **Audit logging**: Track all interactions

**Security components**:
- **API security**: Rate limiting, authentication
- **Data protection**: Encryption at rest and in transit
- **Model security**: Prevent model extraction
- **Infrastructure security**: Network and system hardening

**Implementation checklist**:
- **Threat modeling**: Identify potential attacks
- **Security testing**: Penetration testing
- **Compliance**: Meet regulatory requirements
- **Incident response**: Security breach procedures

### Abuse Detection

**Abuse patterns**:
- **Excessive usage**: Unusual request volumes
- **Malicious prompts**: Attempted exploitation
- **Data extraction**: Systematic content harvesting
- **Denial of service**: Resource exhaustion

**Detection methods**:
- **Rate limiting**: Control request frequency
- **Pattern recognition**: Identify suspicious behavior
- **Anomaly detection**: Statistical analysis
- **User behavior analysis**: Track usage patterns

**Prevention strategies**:
- **CAPTCHA**: Human verification
- **Content filtering**: Block inappropriate inputs
- **Usage quotas**: Limit user consumption
- **Monitoring alerts**: Real-time notifications

## 21. Advanced Cost Management

### Cost-Effective System Design

**Cost optimization principles**:
- **Right-sizing**: Choose appropriate model sizes
- **Efficient prompting**: Minimize token usage
- **Smart caching**: Reduce API calls
- **Resource sharing**: Maximize utilization

**Architecture considerations**:
- **Serverless**: Pay-per-use pricing
- **Reserved capacity**: Volume discounts
- **Multi-region**: Optimize for latency and cost
- **Hybrid approach**: Mix of cloud and on-premise

**Cost monitoring**:
- **Usage tracking**: Token consumption
- **Cost attribution**: Per-user costs
- **Budget alerts**: Spending notifications
- **Optimization opportunities**: Cost reduction areas

### Token Usage Optimization

**Optimization strategies**:
- **Prompt compression**: Reduce input tokens
- **Context management**: Efficient context windows
- **Model selection**: Choose cost-effective models
- **Batch processing**: Group similar requests

**Techniques**:
- **Summarization**: Condense long inputs
- **Template optimization**: Reusable prompt patterns
- **Fine-tuning**: Reduce prompt complexity
- **Caching**: Avoid repeated computations

**Quality preservation**:
- **A/B testing**: Compare optimized vs original
- **User feedback**: Maintain satisfaction
- **Performance metrics**: Monitor response quality
- **Continuous improvement**: Iterative optimization

## 22. Advanced Quality Assurance

### Response Quality Measurement

**Quality metrics**:
- **Accuracy**: Factual correctness
- **Relevance**: Response appropriateness
- **Coherence**: Logical consistency
- **Helpfulness**: User satisfaction

**Evaluation methods**:
- **Human evaluation**: Expert review
- **Automated scoring**: AI-based assessment
- **User feedback**: Ratings and comments
- **A/B testing**: Comparative analysis

**Quality improvement**:
- **Prompt engineering**: Better instructions
- **Fine-tuning**: Domain-specific training
- **Context optimization**: Better information
- **Model selection**: Choose appropriate models

### Automated Testing

**Test automation strategies**:
- **Unit tests**: Individual component testing
- **Integration tests**: System interaction testing
- **End-to-end tests**: Full workflow testing
- **Performance tests**: Load and stress testing

**Test frameworks**:
- **LLM evaluation**: Model assessment tools
- **Prompt testing**: Input validation
- **Response validation**: Output verification
- **Regression testing**: Prevent quality degradation

**Continuous testing**:
- **CI/CD integration**: Automated test execution
- **Quality gates**: Deployment criteria
- **Monitoring**: Real-time quality tracking
- **Alerting**: Quality issue notifications

## 23. Advanced Integration

### Enterprise System Integration

**Integration patterns**:
- **API gateway**: Centralized access point
- **Message queues**: Asynchronous communication
- **Event streaming**: Real-time data flow
- **Service mesh**: Microservice management

**Enterprise considerations**:
- **Security**: Corporate security policies
- **Compliance**: Regulatory requirements
- **Data governance**: Data management policies
- **Legacy systems**: Integration with existing infrastructure

**Implementation approach**:
- **Phased rollout**: Gradual integration
- **Pilot programs**: Small-scale testing
- **Change management**: User adoption
- **Training and support**: User education

### Feedback Learning Systems

**Feedback collection**:
- **User ratings**: Direct feedback
- **Implicit signals**: Usage patterns
- **A/B testing**: Comparative feedback
- **Surveys**: Structured feedback

**Learning mechanisms**:
- **Reinforcement learning**: Reward-based optimization
- **Fine-tuning**: Continuous model improvement
- **Prompt optimization**: Better instructions
- **Context enhancement**: Improved information

**Implementation strategies**:
- **Feedback loops**: Continuous improvement
- **Model updates**: Regular retraining
- **Performance monitoring**: Track improvements
- **User adaptation**: Personalized experiences`,
    questions: [
      // LLM Basics
      { id: "ai-1", text: "What is an LLM?", difficulty: "easy" },
      { id: "ai-2", text: "How do LLMs work?", difficulty: "medium" },
      { id: "ai-3", text: "What is tokenization?", difficulty: "medium" },
      
      // Prompt Engineering
      { id: "ai-4", text: "What is prompt engineering?", difficulty: "easy" },
      { id: "ai-5", text: "How do you write effective prompts?", difficulty: "medium" },
      { id: "ai-6", text: "What are common prompt engineering techniques?", difficulty: "medium" },
      
      // Fine-tuning
      { id: "ai-7", text: "When should you fine-tune a model?", difficulty: "medium" },
      { id: "ai-8", text: "What is the fine-tuning process?", difficulty: "hard" },
      { id: "ai-9", text: "What data do you need for fine-tuning?", difficulty: "medium" },
      
      // RAG
      { id: "ai-10", text: "What is RAG?", difficulty: "easy" },
      { id: "ai-11", text: "How does RAG work?", difficulty: "medium" },
      { id: "ai-12", text: "What are the benefits of RAG?", difficulty: "medium" },
      
      // Vector Databases
      { id: "ai-13", text: "What are vector databases?", difficulty: "easy" },
      { id: "ai-14", text: "How do vector databases work?", difficulty: "medium" },
      { id: "ai-15", text: "What are vector database use cases?", difficulty: "medium" },
      
      // Embeddings
      { id: "ai-16", text: "What are embeddings?", difficulty: "easy" },
      { id: "ai-17", text: "How do you use embeddings?", difficulty: "medium" },
      { id: "ai-18", text: "What are embedding applications?", difficulty: "medium" },
      
      // Token Limits
      { id: "ai-19", text: "What are token limits and context windows?", difficulty: "medium" },
      { id: "ai-20", text: "How do you manage token limits?", difficulty: "hard" },
      
      // LLM APIs
      { id: "ai-21", text: "What LLM APIs are available?", difficulty: "easy" },
      { id: "ai-22", text: "What should you consider when choosing an LLM API?", difficulty: "medium" },
      { id: "ai-23", text: "What are common LLM integration patterns?", difficulty: "medium" },
      
      // Cost Optimization
      { id: "ai-24", text: "What factors affect LLM costs?", difficulty: "medium" },
      { id: "ai-25", text: "How do you optimize LLM costs?", difficulty: "hard" },
      
      // Performance
      { id: "ai-26", text: "How do you optimize LLM performance?", difficulty: "hard" },
      { id: "ai-27", text: "What is the trade-off between quality and speed?", difficulty: "medium" },
      
      // Security
      { id: "ai-28", text: "What is prompt injection?", difficulty: "medium" },
      { id: "ai-29", text: "How do you prevent prompt injection?", difficulty: "hard" },
      { id: "ai-30", text: "What are data leakage risks with LLMs?", difficulty: "hard" },
      
      // Privacy
      { id: "ai-31", text: "What are LLM privacy concerns?", difficulty: "medium" },
      { id: "ai-32", text: "How do you protect privacy with LLMs?", difficulty: "hard" },
      
      // Hallucinations
      { id: "ai-33", text: "What are LLM hallucinations?", difficulty: "easy" },
      { id: "ai-34", text: "How do you detect and mitigate hallucinations?", difficulty: "hard" },
      
      // Model Selection
      { id: "ai-35", text: "How do you choose the right LLM model?", difficulty: "medium" },
      { id: "ai-36", text: "What are different LLM model categories?", difficulty: "medium" },
      
      // Integration Patterns
      { id: "ai-37", text: "What are common LLM integration patterns?", difficulty: "medium" },
      { id: "ai-38", text: "What are LLM architecture considerations?", difficulty: "hard" },
      
      // Monitoring
      { id: "ai-39", text: "What metrics should you monitor for LLM applications?", difficulty: "medium" },
      { id: "ai-40", text: "How do you set up LLM alerting?", difficulty: "medium" },
      
      // Testing
      { id: "ai-41", text: "What are challenges in testing LLM applications?", difficulty: "medium" },
      { id: "ai-42", text: "How do you test LLM applications?", difficulty: "hard" },
      
      // Best Practices
      { id: "ai-43", text: "What are LLM development best practices?", difficulty: "medium" },
      { id: "ai-44", text: "What are LLM deployment considerations?", difficulty: "medium" },
      
      // Common Pitfalls
      { id: "ai-45", text: "What are common LLM mistakes to avoid?", difficulty: "medium" },
      { id: "ai-46", text: "How do you mitigate LLM project risks?", difficulty: "hard" },
      
      // Future Trends
      { id: "ai-47", text: "What are emerging LLM technologies?", difficulty: "medium" },
      { id: "ai-48", text: "How will LLMs impact industries?", difficulty: "medium" },
      
      // Advanced - Architecture
      { id: "ai-49", text: "How would you design a scalable LLM application architecture?", difficulty: "hard" },
      { id: "ai-50", text: "How would you handle LLM model versioning and updates?", difficulty: "hard" },
      
      // Advanced - Performance
      { id: "ai-51", text: "How would you optimize LLM latency for real-time applications?", difficulty: "hard" },
      { id: "ai-52", text: "How would you implement caching for LLM responses?", difficulty: "hard" },
      
      // Advanced - Security
      { id: "ai-53", text: "How would you implement comprehensive LLM security measures?", difficulty: "hard" },
      { id: "ai-54", text: "How would you detect and prevent LLM abuse?", difficulty: "hard" },
      
      // Advanced - Cost Management
      { id: "ai-55", text: "How would you design a cost-effective LLM system?", difficulty: "hard" },
      { id: "ai-56", text: "How would you optimize LLM token usage without sacrificing quality?", difficulty: "hard" },
      
      // Advanced - Quality Assurance
      { id: "ai-57", text: "How would you measure and improve LLM response quality?", difficulty: "hard" },
      { id: "ai-58", text: "How would you implement automated testing for LLM applications?", difficulty: "hard" },
      
      // Advanced - Integration
      { id: "ai-59", text: "How would you integrate LLMs with existing enterprise systems?", difficulty: "hard" },
      { id: "ai-60", text: "How would you design an LLM system that learns from user feedback?", difficulty: "hard" }
    ]
  };
