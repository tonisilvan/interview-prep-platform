import { Section } from '../types';

export const behaviouralSection: Section = {
    id: "behavioural",
    title: "Behavioural / Experience Stories",
    phase: 3,
    phaseLabel: "Phase 3 - Complete Profile",
    description: "Explain who you are, what you seek, and sell projects with clear narrative.",
    topics: [
      "Tell me about yourself", "Why looking for change", "What role looking for",
      "Seniority and ownership", "Technical leadership", "Working with product",
      "Conflict resolution", "Production incidents", "Legacy systems",
      "Refactoring", "Mentoring", "Project ownership", "Decision making",
      "Remote work", "AI/product portfolio narrative"
    ],
    content: `# Behavioural / Experience Stories

## 1. STAR Method

### What is STAR?

**STAR**: Framework for answering behavioral questions.

- **S**ituation: Context
- **T**ask: Challenge/goal
- **A**ction: What you did
- **R**esult: Outcome/impact

### Example STAR Answer

**Question**: "Tell me about a production issue you handled."

**Situation**: "Our payment service went down during Black Friday, affecting 10K transactions/minute."

**Task**: "I needed to restore service quickly while preserving data integrity."

**Action**: "I identified a database connection pool exhaustion, increased pool size, added circuit breaker, and deployed hotfix in 15 minutes."

**Result**: "Service restored, zero data loss, implemented monitoring to prevent recurrence. Reduced similar incidents by 80%."

### Tips for STAR

- Be specific (numbers, metrics)
- Focus on YOUR actions (not "we")
- Show impact (business/technical)
- Keep it concise (2-3 minutes)
- Prepare 5-7 stories covering different scenarios

## 2. About You

### Tell Me About Yourself

**Structure** (2 minutes):
1. **Current role**: "I'm a Senior Backend Engineer at [Company]"
2. **Key achievements**: "Led migration to microservices, reduced latency by 40%"
3. **Technical focus**: "Specialize in distributed systems, Java/Spring, AWS"
4. **What you're looking for**: "Seeking senior/staff role with technical leadership opportunities"

**Don't**: Recite resume, go back to college, talk about personal life.

### Walk Me Through Your Experience

**Structure**:
- Start with current/recent role
- Highlight 2-3 key projects per role
- Show progression (IC → Senior → Lead)
- Connect to role you're applying for

### What Kind of Engineer Are You?

**Answer with**:
- Technical strengths
- Work style
- What motivates you

**Example**: "I'm a backend engineer who loves solving complex distributed systems problems. I thrive in collaborative environments and enjoy mentoring others."

## 3. Strengths and Growth

### Strongest Technical Area

**Answer**:
- Be specific: "Distributed systems" (not "backend")
- Give example: "Built event-driven architecture handling 1M events/day"
- Show depth: "Expertise in Kafka, circuit breakers, eventual consistency"

### Currently Improving

**Answer honestly**:
- Pick real area you're learning
- Show how you're improving
- Connect to role

**Example**: "I'm deepening my knowledge of AI/LLM applications. I've built a RAG system and studying prompt engineering."

### Biggest Strengths

**Answer with examples**:
- "Problem-solving: Debugged complex distributed tracing issue"
- "Communication: Explain technical concepts to non-technical stakeholders"
- "Ownership: See projects through from design to production"

### Area to Grow

**Answer honestly but strategically**:
- Pick real weakness
- Show self-awareness
- Explain how you're addressing it

**Example**: "I'm working on delegating more. I tend to take on too much myself. I'm consciously giving ownership to team members."

## 4. Feedback

### Feedback Received Recently

**Answer**:
- Be specific
- Show you acted on it
- Demonstrate growth mindset

**Example**: "My manager said I should communicate blockers earlier. I now send daily updates and flag risks proactively."

### Changed Mind After Feedback

**Show**:
- You listen to feedback
- You're not defensive
- You adapt

**Example**: "I proposed microservices, but team raised concerns about operational complexity. After discussion, we chose modular monolith. It was the right call."

## 5. Ambiguity and Prioritization

### Handling Ambiguity

**Show you**:
- Ask clarifying questions
- Make assumptions explicit
- Iterate based on feedback
- Deliver incrementally

### Prioritizing Work

**Show you consider**:
- Business impact
- Technical risk
- Dependencies
- Urgency vs importance

**Example**: "I use Eisenhower matrix. Focus on high-impact, urgent work first. Delegate or defer low-priority tasks."

## 6. Technical Decisions

### Difficult Technical Decision

**Use STAR**:
- **Situation**: Context, constraints
- **Task**: Decision to make
- **Action**: Options considered, how you decided
- **Result**: Outcome, lessons learned

### Chose Between Imperfect Solutions

**Show**:
- Trade-offs you evaluated
- Why you chose one over other
- Outcome

**Example**: "Chose eventual consistency over strong consistency for better availability. Trade-off: occasional stale reads, but 99.99% uptime."

### Decision That Went Wrong

**Show**:
- What went wrong
- What you learned
- How you fixed it

**Example**: "Chose NoSQL for relational data. Led to complex queries. Migrated to PostgreSQL. Learned: choose database based on data model, not hype."

## 7. Performance and Production

### Improved System Performance

**Use metrics**:
- Before/after numbers
- How you identified bottleneck
- Solution implemented
- Impact

**Example**: "Reduced API latency from 500ms to 50ms by adding Redis cache. Identified with APM. Improved user satisfaction by 30%."

### Production Issue Handled

**Show**:
- Severity of issue
- How you diagnosed
- How you fixed
- How you prevented recurrence

### Difficult Bug Investigated

**Show**:
- Complexity of bug
- Investigation process
- Root cause
- Fix

**Example**: "Race condition in payment processing. Used distributed tracing to identify. Added idempotency keys. Zero duplicate charges since."

### Improved Observability

**Show**:
- Problem (lack of visibility)
- Solution (metrics, logs, traces)
- Impact (faster debugging)

## 8. Legacy Systems

### Improved Legacy System

**Show**:
- State of system
- Challenges
- Incremental improvements
- Impact

**Example**: "Monolith with 10-minute deployments. Added feature flags, improved tests, CI/CD. Reduced deployment time to 5 minutes."

### Balanced Refactoring and Delivery

**Show**:
- Pressure to deliver
- Need to refactor
- How you balanced both

**Example**: "Allocated 20% of sprint to refactoring. Delivered features on time while reducing technical debt."

## 9. Product Collaboration

### Working with Product Managers

**Show**:
- How you collaborate
- How you communicate trade-offs
- How you push back when needed

### Disagreed with Product Manager

**Show**:
- Disagreement
- How you communicated
- How you resolved
- Outcome

**Example**: "PM wanted feature in 1 week. I explained technical complexity, proposed MVP. We agreed on 2-week timeline with reduced scope."

### Explained Technical Trade-Off

**Show**:
- Complex technical concept
- How you translated to business terms
- Outcome

**Example**: "Explained eventual consistency as 'faster system, occasional stale data for 1 second.' Stakeholders understood trade-off."

### Communicated Bad News

**Show**:
- Bad news
- How you communicated (early, honestly, with plan)
- Outcome

### Requirements Unclear

**Show**:
- How you clarified
- Questions you asked
- How you validated understanding

## 10. Disagreements and Conflict

### Disagreement with Engineer

**Show**:
- Disagreement
- How you listened
- How you resolved
- Outcome

### Technical Disagreement

**Show**:
- Two valid approaches
- How you evaluated trade-offs
- How you decided
- Outcome

### Gave Difficult Feedback

**Show**:
- Situation
- How you prepared
- How you delivered (specific, actionable, kind)
- Outcome

### Received Difficult Feedback

**Show**:
- Feedback received
- How you reacted (listened, not defensive)
- How you acted on it
- Growth

## 11. Mentoring and Leadership

### Mentored Junior Developer

**Show**:
- Their challenge
- How you helped (pairing, resources, feedback)
- Their growth

### Led Project Without Authority

**Show**:
- Project
- How you influenced (expertise, communication)
- Outcome

### Improved Team Process

**Show**:
- Problem with process
- How you identified
- How you improved
- Impact

## 12. Failure and Mistakes

### Time You Failed

**Show**:
- What failed
- Why it failed
- What you learned
- How you applied learning

**Example**: "Launched feature without load testing. Crashed under production load. Learned: always load test. Now mandatory in our process."

### Mistake You Made

**Show**:
- Mistake
- Impact
- How you fixed
- What you learned

**Be honest**: Everyone makes mistakes. Show you learn from them.

## 13. Advanced Leadership Topics

### Define Technical Leadership

**Answer**:
- Guiding technical direction
- Mentoring team
- Making architectural decisions
- Balancing technical excellence with delivery

### Influenced Without Authority

**Show**:
- Situation where you had no formal authority
- How you influenced (expertise, communication, trust)
- Outcome

### Raised Technical Bar

**Show**:
- State of team's technical practices
- What you introduced (code reviews, testing, standards)
- Impact

### Helped Someone Become Independent

**Show**:
- Their initial state
- How you coached (gradually reduced oversight)
- Their growth

### Resolved Conflict in Team

**Show**:
- Conflict
- How you addressed (listened to both sides, facilitated resolution)
- Outcome

### Pushed Back on Unrealistic Expectations

**Show**:
- Unrealistic expectation
- How you pushed back (data, alternatives)
- Outcome

### Reduced Scope While Preserving Value

**Show**:
- Original scope
- How you identified core value
- Reduced scope
- Outcome

### Protected Team from Context Switching

**Show**:
- Situation with too many interruptions
- How you protected team (batching, saying no)
- Impact on delivery

### Introduced Process Improvement

**Show**:
- Problem with current process
- Improvement introduced
- How you got buy-in
- Impact

### Removed Bottleneck

**Show**:
- Bottleneck identified
- How you removed it
- Impact on team velocity

### Decision with Incomplete Information

**Show**:
- Situation with uncertainty
- How you made decision (assumptions, risk assessment)
- Outcome

### Decided NOT to Introduce Technology

**Show**:
- Technology considered
- Why you decided against it (complexity, team familiarity, risk)
- Outcome

### Migrated/Modernized System

**Show**:
- Legacy system state
- Migration approach (incremental, zero-downtime)
- Outcome

### High-Pressure Incident

**Show**:
- Severity of incident
- How you stayed calm
- How you resolved
- Outcome

### Missed Deadline

**Show**:
- Why you missed it
- How you communicated
- How you recovered
- What you learned

### Rebuilt Trust After Mistake

**Show**:
- Mistake that broke trust
- How you acknowledged it
- How you rebuilt trust (consistent delivery, transparency)
- Outcome

### Disagreed with Manager

**Show**:
- Disagreement
- How you communicated respectfully
- How you resolved
- Outcome

### Aligned Multiple Stakeholders

**Show**:
- Conflicting stakeholder needs
- How you aligned them (communication, compromise)
- Outcome

### Delegated Effectively

**Show**:
- What you delegated
- How you set expectations
- How you supported
- Outcome

### What Teammates Would Say

**Answer honestly**:
- Strengths they'd mention
- How you collaborate
- Your impact on team

**Example**: "They'd say I'm reliable, communicate clearly, and always willing to help. I take ownership and see things through."`,
    questions: [
      // About You
      { id: "beh-1", text: "Tell me about yourself.", difficulty: "medium" },
      { id: "beh-2", text: "Walk me through your experience.", difficulty: "medium" },
      { id: "beh-3", text: "What kind of engineer are you?", difficulty: "medium" },
      
      // Strengths/Growth
      { id: "beh-4", text: "What is your strongest technical area?", difficulty: "easy" },
      { id: "beh-5", text: "What are you currently improving?", difficulty: "medium" },
      { id: "beh-6", text: "Why are you looking for a new role?", difficulty: "medium" },
      { id: "beh-7", text: "What kind of position are you looking for?", difficulty: "medium" },
      { id: "beh-8", text: "Why are you interested in this role?", difficulty: "medium" },
      { id: "beh-9", text: "What are you looking for in your next team?", difficulty: "medium" },
      { id: "beh-10", text: "What environment helps you do your best work?", difficulty: "medium" },
      { id: "beh-11", text: "What are your biggest strengths as an engineer?", difficulty: "medium" },
      { id: "beh-12", text: "What is an area where you still need to grow?", difficulty: "medium" },
      
      // Feedback
      { id: "beh-13", text: "Tell me about feedback you received recently.", difficulty: "medium" },
      { id: "beh-14", text: "Tell me about a time you changed your mind after feedback.", difficulty: "hard" },
      
      // Ambiguity/Prioritization
      { id: "beh-15", text: "How do you handle ambiguity?", difficulty: "medium" },
      { id: "beh-16", text: "How do you prioritize your work?", difficulty: "medium" },
      
      // Technical Decisions
      { id: "beh-17", text: "Tell me about a difficult technical decision.", difficulty: "hard" },
      { id: "beh-18", text: "Tell me about a time you chose between two imperfect solutions.", difficulty: "hard" },
      { id: "beh-19", text: "Tell me about a technical decision that went wrong.", difficulty: "hard" },
      
      // Performance/Production
      { id: "beh-20", text: "Tell me about a time you improved system performance.", difficulty: "hard" },
      { id: "beh-21", text: "Tell me about a production issue you handled.", difficulty: "hard" },
      { id: "beh-22", text: "Tell me about a difficult bug you investigated.", difficulty: "hard" },
      { id: "beh-23", text: "Tell me about a time you improved observability.", difficulty: "hard" },
      
      // Legacy Systems
      { id: "beh-24", text: "Tell me about a time you improved a legacy system.", difficulty: "hard" },
      { id: "beh-25", text: "Tell me about a time you balanced refactoring and delivery pressure.", difficulty: "hard" },
      
      // Product Collaboration
      { id: "beh-26", text: "How do you work with product managers?", difficulty: "medium" },
      { id: "beh-27", text: "Tell me about a time you disagreed with a product manager.", difficulty: "hard" },
      { id: "beh-28", text: "Tell me about a time you explained a technical trade-off to non-technical stakeholders.", difficulty: "hard" },
      { id: "beh-29", text: "Tell me about a time you had to communicate bad news.", difficulty: "hard" },
      { id: "beh-30", text: "Tell me about a time requirements were unclear.", difficulty: "medium" },
      
      // Disagreements
      { id: "beh-31", text: "How do you handle disagreement with another engineer?", difficulty: "medium" },
      { id: "beh-32", text: "Tell me about a time you had a technical disagreement.", difficulty: "hard" },
      { id: "beh-33", text: "Tell me about a time you gave difficult feedback.", difficulty: "hard" },
      { id: "beh-34", text: "Tell me about a time you received difficult feedback.", difficulty: "hard" },
      
      // Mentoring
      { id: "beh-35", text: "How do you mentor other developers?", difficulty: "medium" },
      { id: "beh-36", text: "Tell me about a time you mentored a junior developer.", difficulty: "hard" },
      { id: "beh-37", text: "Tell me about a time you led a project without formal authority.", difficulty: "hard" },
      { id: "beh-38", text: "Tell me about a time you helped improve a team process.", difficulty: "hard" },
      
      // Failure
      { id: "beh-39", text: "Tell me about a time you failed.", difficulty: "hard" },
      { id: "beh-40", text: "Tell me about a mistake you made and what you learned.", difficulty: "hard" },
      
      // Advanced - Leadership
      { id: "beh-41", text: "How do you define technical leadership?", difficulty: "medium" },
      { id: "beh-42", text: "Tell me about a time you influenced without authority.", difficulty: "hard" },
      { id: "beh-43", text: "Tell me about a time you raised the technical bar of a team.", difficulty: "hard" },
      { id: "beh-44", text: "Tell me about a time you helped someone become more independent.", difficulty: "hard" },
      { id: "beh-45", text: "Tell me about a time you resolved conflict inside a team.", difficulty: "hard" },
      
      // Advanced - Pushback/Scope
      { id: "beh-46", text: "Tell me about a time you pushed back against unrealistic expectations.", difficulty: "hard" },
      { id: "beh-47", text: "Tell me about a time you reduced scope while preserving business value.", difficulty: "hard" },
      { id: "beh-48", text: "Tell me about a time you protected the team from too much context switching.", difficulty: "hard" },
      
      // Advanced - Process
      { id: "beh-49", text: "Tell me about a time you introduced a process improvement.", difficulty: "hard" },
      { id: "beh-50", text: "Tell me about a time you removed a bottleneck in the team.", difficulty: "hard" },
      
      // Advanced - Decisions
      { id: "beh-51", text: "Tell me about a time you made a decision with incomplete information.", difficulty: "hard" },
      { id: "beh-52", text: "Tell me about a time you decided not to introduce a new technology.", difficulty: "hard" },
      
      // Advanced - Systems
      { id: "beh-53", text: "Tell me about a time you migrated or modernized a system.", difficulty: "hard" },
      { id: "beh-54", text: "Tell me about a time you handled a high-pressure incident.", difficulty: "hard" },
      
      // Advanced - Recovery
      { id: "beh-55", text: "Tell me about a time you missed a deadline and how you handled it.", difficulty: "hard" },
      { id: "beh-56", text: "Tell me about a time you had to rebuild trust after a mistake.", difficulty: "hard" },
      
      // Advanced - Stakeholders
      { id: "beh-57", text: "Tell me about a time you disagreed with your manager.", difficulty: "hard" },
      { id: "beh-58", text: "Tell me about a time you had to align multiple stakeholders.", difficulty: "hard" },
      
      // Advanced - Delegation
      { id: "beh-59", text: "Tell me about a time you delegated work effectively.", difficulty: "hard" },
      
      // Advanced - Reflection
      { id: "beh-60", text: "What would your previous teammates say about working with you?", difficulty: "medium" }
    ]
  };
