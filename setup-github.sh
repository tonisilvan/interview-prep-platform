#!/bin/bash

echo "🚀 Preparing Interview Prep Platform for GitHub upload..."

# 1. Create .gitignore if it doesn't exist
if [ ! -f .gitignore ]; then
    echo "📝 Creating .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Production builds
.next/
out/
build/
dist/

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
logs
*.log

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Coverage directory used by tools like istanbul
coverage/

# Temporary files
*.temp
*-temp.*
temp/

# Scripts
extract_questions.js
setup-github.sh
EOF
fi

# 2. Replace README with the new one
echo "📄 Updating README..."
mv README.md README_OLD.md
mv README_NEW.md README.md

# 3. Create package.json if it doesn't exist
if [ ! -f package.json ]; then
    echo "📦 Creating package.json..."
    cat > package.json << 'EOF'
{
  "name": "interview-prep-platform",
  "version": "1.0.0",
  "description": "A comprehensive interview preparation platform with 686 questions and advanced evaluation system",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^16.2.6",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "typescript": "^5.6.3",
    "@types/node": "^22.9.3",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "tailwindcss": "^3.4.15",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "lucide-react": "^0.460.0",
    "react-markdown": "^9.0.1",
    "remark-gfm": "^4.0.0"
  },
  "devDependencies": {
    "eslint": "^8.57.1",
    "eslint-config-next": "^16.2.6"
  }
}
EOF
fi

# 4. Create .env.local.example
if [ ! -f .env.local.example ]; then
    echo "🔧 Creating .env.local.example..."
    cat > .env.local.example << 'EOF'
# OpenAI API Key for voice answer evaluation (optional)
# Get your key from: https://platform.openai.com/api-keys
OPENAI_API_KEY=sk-your-key-here
EOF
fi

# 5. Initialize git repository
if [ ! -d .git ]; then
    echo "🔧 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Interview Prep Platform with 686 questions and advanced evaluation system"
    
    echo ""
    echo "✅ Repository ready for GitHub!"
    echo ""
    echo "📋 Next steps:"
    echo "1. Create a new repository on GitHub"
    echo "2. Run these commands:"
    echo "   git remote add origin https://github.com/yourusername/interview-prep-platform.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "📊 Project features:"
    echo "• 686 interview questions across 11 sections"
    echo "• 100% theory coverage"
    echo "• Advanced interview scoring system (0-10 scale)"
    echo "• Voice answer evaluation"
    echo "• Multiple study modes (Study, Flashcards, Quiz)"
    echo "• Progress tracking and persistence"
    echo "• Built with Next.js, TypeScript, TailwindCSS"
    echo ""
    echo "🎯 Ready to deploy to Vercel or any hosting platform!"
else
    echo "ℹ️  Git repository already exists"
    echo "📊 Project features:"
    echo "• 686 interview questions across 11 sections"
    echo "• 100% theory coverage"
    echo "• Advanced interview scoring system (0-10 scale)"
    echo "• Voice answer evaluation"
    echo "• Multiple study modes (Study, Flashcards, Quiz)"
    echo "• Progress tracking and persistence"
    echo "• Built with Next.js, TypeScript, TailwindCSS"
fi

echo ""
echo "🎉 Interview Prep Platform ready for GitHub upload!"
