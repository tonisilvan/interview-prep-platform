import { Section } from '../types';

export const leadershipSection: Section = {
    id: "leadership",
    title: "Team Lead / Leadership / Teamwork",
    phase: 3,
    phaseLabel: "Phase 3 - Complete Profile",
    description: "Grow the team, unblock problems, and maintain delivery.",
    topics: [
      "Technical leadership", "Team leadership", "Ownership", "Mentoring",
      "Coaching", "Code reviews", "Giving feedback", "Receiving feedback",
      "Conflict management", "Disagreement resolution", "Alignment with product",
      "Decision making", "Trade-off communication", "Facilitation",
      "Psychological safety", "Stakeholder management", "Escalation",
      "Working with difficult people", "Cross-functional collaboration",
      "Remote teamwork", "Documentation", "Async communication",
      "Influencing without authority", "Leading by example", "Team rituals",
      "Team health", "Delivery pressure", "Prioritization", "Delegation",
      "Unblocking developers", "Onboarding", "Managing technical debt as TL"
    ],
    content: `# Team Lead / Leadership / Teamwork

## 1. Technical Leadership

### What Technical Leadership Means

**Technical leadership**:
- Guide technical direction
- Mentor team members
- Make architectural decisions
- Unblock developers
- Balance technical excellence with delivery

**Not**: Just writing code or being the best coder.

### Senior Engineer vs Team Lead

**Senior Engineer**:
- Deep technical expertise
- Solves complex problems
- Mentors occasionally
- Focuses on own work

**Team Lead**:
- Multiplies team output
- Unblocks others
- Makes team decisions
- Balances team needs
- Focuses on team success

**Key difference**: Individual contributor vs team multiplier.

### Success as Technical Leader

**Success metrics**:
- Team delivers consistently
- Team grows technically
- Team is autonomous
- Technical quality improves
- Team morale is high

**Not**: How much code you write.

## 2. Coding vs Leadership

### Balancing Hands-On Coding with Leadership

**Balance**:
- 30-50% coding (guideline)
- Code critical paths
- Code to stay technical
- Delegate routine work

**Avoid**: Becoming bottleneck by coding too much.

### Deciding What to Work On

**Work on yourself**:
- Critical/risky work
- Work that teaches
- Work that unblocks

**Delegate**:
- Routine work
- Work that grows others
- Work others can do

### Avoiding Bottleneck

**Avoid bottleneck**:
- Delegate more
- Document decisions
- Empower team to decide
- Reduce review time

**Signs you're bottleneck**: All PRs wait for you, all decisions wait for you.

## 3. Mentoring

### Mentoring Junior Developers

**Mentor by**:
- Pairing on tasks
- Reviewing code with explanations
- Sharing resources
- Setting clear expectations
- Celebrating progress

### Helping Developer Gain Autonomy

**Build autonomy**:
- Start with guidance
- Gradually reduce oversight
- Let them make decisions
- Support when they fail
- Celebrate independence

### Supporting Struggling Developer

**Support**:
- Understand root cause
- Provide resources
- Pair more frequently
- Break down tasks
- Give positive feedback

**Don't**: Ignore or take over their work.

### Knowledge Sharing

**Encourage sharing**:
- Tech talks
- Documentation
- Pair programming
- Code reviews
- Lunch & learns

## 4. Code Reviews

### Approach to Code Reviews

**Focus on**:
- Correctness
- Readability
- Maintainability
- Learning opportunities

**Not**: Nitpicking style.

### Good Code Review

**Good review**:
- Timely (< 24h)
- Constructive
- Specific
- Teaches
- Approves or requests changes clearly

### Giving Technical Feedback in PR

**Give feedback**:
- Be specific: "This could cause race condition" (not "This is bad")
- Suggest alternatives
- Ask questions: "Have you considered...?"
- Praise good parts

**Avoid**: "You should know this", "This is wrong"

### Comments That Should Block PR

**Block for**:
- Bugs
- Security issues
- Performance problems
- Breaking changes

**Don't block for**: Style preferences, minor improvements.

## 5. Feedback

### Giving Feedback to Engineer

**Give feedback**:
- Timely (soon after event)
- Specific (concrete examples)
- Actionable (what to improve)
- Private (if negative)
- Balanced (positive + negative)

### Giving Difficult Feedback

**Difficult feedback**:
- Prepare examples
- Focus on behavior, not person
- Be direct but kind
- Listen to their perspective
- Agree on action plan

**Example**: "I noticed PRs have been missing tests. This increases bugs. Can we discuss how to improve?"

### Receiving Feedback

**Receive feedback**:
- Listen without defending
- Ask clarifying questions
- Thank them
- Reflect
- Act on it

**Growth mindset**: Feedback is gift.

## 6. Disagreements and Conflict

### Handling Disagreement with Developer

**Handle disagreement**:
- Listen to their reasoning
- Explain your reasoning
- Find common ground
- Evaluate trade-offs
- Decide or escalate

**Don't**: Pull rank ("I'm senior, so...").

### Two Engineers Disagree on Decision

**Facilitate**:
- Listen to both sides
- Clarify trade-offs
- Make decision (or help them decide)
- Document reasoning
- Move forward

**Don't**: Let it drag on.

### Handling Conflict in Team

**Handle conflict**:
- Address early
- Talk to each person privately
- Bring them together
- Focus on problem, not people
- Find resolution

**Escalate if**: Can't resolve or affects team.

## 7. Influence

### Influencing Without Authority

**Influence by**:
- Building trust
- Showing expertise
- Proposing solutions
- Listening to others
- Leading by example

**Not**: Demanding or forcing.

### Getting Buy-In for Technical Decision

**Get buy-in**:
- Explain problem clearly
- Show trade-offs
- Address concerns
- Involve team in decision
- Document reasoning

## 8. Decision Making

### Making Decisions with Trade-Offs

**Decide based on**:
- Business impact
- Technical risk
- Team capacity
- Reversibility

**Document**: Why you chose this option.

### Deciding Between Valid Solutions

**Decide based on**:
- Simplicity
- Maintainability
- Team familiarity
- Future flexibility

**When equal**: Pick one and move forward.

### Decision Without Consensus

**Make decision**:
- Evaluate all options
- Explain reasoning
- Make call
- Document
- Move forward

**Don't**: Wait forever for consensus.

## 9. Communication

### Communicating Bad News

**Communicate**:
- Early (don't hide)
- Honestly (root cause)
- With plan (mitigation)
- With options (trade-offs)

**Example**: "We'll miss deadline by 1 week. Root cause: underestimated complexity. Options: reduce scope or extend deadline."

### Handling Pressure from Product/Management

**Handle pressure**:
- Understand their constraints
- Explain technical reality
- Propose alternatives
- Negotiate scope
- Stand firm on critical issues

### Unrealistic Committed Date

**When date unrealistic**:
- Communicate early
- Show data (velocity, remaining work)
- Propose options (reduce scope, extend date)
- Escalate if needed

### Explaining Technical Trade-Offs

**Translate to business**:
- "Refactor now" → "Faster features later"
- "Add monitoring" → "Detect issues before customers"
- "Technical debt" → "Slower delivery over time"

## 10. Delegation

### Delegating Effectively

**Delegate**:
- Choose right person
- Explain context
- Set clear expectations
- Provide resources
- Check in (not micromanage)

### Following Up Without Micromanaging

**Follow up**:
- Regular check-ins (daily standup)
- Ask "How can I help?"
- Trust them to deliver
- Step in only if blocked

**Don't**: Ask for updates every hour.

### Improving Delivery Without Micromanaging

**Improve delivery**:
- Remove blockers
- Improve process
- Provide tools
- Mentor team
- Measure outcomes, not activity

## 11. Team Management

### Keeping Team Aligned

**Keep aligned**:
- Regular team meetings
- Clear goals
- Shared documentation
- Open communication
- Celebrate wins

### Protecting Team from Context Switching

**Protect team**:
- Buffer interruptions
- Batch meetings
- Finish sprint before new work
- Push back on unrealistic changes

### Handling Teammate Blocking Delivery

**Handle blocker**:
- Understand why (skill gap, personal issue, unclear task)
- Provide support
- Pair with them
- Escalate if persistent

### Handling Underperforming Developer

**Handle underperformance**:
- Give clear feedback
- Set improvement plan
- Provide resources
- Check in regularly
- Escalate to manager if no improvement

### Managing Technical Debt as Lead

**Manage debt**:
- Track debt
- Prioritize by impact
- Allocate time (e.g., 20% of sprint)
- Communicate to product
- Show business impact

## 12. Onboarding

### Onboarding New Developer

**Onboard**:
- Assign buddy
- Provide documentation
- Start with small tasks
- Pair frequently
- Check in daily

**Goal**: Productive in 2-4 weeks.

## 13. Remote Work

### Working in Remote Teams

**Remote work**:
- Over-communicate
- Document more
- Regular video calls
- Async communication
- Build trust

### Documentation vs Sync Discussion

**Document**:
- Decisions
- Architecture
- Processes
- Onboarding

**Discuss sync**:
- Brainstorming
- Conflict resolution
- Sensitive feedback
- Team building

## 14. Advanced Topics

### Leading Cross-Team Initiative

**Lead cross-team**:
- Align on goals
- Coordinate timelines
- Communicate progress
- Unblock dependencies
- Escalate blockers

### Creating Alignment

**Align engineering/product/design/management**:
- Shared goals
- Regular sync meetings
- Clear ownership
- Transparent communication

### Irreversible Technical Decision

**Make irreversible decision**:
- Gather all information
- Consult experts
- Evaluate risks
- Document reasoning
- Get buy-in from stakeholders

### Team Divided 50/50

**Handle 50/50 split**:
- Try both (time-boxed experiment)
- Make decision based on data
- Explain reasoning clearly
- Move forward

### Changing Previous Decision

**Change decision**:
- Explain why (new information)
- Admit mistake if needed
- Show new reasoning
- Move forward

**Credibility**: Admitting mistakes builds trust.

### Detecting You're Bottleneck

**Signs**:
- All PRs wait for you
- All decisions wait for you
- Team can't progress without you

**Fix**: Delegate more, empower team.

### Developing Future Leaders

**Develop leaders**:
- Give them ownership
- Let them lead initiatives
- Mentor them
- Give feedback
- Promote their work

### Brilliant But Difficult Engineer

**Handle**:
- Give direct feedback
- Set clear expectations
- Focus on behavior, not person
- Escalate if no improvement

**Balance**: Value vs team impact.

### High Output, Low Quality

**Handle**:
- Show impact of low quality (bugs, rework)
- Set quality standards
- Slow them down
- Pair with them

### Management Pushes Unrealistic Date

**Handle**:
- Show data (velocity, remaining work)
- Propose options (reduce scope, extend date)
- Explain risks
- Stand firm if needed

### Product Needs vs Technical Health

**Balance**:
- Allocate time for both (70% features, 30% tech)
- Show impact of tech debt on delivery
- Negotiate with product

### Justifying Technical Debt Investment

**Justify**:
- Show business impact (slower delivery, more bugs)
- Use data (velocity trend, bug count)
- Propose incremental fixes
- Track improvements

### Creating Technical Standards

**Create standards**:
- Involve team in creation
- Explain reasoning
- Start small
- Iterate based on feedback

**Don't**: Impose top-down.

### Improving Ownership Culture

**Improve ownership**:
- Give autonomy
- Trust team
- Celebrate initiative
- Support when they fail
- Lead by example

### Knowing Team Functions Well

**Signs**:
- Delivering consistently
- Low bug count
- High morale
- Proactive communication
- Continuous improvement
- Low turnover

### Managing Organizational Change

**Manage change**:
- Communicate early
- Explain why
- Address concerns
- Support team
- Maintain stability where possible

### Handling Low Morale

**Handle low morale**:
- Acknowledge difficulty
- Celebrate wins
- Give team break
- Address root cause
- Team building

### Giving Visibility to Invisible Work

**Give visibility**:
- Share in team meetings
- Document achievements
- Communicate to stakeholders
- Celebrate publicly

### Leading Process Improvement

**Improve process**:
- Identify pain points
- Propose lightweight solution
- Get team buy-in
- Iterate
- Avoid bureaucracy

### Evaluating Your Impact

**Evaluate impact**:
- Team delivery
- Team growth
- Team morale
- Technical quality
- Feedback from team`,
    questions: [
      // Technical Leadership
      { id: "lead-1", text: "What does technical leadership mean to you?", difficulty: "medium" },
      { id: "lead-2", text: "What is the difference between a senior engineer and a team lead?", difficulty: "medium" },
      { id: "lead-3", text: "How do you define success as a technical leader?", difficulty: "medium" },
      
      // Coding vs Leadership
      { id: "lead-4", text: "How do you balance hands-on coding with team leadership?", difficulty: "hard" },
      { id: "lead-5", text: "How do you decide what to work on yourself and what to delegate?", difficulty: "hard" },
      { id: "lead-6", text: "How do you avoid becoming a bottleneck?", difficulty: "hard" },
      
      // Mentoring
      { id: "lead-7", text: "How do you mentor junior developers?", difficulty: "medium" },
      { id: "lead-8", text: "How do you help a developer gain autonomy?", difficulty: "medium" },
      { id: "lead-9", text: "How do you support a developer who is struggling?", difficulty: "medium" },
      { id: "lead-10", text: "How do you get the team to share knowledge?", difficulty: "medium" },
      
      // Code Reviews
      { id: "lead-11", text: "How do you approach code reviews?", difficulty: "medium" },
      { id: "lead-12", text: "What makes a good code review?", difficulty: "medium" },
      { id: "lead-13", text: "How do you give technical feedback in a PR without sounding personal?", difficulty: "medium" },
      { id: "lead-14", text: "What comments should block a PR?", difficulty: "medium" },
      
      // Feedback
      { id: "lead-15", text: "How do you give feedback to another engineer?", difficulty: "medium" },
      { id: "lead-16", text: "How do you give difficult feedback?", difficulty: "hard" },
      { id: "lead-17", text: "How do you receive feedback?", difficulty: "medium" },
      
      // Disagreements
      { id: "lead-18", text: "How do you handle disagreement with another developer?", difficulty: "medium" },
      { id: "lead-19", text: "What would you do if two engineers can't agree on a technical decision?", difficulty: "hard" },
      { id: "lead-20", text: "How do you handle conflict within the team?", difficulty: "hard" },
      
      // Influence
      { id: "lead-21", text: "How do you influence without formal authority?", difficulty: "hard" },
      { id: "lead-22", text: "How do you get buy-in for a technical decision?", difficulty: "hard" },
      
      // Decision Making
      { id: "lead-23", text: "How do you make technical decisions when there are trade-offs?", difficulty: "hard" },
      { id: "lead-24", text: "How do you decide between multiple technically valid solutions?", difficulty: "hard" },
      { id: "lead-25", text: "How do you handle a decision when there's no consensus?", difficulty: "hard" },
      
      // Communication
      { id: "lead-26", text: "How do you communicate bad news to stakeholders?", difficulty: "hard" },
      { id: "lead-27", text: "How do you handle pressure from product or management?", difficulty: "hard" },
      { id: "lead-28", text: "What do you do if a committed date no longer seems realistic?", difficulty: "hard" },
      { id: "lead-29", text: "How do you explain technical trade-offs in business language?", difficulty: "hard" },
      
      // Delegation
      { id: "lead-30", text: "How do you delegate work effectively?", difficulty: "medium" },
      { id: "lead-31", text: "How do you follow up without micromanaging?", difficulty: "hard" },
      { id: "lead-32", text: "How do you improve delivery without micromanaging?", difficulty: "hard" },
      
      // Team Management
      { id: "lead-33", text: "How do you keep the team aligned?", difficulty: "medium" },
      { id: "lead-34", text: "How do you protect the team from too much context switching?", difficulty: "medium" },
      { id: "lead-35", text: "How do you handle a teammate who is blocking delivery?", difficulty: "hard" },
      { id: "lead-36", text: "How do you handle an underperforming developer?", difficulty: "hard" },
      { id: "lead-37", text: "How do you manage technical debt as a team lead?", difficulty: "hard" },
      
      // Onboarding
      { id: "lead-38", text: "How do you onboard a new developer into the team?", difficulty: "medium" },
      
      // Remote Work
      { id: "lead-39", text: "How do you work in remote or distributed teams?", difficulty: "medium" },
      { id: "lead-40", text: "What do you document and what do you prefer to discuss synchronously?", difficulty: "medium" },
      
      // Advanced - Cross-Team
      { id: "lead-41", text: "How would you lead a cross-team initiative technically?", difficulty: "hard" },
      { id: "lead-42", text: "How would you create alignment between engineering, product, design, and management?", difficulty: "hard" },
      
      // Advanced - Decision Making
      { id: "lead-43", text: "How would you make an irreversible or hard-to-reverse technical decision?", difficulty: "hard" },
      { id: "lead-44", text: "How would you handle a technical decision when the team is divided 50/50?", difficulty: "hard" },
      { id: "lead-45", text: "How would you change a previous decision without losing credibility?", difficulty: "hard" },
      
      // Advanced - Self-Awareness
      { id: "lead-46", text: "How would you detect that you yourself are the team's bottleneck?", difficulty: "hard" },
      { id: "lead-47", text: "How would you develop future technical leaders within the team?", difficulty: "hard" },
      
      // Advanced - Difficult People
      { id: "lead-48", text: "How would you handle a brilliant but difficult engineer?", difficulty: "hard" },
      { id: "lead-49", text: "How would you act if someone delivers a lot of code but lowers overall quality?", difficulty: "hard" },
      
      // Advanced - Management
      { id: "lead-50", text: "How would you handle a situation where management pushes an unrealistic date?", difficulty: "hard" },
      { id: "lead-51", text: "How would you balance product needs with technical system health?", difficulty: "hard" },
      { id: "lead-52", text: "How would you justify technical debt investment with business impact?", difficulty: "hard" },
      
      // Advanced - Culture
      { id: "lead-53", text: "How would you create technical standards without imposing them authoritatively?", difficulty: "hard" },
      { id: "lead-54", text: "How would you improve the team's ownership culture?", difficulty: "hard" },
      { id: "lead-55", text: "How would you know if the team is truly functioning well?", difficulty: "hard" },
      
      // Advanced - Change Management
      { id: "lead-56", text: "How would you manage an organizational change that affects the team?", difficulty: "hard" },
      { id: "lead-57", text: "How would you handle a drop in morale after a difficult project?", difficulty: "hard" },
      
      // Advanced - Visibility
      { id: "lead-58", text: "How would you give visibility to the team's invisible work?", difficulty: "hard" },
      { id: "lead-59", text: "How would you lead a process improvement without turning it into bureaucracy?", difficulty: "hard" },
      { id: "lead-60", text: "How would you evaluate your own impact as a technical leader?", difficulty: "hard" }
    ]
  };
