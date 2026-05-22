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
  - **Advanced Interview Scoring System** (0-10 calibration)
  - Scientific evaluation based on spoken answers
  - Detailed feedback with strengths and improvements
  - **New**: Custom evaluation engine for interview-ready answers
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
1. **Java Core** (61 questions) - OOP, Collections, Streams, Concurrency, JVM
2. **Spring / Spring Boot / Spring Cloud** (66 questions) - DI, REST APIs, Microservices
3. **Architecture / System Design** (60 questions) - Scalability, Resilience, Distributed Systems
4. **AWS / Cloud** (60 questions) - EC2, S3, Lambda, VPC, CloudWatch

### Phase 2 - Technical Differentiators
5. **Kafka / Messaging** (66 questions) - Event-Driven Architecture, Streams
6. **Docker / Kubernetes / CI-CD** (68 questions) - Containers, Orchestration, Pipelines
7. **Observability / Monitoring** (60 questions) - Logs, Metrics, Traces, SLOs
8. **Testing / Quality** (65 questions) - Unit, Integration, E2E, TDD
9. **Databases** (60 questions) - SQL, NoSQL, Modeling, Performance
10. **Security** (60 questions) - Authentication, Authorization, OWASP, Secure Design

### Phase 3 - Complete Profile
11. **React / Frontend** (60 questions) - Components, Hooks, State Management
12. **AI Applied Engineering** (60 questions) - LLMs, RAG, Embeddings, Prompt Engineering
13. **Agile / Delivery** (60 questions) - Scrum, Planning, Product Collaboration

## 🎯 Advanced Interview Scoring System

### Scientific Evaluation (0-10 Scale)
- **0-2**: Incorrect or mostly unrelated answer
- **3-4**: Some correct keywords, but unclear, vague, or missing the main purpose
- **5-6**: Acceptable interview answer. Correct core idea, understandable explanation, but limited depth
- **7-8**: Strong answer. Clear definition, purpose, proper usage, example, and at least one trade-off or pitfall
- **9-10**: Excellent senior-level answer. Precise, structured, includes best practices, trade-offs, real-world example, and common mistakes

### Key Features
- **Spoken Answer Friendly**: Evaluates concise, spoken responses (not textbook explanations)
- **No Penalty for Brevity**: Short answers pass if they cover essential concepts
- **Interview-Ready Focus**: Emphasizes practical understanding over academic detail
- **Smart Feedback**: Provides specific strengths and improvement areas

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
- **AI Evaluation**: Custom Interview Scoring Engine + OpenAI GPT-4o-mini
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
│   ├── quiz/                    # Quiz mode
│   │   ├── page.tsx
│   │   └── [sectionId]/
│   └── api/                     # API endpoints
│       └── evaluate-answer/     # Interview scoring API
├── components/                   # React components
│   ├── Dashboard.tsx            # Main dashboard
│   ├── Navigation.tsx           # Top navigation bar
│   └── LessonContent.tsx        # Lesson viewer with TTS
├── lib/                         # Utilities and data
│   ├── data/                    # Content sections
│   │   └── sections/           # Individual section files
│   ├── evaluation/             # Interview scoring system
│   │   └── interviewScorer.ts  # Advanced scoring engine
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

### Voice Answer Practice
1. In Study Mode, click the microphone button
2. Record your answer (60 seconds max)
3. Get instant evaluation with 0-10 score
4. Review detailed feedback and suggestions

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

## 📊 Content Statistics

- **Total Questions**: 686
- **Theory Coverage**: 100% (all questions have comprehensive theory)
- **Sections**: 11 comprehensive topics
- **Difficulty Levels**: Easy, Medium, Hard
- **Study Modes**: 3 (Study, Flashcards, Quiz)
- **Advanced Features**: Voice evaluation, progress tracking, spaced repetition

## 🔮 Future Enhancements

- [ ] Dark mode
- [ ] Export progress to PDF
- [ ] PWA support (offline mode)
- [ ] Advanced spaced repetition algorithm
- [ ] Analytics and charts
- [ ] User accounts and cloud sync
- [ ] Community-contributed content
- [ ] Mobile app version

## 📝 Adding New Content

Each section is in its own file in `lib/data/sections/`. Edit individual section files to add or modify:
- Questions
- Lesson content (Markdown supported)
- Topics and descriptions

## 🤝 Contributing

This is a comprehensive interview preparation platform with advanced evaluation features. Contributions are welcome!

## 📄 License

MIT License - feel free to use this for your own interview preparation or as a portfolio project.

## 👤 Author

Created as a comprehensive interview preparation tool with scientific evaluation methods.

---

**Good luck with your interviews!** 🚀

## 📋 Complete Question List

For the complete list of all 686 questions, see `ALL_QUESTIONS_COMPLETE.md` in the repository root.
