import { Section } from '../types';

export const agileSection: Section = {
    id: "agile",
    title: "Agile / Delivery / Product Collaboration",
    phase: 3,
    phaseLabel: "Phase 3 - Complete Profile",
    description: "Planning, delivery, priorities, and product collaboration.",
    topics: [
      "Agile principles", "Scrum basics", "Kanban basics", "Sprint planning",
      "Backlog refinement", "Estimation", "Story points", "User stories",
      "Acceptance criteria", "Definition of Ready", "Definition of Done",
      "Retrospectives", "Daily standups", "Prioritization", "Technical debt",
      "Product collaboration", "Working with PMs", "Working with QA",
      "Working with designers", "Scope management", "Incremental delivery",
      "MVP thinking", "Stakeholder communication", "Risk management",
      "Delivery predictability"
    ],
    content: `# Agile / Delivery / Product Collaboration

## 1. Agile Basics

### Working in Agile Team

**Agile practices**:
- Daily standups
- Sprint planning
- Retrospectives
- Continuous delivery
- Collaboration over documentation

**My role**: Deliver value incrementally, collaborate with product, communicate blockers.

### What Agile Means

**Agile**: Iterative development, responding to change, delivering value early.

**Not**: Following Scrum ceremonies blindly.

### Agile vs Scrum

**Agile**: Philosophy (principles, values)
**Scrum**: Framework (sprints, roles, ceremonies)

**Scrum is one way to be Agile**.

## 2. Sprint Planning

### Role in Sprint Planning

**My role**:
- Clarify requirements
- Estimate stories
- Identify technical risks
- Commit to realistic scope

### Estimating Work

**Methods**:
- **Story points**: Relative complexity (Fibonacci: 1, 2, 3, 5, 8)
- **T-shirt sizes**: S, M, L, XL
- **Hours**: Absolute time (less accurate)

**Prefer story points**: Focus on complexity, not time.

### Hours vs Story Points

**Hours**: Absolute time, varies by person
**Story points**: Relative complexity, team-based

**Story points better**: Account for uncertainty, focus on complexity.

### Estimating with Uncertainty

**High uncertainty**:
- Break down further (spike)
- Add buffer
- Use larger estimate
- Plan to learn (time-box investigation)

### Story Too Large to Estimate

**If story > 8 points**:
- Break into smaller stories
- Create spike to reduce uncertainty
- Defer until more clarity

## 3. User Stories

### Good User Story

**INVEST**:
- **I**ndependent
- **N**egotiable
- **V**aluable
- **E**stimable
- **S**mall
- **T**estable

**Format**: "As [user], I want [feature], so that [benefit]"

### Acceptance Criteria

**Acceptance criteria**: Conditions for story to be done.

**Example**:
\`\`\`
Story: User can reset password
AC:
- User receives email with reset link
- Link expires after 24h
- User can set new password
\`\`\`

### Definition of Done

**Definition of Done**: Checklist for when story is complete.

**Example**:
- Code reviewed
- Tests written
- Documentation updated
- Deployed to staging

## 4. Backlog Management

### Backlog Refinement

**Backlog refinement**: Regular process of improving backlog items.

**Activities**:
- Split large stories
- Add acceptance criteria
- Update estimates
- Remove obsolete items
- Reorder based on priority

### Prioritization

**Factors**:
- Business value
- Risk reduction
- Dependencies
- Team capacity
- Technical debt

**Methods**:
- MoSCoW (Must, Should, Could, Won't)
- Value vs Effort matrix
- Kano model
- Cost of delay

## 5. Risk Management

### Identifying Risks

**Technical risks**:
- Complex integrations
- Performance requirements
- Security concerns
- Scalability issues

**Project risks**:
- Changing requirements
- Resource constraints
- Dependencies on other teams
- Timeline pressure

### Mitigation Strategies

**Technical**:
- Proof of concepts
- Architecture reviews
- Performance testing
- Security audits

**Project**:
- Regular stakeholder communication
- Buffer in estimates
- Cross-training team members
- Alternative approaches

## 6. Stakeholder Communication

### Working with Product Managers

**My role**:
- Technical feasibility assessment
- Implementation approach discussion
- Risk identification
- Timeline estimation

**Best practices**:
- Early involvement in requirements
- Clear communication of constraints
- Regular progress updates
- Escalation of blockers

### Working with QA

**Collaboration**:
- Early test case review
- Automated testing strategy
- Performance testing planning
- Bug triage and prioritization

### Working with Designers

**Design collaboration**:
- Technical feasibility feedback
- Implementation constraints discussion
- Component library usage
- Responsive design considerations

## 7. Scope Management

### Handling Scope Changes

**Process**:
1. Assess impact on timeline
2. Evaluate business value
3. Identify trade-offs
4. Communicate to stakeholders
5. Update sprint backlog if needed

**When to say no**:
- Outside current sprint scope
- Requires significant rework
- Low business value
- High technical risk

### MVP Thinking

**MVP (Minimum Viable Product)**: Smallest version that delivers value.

**Characteristics**:
- Solves core problem
- Learn from user feedback
- Quick to market
- Room for improvement

**Benefits**:
- Faster learning
- Reduced risk
- Early user feedback
- Iterative improvement

## 8. Incremental Delivery

### Continuous Delivery

**Continuous delivery**: Automated deployment pipeline to production.

**Benefits**:
- Faster feedback
- Reduced deployment risk
- Higher quality
- Better predictability

**Prerequisites**:
- Automated testing
- Automated deployment
- Feature flags
- Monitoring

### Release Planning

**Release planning**: Coordinating multiple sprints for major releases.

**Considerations**:
- Feature dependencies
- Marketing timelines
- Customer impact
- Support readiness

## 9. Technical Debt

### Managing Technical Debt

**Technical debt**: Future work caused by choosing easy solution now.

**Types**:
- Code quality issues
- Architecture shortcuts
- Missing tests
- Outdated dependencies

**Strategy**:
- Track and prioritize
- Allocate time in sprints
- Prevent new debt
- Educate stakeholders

### When to Take on Debt

**Acceptable when**:
- Time pressure
- Learning opportunity
- Temporary solution
- Low risk area

**Avoid when**:
- Core functionality
- Security-related
- Performance-critical
- Hard to change later

## 10. Delivery Predictability

### Measuring Predictability

**Metrics**:
- Velocity consistency
- Sprint completion rate
- Lead time
- Cycle time

**Improving predictability**:
- Stable team composition
- Consistent sprint length
- Good estimation practices
- Minimal scope changes

### Handling Unpredictability

**Causes**:
- Changing requirements
- Technical challenges
- Resource constraints
- External dependencies

**Solutions**:
- Better requirement analysis
- Technical spikes
- Buffer planning
- Risk mitigation

## 11. Team Collaboration

### Daily Standups

**Purpose**: Share progress, identify blockers, coordinate work.

**Format**:
- What I did yesterday
- What I'll do today
- Blockers I'm facing

**Best practices**:
- Keep it brief (15 minutes)
- Focus on coordination
- Take detailed discussions offline
- Follow up on blockers

### Retrospectives

**Purpose**: Reflect and improve team process.

**Format**:
- What went well
- What didn't go well
- Action items for improvement

**Success factors**:
- Psychological safety
- Action-oriented
- Follow through on commitments
- Regular cadence

## 12. Agile Metrics

### Velocity

**Velocity**: Amount of work completed per sprint.

**Uses**:
- Future sprint planning
- Capacity planning
- Trend analysis

**Cautions**:
- Don't compare teams
- Account for team changes
- Consider story complexity
- Focus on trends, not absolute numbers

### Other Metrics

**Lead time**: From idea to production
**Cycle time**: From start to completion
**Throughput**: Number of items completed
**Burndown**: Work remaining over time

## 13. Scaling Agile

### Multiple Teams

**Challenges**:
- Coordination between teams
- Dependencies management
- Consistent practices
- Knowledge sharing

**Solutions**:
- Scrum of Scrums
- Shared backlog
- Cross-team collaboration
- Communities of practice

### Agile at Scale Frameworks

**Options**:
- SAFe (Scaled Agile Framework)
- LeSS (Large-Scale Scrum)
- Nexus
- Custom approach

**Considerations**:
- Organizational size
- Complexity of work
- Culture
- Existing processes

## 14. Common Pitfalls

### Agile Anti-patterns

**Common issues**:
- Cargo cult Agile (ceremonies without understanding)
- Solo Scrum (no collaboration)
- Story point inflation
- Velocity pressure
- Sprint scope creep

### Avoiding Pitfalls

**Solutions**:
- Focus on principles over practices
- Emphasize collaboration
- Regular retrospectives
- Education and coaching
- Leadership support

## 15. Success Indicators

### Team Health

**Signs of healthy Agile team**:
- Delivering consistently
- Low bug count
- High morale
- Proactive communication
- Continuous improvement

**Avoid**: Heavy documentation, excessive meetings.

### Knowing Team is Functioning Well

**Signs**:
- Delivering consistently
- Low bug count
- High morale
- Proactive communication
- Continuous improvement

## 16. Advanced Prioritization

### Competing Stakeholder Requirements

**When stakeholders conflict**:
- **Business value assessment**: Quantify impact
- **Technical cost analysis**: Effort vs benefit
- **Strategic alignment**: Company goals priority
- **Timeline constraints**: Dependencies and deadlines

**Prioritization frameworks**:
- **RICE**: Reach, Impact, Confidence, Effort
- **ICE**: Impact, Confidence, Ease
- **Value vs Effort matrix**: Visual prioritization
- **Kano model**: Basic vs delight features

### Sprint Scope Management

**Handling mid-sprint additions**:
1. **Assess urgency**: Is it truly critical?
2. **Evaluate impact**: What gets displaced?
3. **Consult team**: Can we absorb the work?
4. **Protect sprint**: Maintain commitment

**Strategies**:
- **Swap stories**: Replace equal complexity
- **Create new sprint**: If truly urgent
- **Buffer time**: Plan for emergencies
- **Stakeholder education**: Explain sprint commitment

## 17. Advanced Risk Management

### Technical Risk Assessment

**Complex project risks**:
- **Integration complexity**: Unknown dependencies
- **Technology uncertainty**: New tools/frameworks
- **Performance challenges**: Scale requirements
- **Security vulnerabilities**: Compliance needs

**Risk mitigation strategies**:
- **Proof of concepts**: Validate technical approach
- **Spike stories**: Time-boxed investigation
- **Incremental delivery**: Reduce risk exposure
- **Rollback plans**: Safe fallback options

### Risk Communication

**For non-technical stakeholders**:
- **Business impact**: What happens if risk materializes?
- **Probability assessment**: Likelihood of occurrence
- **Mitigation costs**: Investment needed
- **Timeline impact**: Effect on delivery

**Communication framework**:
- **Risk register**: Document all identified risks
- **Regular updates**: Status changes and new risks
- **Visual indicators**: Traffic light system
- **Action plans**: Specific mitigation steps

## 18. Advanced Delivery Management

### Improving Predictability

**For consistently late teams**:
1. **Analyze root causes**: Why are we late?
2. **Review estimation**: Are we optimistic?
3. **Check scope creep**: Is work expanding?
4. **Evaluate capacity**: Are we overloaded?

**Improvement tactics**:
- **Historical data**: Use actual velocity
- **Buffer planning**: Add contingency time
- **Smaller stories**: Reduce uncertainty
- **Regular retrospectives**: Continuous improvement

### Balancing Quality and Speed

**Quality indicators**:
- **Bug density**: Defects per story point
- **Code review coverage**: Peer review participation
- **Test coverage**: Automated test percentage
- **Production incidents**: Post-release issues

**Speed metrics**:
- **Velocity consistency**: Predictable delivery
- **Cycle time**: From start to completion
- **Lead time**: From idea to production
- **Throughput**: Stories completed per sprint

**Balancing strategies**:
- **Technical debt budget**: Allocate time for quality
- **Definition of Done**: Include quality criteria
- **Automated testing**: Fast feedback loops
- **Continuous integration**: Early issue detection

## 19. Advanced Team Dynamics

### Performance Management

**Underestimation patterns**:
- **Optimism bias**: Best-case scenarios
- **Complexity underestimation**: Unknown unknowns
- **Pressure to please**: Agree to unrealistic timelines
- **Lack of experience**: New to technology/domain

**Coaching approaches**:
- **Historical comparison**: Compare estimates vs actual
- **Story breakdown**: Smaller, more predictable chunks
- **Peer estimation**: Group wisdom
- **Regular feedback**: Post-sprint review

### Conflict Resolution

**Common conflicts**:
- **Technical disagreements**: Best approach debates
- **Priority disputes**: What's most important
- **Process disagreements**: How we work
- **Personality clashes**: Working style differences

**Resolution framework**:
1. **Acknowledge feelings**: Validate perspectives
2. **Identify interests**: Underlying needs
3. **Generate options**: Brainstorm solutions
4. **Evaluate together**: Objective criteria
5. **Agree on path**: Commit to decision

### Team Motivation

**Motivation factors**:
- **Autonomy**: Control over work
- **Mastery**: Skill development
- **Purpose**: Meaningful contribution
- **Recognition**: Acknowledgment of effort

**Demotivation causes**:
- **Micromanagement**: Lack of trust
- **Unclear goals**: Confusing priorities
- **Technical debt**: Frustrating work
- **Process overhead**: Excessive bureaucracy

**Motivation strategies**:
- **Clear vision**: Connect work to impact
- **Skill development**: Learning opportunities
- **Autonomous work**: Trust and ownership
- **Regular feedback**: Recognition and improvement

## 20. Advanced Process Improvement

### Agile Transformation

**Introducing Agile to waterfall**:
1. **Assess readiness**: Culture and leadership support
2. **Start small**: Pilot team or project
3. **Education**: Training and coaching
4. **Measure progress**: Track adoption metrics
5. **Scale gradually**: Learn and expand

**Change management**:
- **Executive sponsorship**: Leadership buy-in
- **Communication plan**: Regular updates
- **Resistance management**: Address concerns
- **Success stories**: Share wins

### Measuring Agile Effectiveness

**Success metrics**:
- **Delivery predictability**: Meeting commitments
- **Quality indicators**: Bug rates, rework
- **Team satisfaction**: Engagement surveys
- **Business value**: Feature adoption, ROI

**Measurement tools**:
- **Velocity trends**: Consistency and improvement
- **Cycle time**: Process efficiency
- **Customer satisfaction**: Product feedback
- **Employee engagement**: Team health

## 21. Advanced Strategic Thinking

### Technical Roadmap Alignment

**Business goal translation**:
- **Revenue targets**: Features that drive growth
- **Customer needs**: User experience improvements
- **Market position**: Competitive advantages
- **Operational efficiency**: Cost reduction opportunities

**Roadmap planning**:
- **Strategic themes**: High-level objectives
- **Initiative breakdown**: Specific projects
- **Dependency mapping**: Interconnected work
- **Resource allocation**: Team assignments

### Handling Constant Change

**Change management strategies**:
- **Flexible planning**: Rolling roadmaps
- **Rapid validation**: Quick feedback loops
- **Modular architecture**: Easy to modify
- **Clear priorities**: What's most important

**Techniques**:
- **Story mapping**: Visual product evolution
- **Minimum viable products**: Iterative delivery
- **Feature flags**: Toggle functionality
- **A/B testing**: Validate changes

## 22. Advanced Leadership

### Organizational Change

**Leading through change**:
- **Clear communication**: Vision and direction
- **Empower teams**: Decision-making authority
- **Remove obstacles**: Unblock progress
- **Celebrate wins**: Build momentum

**Change challenges**:
- **Resistance to change**: Comfort with status quo
- **Skill gaps**: New capabilities needed
- **Process conflicts**: Old vs new ways
- **Cultural shifts**: Mindset changes

### Continuous Improvement Culture

**Building improvement mindset**:
- **Psychological safety**: Safe to experiment
- **Learning orientation**: Growth mindset
- **Data-driven decisions**: Measure and analyze
- **Regular reflection**: Continuous learning

**Culture elements**:
- **Blameless postmortems**: Focus on learning
- **Experimentation**: Try new approaches
- **Knowledge sharing**: Team education
- **Recognition**: Celebrate improvements

## 23. Advanced Quality Management

### Quality Detection

**Quality vs velocity indicators**:
- **Increasing bug rates**: Quality decreasing
- **Production incidents**: Field issues
- **Customer complaints**: User dissatisfaction
- **Technical debt accumulation**: Future problems

**Detection methods**:
- **Code quality metrics**: Maintainability, complexity
- **Test coverage gaps**: Missing automation
- **Performance degradation**: Slower response times
- **Security vulnerabilities**: Risk exposure

### Refactoring Integration

**Heavily loaded roadmap strategies**:
- **Boy scout rule**: Leave code better
- **Refactoring stories**: Dedicated work items
- **Technical debt budget**: Allocated time
- **Incremental improvement**: Small changes

**Justification techniques**:
- **Cost of delay**: Future impact of debt
- **Risk assessment**: Failure probability
- **Performance impact**: System degradation
- **Developer productivity**: Slower development

## 24. Advanced Mentoring

### Estimation Coaching

**Poor estimator patterns**:
- **Consistent optimism**: Always underestimates
- **Complexity blindness**: Misses dependencies
- **Pressure response**: Agrees to please
- **Lack of experience**: New to domain

**Coaching methods**:
- **Historical analysis**: Compare estimates vs actual
- **Planning poker**: Group estimation
- **Story breakdown**: Smaller chunks
- **Regular feedback**: Post-sprint reviews

### Conflict Mediation

**Strong conflict resolution**:
1. **De-escalate emotions**: Stay calm and professional
2. **Listen actively**: Understand all perspectives
3. **Identify common ground**: Shared interests
4. **Facilitate dialogue**: Structured communication
5. **Document agreements**: Clear outcomes

**Prevention strategies**:
- **Clear roles and responsibilities**: Reduce ambiguity
- **Regular check-ins**: Early issue detection
- **Team agreements**: Working norms
- **Conflict resolution process**: Known approach

## 25. Advanced Decision Making

### Consensus Building

**No consensus scenarios**:
- **Technical disagreements**: Different approaches
- **Priority conflicts**: Resource allocation
- **Strategic differences**: Long-term vision
- **Personal preferences**: Individual styles

**Decision frameworks**:
- **Fist to five**: Voting with confidence
- **DACI**: Driver, Approver, Contributor, Informed
- **RACI**: Responsibility assignment matrix
- **Consensus with fallback**: Agreement with tiebreaker

### Architecture Communication

**ADR documentation**:
- **Context**: Problem statement
- **Decision**: Chosen solution
- **Consequences**: Positive and negative impacts
- **Alternatives**: Considered options

**Communication channels**:
- **Architecture reviews**: Regular discussions
- **Documentation**: Living documents
- **Diagrams**: Visual representations
- **Workshops**: Collaborative design

## 26. Advanced Metrics Management

### Flow Metrics

**Lead time optimization**:
- **Value stream mapping**: Identify bottlenecks
- **Process efficiency**: Reduce waste
- **Handoff optimization**: Smooth transitions
- **Automation**: Reduce manual steps

**Cycle time improvement**:
- **Small batch sizes**: Faster completion
- **Parallel processing**: Multiple workstreams
- **Skill cross-training**: Reduce dependencies
- **Tool optimization**: Better workflows

### WIP Management

**Work in progress limits**:
- **Team capacity**: Don't overload
- **Focus areas**: Complete before starting
- **Throughput optimization**: Flow efficiency
- **Quality focus**: Better outcomes

**Implementation strategies**:
- **Visual boards**: Make work visible
- **Pull systems**: Team-driven work
- **Capacity planning**: Realistic commitments
- **Continuous flow**: Minimize batching

### Toxic Behavior Prevention

**Metrics abuse prevention**:
- **Multiple metrics**: Balanced scorecard
- **Qualitative assessment**: Context matters
- **Team input**: Participatory goal setting
- **Regular review**: Adjust as needed

**Healthy metrics culture**:
- **Learning orientation**: Improvement focus
- **Transparency**: Open data sharing
- **Collaboration**: Team goals
- **Adaptability**: Flexible targets

## 27. Advanced Process Design

### Lightweight Processes

**Bureaucracy avoidance**:
- **Minimum viable process**: Essential only
- **Automation**: Reduce manual overhead
- **Visual management**: Simple tracking
- **Regular review**: Process optimization

**Process design principles**:
- **Value focus**: Customer outcomes
- **Simplicity**: Easy to understand
- **Flexibility**: Adapt to context
- **Continuous improvement**: Evolution

### Predictability Enhancement

**Predictability without bureaucracy**:
- **Historical data**: Past performance
- **Probabilistic planning**: Range estimates
- **Regular feedback**: Course correction
- **Team ownership**: Self-management

**Implementation tactics**:
- **Sprint goals**: Clear outcomes
- **Definition of done**: Quality standards
- **Regular reviews**: Process improvement
- **Visual metrics**: Progress tracking

## 28. Advanced Team Assessment

### True Functioning Indicators

**Beyond surface metrics**:
- **Psychological safety**: Safe to fail
- **Learning orientation**: Growth mindset
- **Customer focus**: Value delivery
- **Sustainable pace**: Avoid burnout

**Deep health indicators**:
- **Conflict resolution**: Healthy disagreements
- **Knowledge sharing**: Team learning
- **Innovation mindset**: Experimentation
- **Collaboration**: Effective teamwork

**Assessment methods**:
- **Observation**: Daily interactions
- **Surveys**: Anonymous feedback
- **Retrospectives**: Team reflection
- **Performance data**: Objective measures`,
    questions: [
      // Agile Basics
      { id: "agile-1", text: "How do you work in an Agile team?", difficulty: "easy" },
      { id: "agile-2", text: "What does being Agile mean to you?", difficulty: "medium" },
      { id: "agile-3", text: "What is the difference between Agile and Scrum?", difficulty: "medium" },
      
      // Sprint Planning
      { id: "agile-4", text: "What is your role in sprint planning?", difficulty: "medium" },
      
      // Estimation
      { id: "agile-5", text: "How do you estimate work?", difficulty: "medium" },
      { id: "agile-6", text: "What is the difference between hours and story points?", difficulty: "medium" },
      { id: "agile-7", text: "How do you handle uncertainty in estimation?", difficulty: "hard" },
      { id: "agile-8", text: "What do you do when a story is too large to estimate?", difficulty: "medium" },
      
      // User Stories
      { id: "agile-9", text: "What makes a good user story?", difficulty: "medium" },
      { id: "agile-10", text: "What are acceptance criteria?", difficulty: "easy" },
      { id: "agile-11", text: "What is Definition of Done?", difficulty: "easy" },
      
      // Backlog Management
      { id: "agile-12", text: "What is backlog refinement?", difficulty: "medium" },
      { id: "agile-13", text: "How do you prioritize work?", difficulty: "medium" },
      
      // Risk Management
      { id: "agile-14", text: "How do you identify and mitigate risks?", difficulty: "hard" },
      
      // Stakeholder Communication
      { id: "agile-15", text: "How do you work with Product Managers?", difficulty: "medium" },
      { id: "agile-16", text: "How do you collaborate with QA?", difficulty: "medium" },
      { id: "agile-17", text: "How do you work with designers?", difficulty: "medium" },
      
      // Scope Management
      { id: "agile-18", text: "How do you handle scope changes?", difficulty: "hard" },
      { id: "agile-19", text: "What is MVP thinking?", difficulty: "medium" },
      
      // Incremental Delivery
      { id: "agile-20", text: "What is continuous delivery?", difficulty: "medium" },
      { id: "agile-21", text: "How do you plan releases?", difficulty: "medium" },
      
      // Technical Debt
      { id: "agile-22", text: "How do you manage technical debt?", difficulty: "hard" },
      { id: "agile-23", text: "When is it okay to take on technical debt?", difficulty: "medium" },
      
      // Delivery Predictability
      { id: "agile-24", text: "How do you measure delivery predictability?", difficulty: "medium" },
      { id: "agile-25", text: "How do you handle unpredictability?", difficulty: "hard" },
      
      // Team Collaboration
      { id: "agile-26", text: "What is the purpose of daily standups?", difficulty: "easy" },
      { id: "agile-27", text: "What are retrospectives?", difficulty: "easy" },
      
      // Agile Metrics
      { id: "agile-28", text: "What is velocity?", difficulty: "easy" },
      { id: "agile-29", text: "What other Agile metrics do you use?", difficulty: "medium" },
      
      // Scaling Agile
      { id: "agile-30", text: "How do you work with multiple Agile teams?", difficulty: "hard" },
      { id: "agile-31", text: "What Agile scaling frameworks do you know?", difficulty: "medium" },
      
      // Common Pitfalls
      { id: "agile-32", text: "What are common Agile anti-patterns?", difficulty: "medium" },
      { id: "agile-33", text: "How do you avoid Agile pitfalls?", difficulty: "medium" },
      
      // Success Indicators
      { id: "agile-34", text: "How do you know if an Agile team is functioning well?", difficulty: "medium" },
      
      // Advanced - Prioritization
      { id: "agile-35", text: "How would you prioritize competing features from different stakeholders?", difficulty: "hard" },
      { id: "agile-36", text: "How would you handle a stakeholder who wants to add work to the current sprint?", difficulty: "hard" },
      
      // Advanced - Risk Management
      { id: "agile-37", text: "How would you manage technical risks in a complex project?", difficulty: "hard" },
      { id: "agile-38", text: "How would you communicate project risks to non-technical stakeholders?", difficulty: "hard" },
      
      // Advanced - Delivery
      { id: "agile-39", text: "How would you improve delivery predictability for a consistently late team?", difficulty: "hard" },
      { id: "agile-40", text: "How would you balance technical excellence with delivery pressure?", difficulty: "hard" },
      
      // Advanced - Team Dynamics
      { id: "agile-41", text: "How would you handle a team member who consistently underestimates work?", difficulty: "hard" },
      { id: "agile-42", text: "How would you resolve conflicts between team members?", difficulty: "hard" },
      { id: "agile-43", text: "How would you motivate a demotivated team?", difficulty: "hard" },
      
      // Advanced - Process Improvement
      { id: "agile-44", text: "How would you introduce Agile practices to a waterfall organization?", difficulty: "hard" },
      { id: "agile-45", text: "How would you measure the effectiveness of Agile adoption?", difficulty: "hard" },
      
      // Advanced - Strategic Thinking
      { id: "agile-46", text: "How would you align technical roadmap with business goals?", difficulty: "hard" },
      { id: "agile-47", text: "How would you handle a project with constantly changing requirements?", difficulty: "hard" },
      
      // Advanced - Leadership
      { id: "agile-48", text: "How would you lead a technical team through organizational change?", difficulty: "hard" },
      { id: "agile-49", text: "How would you build a culture of continuous improvement?", difficulty: "hard" },
      
      // Advanced - Quality
      { id: "agile-50", text: "How would you detect that the team is compromising too much quality for velocity?", difficulty: "hard" },
      { id: "agile-51", text: "How would you introduce refactoring into a heavily loaded roadmap?", difficulty: "hard" },
      { id: "agile-52", text: "How would you use data to justify investment in technical debt?", difficulty: "hard" },
      
      // Advanced - Mentoring
      { id: "agile-53", text: "How would you mentor an engineer who constantly estimates poorly?", difficulty: "hard" },
      { id: "agile-54", text: "How would you handle a strong conflict between two engineers?", difficulty: "hard" },
      
      // Advanced - Decision Making
      { id: "agile-55", text: "How would you make a technical decision when there's no consensus?", difficulty: "hard" },
      { id: "agile-56", text: "How would you document and communicate an architecture decision?", difficulty: "medium" },
      
      // Advanced - Metrics
      { id: "agile-57", text: "How would you use lead time, cycle time, and WIP to improve delivery?", difficulty: "hard" },
      { id: "agile-58", text: "How would you prevent delivery metrics from generating toxic behaviors?", difficulty: "hard" },
      { id: "agile-59", text: "How would you design a lightweight process to improve predictability without creating bureaucracy?", difficulty: "hard" },
      { id: "agile-60", text: "How would you know if a team is truly functioning well?", difficulty: "hard" }
    ]
  };
