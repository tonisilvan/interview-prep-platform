# 🎓 Interview Prep Platform

A comprehensive, interactive study platform for **Senior Software Engineer / Team Lead** interview preparation. Built with Next.js, TypeScript, and TailwindCSS.

## ✨ Features

### 📖 Study Mode (Udemy-style)
- **Lesson Content First**: Read and understand concepts before practicing
- **Text-to-Speech**: Listen to lessons with built-in browser TTS
- **Markdown Support**: Rich content with code examples and formatting
- **Practice Questions**: Test knowledge after studying each lesson
- **Voice Answer Practice**: 🎤 Record your answers and get AI feedback
  - Speech-to-text transcription
  - AI evaluation with GPT-4
  - Score from 0-10
  - Detailed feedback with strengths and improvements
- **Progress Tracking**: Mark questions as completed

### 🧠 Flashcards Mode
- **Interactive Cards**: 3D flip animation
- **Spaced Repetition**: Mark cards as "known" or "review"
- **Navigation**: Move between cards easily
- **Progress Indicator**: Track your position in the deck

### ✅ Quiz Mode
- **Self-Assessment**: "I know this" vs "Need to review"
- **Timer**: Track how long you take
- **Results Summary**: See what you know and what needs work
- **Retake Option**: Practice until you master it

### 📊 Dashboard
- **Overall Progress**: Visual statistics and completion percentage
- **Phase Organization**: Content organized in 3 phases
  - Phase 1: Essential Foundation
  - Phase 2: Technical Differentiators
  - Phase 3: Complete Profile
- **Section Cards**: Quick access to all topics with progress bars

### 💾 Progress Persistence
- **LocalStorage**: Your progress is saved automatically
- **Cross-Session**: Resume where you left off
- **Statistics**: Track completed questions and sections

## 📚 Content Covered

**11 comprehensive sections** with **686 interview questions** and **100% theory coverage**:

### Phase 1 - Essential Foundation
1. **Java Core** - OOP, Collections, Streams, Concurrency, JVM
2. **Spring / Spring Boot / Spring Cloud** - DI, REST APIs, Microservices
3. **Architecture / System Design** - Scalability, Resilience, Distributed Systems
4. **AWS / Cloud** - EC2, S3, Lambda, VPC, CloudWatch

### Phase 2 - Technical Differentiators
5. **Kafka / Messaging** - Event-Driven Architecture, Streams
6. **Docker / Kubernetes / CI-CD** - Containers, Orchestration, Pipelines
7. **Observability / Monitoring** - Logs, Metrics, Traces, SLOs
8. **Testing / Quality** - Unit, Integration, E2E, TDD
9. **Databases** - SQL, NoSQL, Modeling, Performance
10. **Security** - Authentication, Authorization, OWASP, Secure Design

### Phase 3 - Complete Profile
11. **React / Frontend** - Components, Hooks, State Management
12. **AI Applied Engineering** - LLMs, RAG, Embeddings, Prompt Engineering
13. **Agile / Delivery** - Scrum, Planning, Product Collaboration

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd interview-prep-platform

# Install dependencies
npm install

# Set up environment variables (for AI features)
cp .env.local.example .env.local
# Edit .env.local and add your OpenAI API key

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### OpenAI API Key Setup (Optional but Recommended)

The voice answer evaluation feature requires an OpenAI API key:

1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a `.env.local` file in the root directory
3. Add your key: `OPENAI_API_KEY=sk-your-key-here`
4. Restart the development server

**Note**: The app works without an API key, but voice answer evaluation will not be available.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Markdown**: react-markdown
- **Text-to-Speech**: Web Speech API (built-in browser)
- **Speech-to-Text**: Web Speech Recognition API
- **AI Evaluation**: OpenAI GPT-4o-mini
- **State Management**: React Hooks + LocalStorage

## 📁 Project Structure

```
interview-prep-platform/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout with navigation
│   ├── page.tsx                 # Dashboard (home page)
│   ├── study/                   # Study mode pages
│   │   ├── page.tsx            # Section list
│   │   └── [sectionId]/        # Individual section
│   ├── flashcards/              # Flashcards mode
│   │   ├── page.tsx
│   │   └── [sectionId]/
│   └── quiz/                    # Quiz mode
│       ├── page.tsx
│       └── [sectionId]/
├── components/                   # React components
│   ├── Dashboard.tsx            # Main dashboard
│   ├── Navigation.tsx           # Top navigation bar
│   └── LessonContent.tsx        # Lesson viewer with TTS
├── lib/                         # Utilities and data
│   ├── data/
│   │   └── sections.ts          # All content and questions
│   └── hooks/
│       └── useProgress.ts       # Progress tracking hook
└── styles/
    └── globals.css              # Global styles
```

## 🎯 Usage

### Study a Section
1. Go to **Study Mode**
2. Select a section
3. Read the **Lesson Content** tab
4. Click **"Read Aloud"** to listen
5. Switch to **Practice Questions** tab
6. Mark questions as you learn them

### Practice with Flashcards
1. Go to **Flashcards Mode**
2. Select a section
3. Click cards to flip and see answers
4. Mark cards as "known" when confident
5. Navigate with Previous/Next buttons

### Take a Quiz
1. Go to **Quiz Mode**
2. Select a section
3. Answer "I know this" or "Need to review"
4. Review your results
5. Retake to improve

## 🌐 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Build for Production

```bash
npm run build
npm start
```

## 🔮 Future Enhancements

- [ ] Dark mode
- [ ] Export progress to PDF
- [ ] PWA support (offline mode)
- [ ] Spaced repetition algorithm
- [ ] Analytics and charts
- [ ] User accounts and cloud sync
- [ ] Community-contributed content
- [ ] Mobile app version

## 📝 Adding New Content

Edit `lib/data/sections.ts` to add or modify:
- Sections
- Topics
- Questions
- Lesson content (Markdown supported)

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📄 License

MIT License - feel free to use this for your own interview preparation or as a portfolio project.

## 👤 Author

Created as a comprehensive interview preparation tool and portfolio project.

---

**Good luck with your interviews!** 🚀
