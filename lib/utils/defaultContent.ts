export const generateDefaultContent = (title: string, description: string, topics: string[]): string => {
  return `# ${title}

## Overview

${description}

This section covers essential concepts and best practices that every senior engineer should master.

## Key Topics

${topics.map(topic => `### ${topic}

This is an important concept in ${title}. Understanding this topic will help you make better technical decisions and communicate effectively in interviews.

**Key Points:**
- Understand the fundamentals
- Know when and why to use this approach
- Be aware of trade-offs and alternatives
- Practice explaining this concept clearly

`).join('\n')}

## Best Practices

When working with these technologies and concepts:

1. **Start with fundamentals** - Build a solid foundation before diving into advanced topics
2. **Practice regularly** - Hands-on experience is crucial for retention
3. **Learn from real-world examples** - Study production systems and case studies
4. **Stay updated** - Technology evolves, keep learning
5. **Teach others** - Explaining concepts solidifies your understanding

## Interview Tips

- Be prepared to explain concepts at different levels of detail
- Use real examples from your experience when possible
- Discuss trade-offs and alternatives
- Show your thought process, not just the answer
- Ask clarifying questions before answering

## Next Steps

After studying this content:
1. Review the practice questions
2. Try the flashcards mode for active recall
3. Take the quiz to test your knowledge
4. Practice explaining these concepts out loud`;
};
