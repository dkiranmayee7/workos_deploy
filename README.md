# CodeMasterr - DSA Platform + GitHub Integration + Job Board

A full-stack Next.js application combining DSA problem solving, GitHub integration, and job postings.

## Features

- 🧠 **DSA Problem Solving** - LeetCode-style problems with Monaco editor and real-time code execution
- 💼 **Job Board** - LinkedIn-style job postings and applications
- 🔗 **GitHub Integration** - Display user repositories on profiles
- 👤 **User Profiles** - Showcase solved problems and GitHub repos
- 🔐 **Authentication** - Secure login with iron-session
- 🎨 **Modern UI** - Beautiful animations with Framer Motion and Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL
- **Auth**: iron-session, bcryptjs
- **Code Editor**: Monaco Editor (VS Code)
- **Code Execution**: Piston API
- **UI Components**: Radix UI, Lucide Icons
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Docker (for PostgreSQL)

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Start PostgreSQL database:
```bash
docker-compose up -d
```

3. Setup environment variables:
The `.env.local` file already exists with default values. Update if needed:
```env
DATABASE_URL="postgresql://workos:workos123@localhost:5434/workos?schema=public"
JWT_SECRET="your-secret-key"
IRON_SESSION_PASSWORD="your-session-password-min-32-chars"
GITHUB_CLIENT_ID="your-github-oauth-app-client-id"
GITHUB_CLIENT_SECRET="your-github-oauth-app-client-secret"
GITHUB_CALLBACK_URL="http://localhost:3000/api/github/connect"
PISTON_API_URL="https://emkc.org/api/v2/piston"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. Run database migrations and seed:
```bash
npx prisma generate
npx prisma migrate dev
npx prisma db seed
```

5. Start the development server:
```bash
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Default Credentials

After seeding, you can create new accounts or use these test scenarios:
- Sign up as a **Developer** (USER role) to solve problems and apply to jobs
- Sign up as a **Company** (COMPANY role) to post jobs

## Features Overview

### Authentication
- Sign up as Developer or Company
- Secure session management with httpOnly cookies
- Protected routes

### Problems (15 pre-seeded)
- Monaco code editor with syntax highlighting
- Support for JavaScript, Python, and Java
- Real-time code execution via Piston API
- Run against visible test cases
- Submit to check all test cases (including hidden)
- Track solved problems

### Jobs
- Browse job listings
- Filter by job type, location, skills
- Companies can post jobs
- Users can apply with cover letters

### Profiles
- View user statistics
- See all solved problems
- Display GitHub repositories (with OAuth)

## Project Structure

```
src/
├── app/
│   ├── (auth)/              # Auth pages
│   ├── (main)/              # Protected pages
│   ├── api/                 # API routes
│   └── layout.tsx
├── components/
│   ├── ui/                  # UI components
│   ├── aceternity/          # Aceternity-style
│   ├── auth/                # Auth forms
│   ├── layout/              # Navbar
│   └── problems/            # Code editor
├── lib/
│   ├── db/                  # Prisma
│   ├── auth/                # Sessions
│   └── api/                 # Utilities
└── types/                   # TypeScript
```

## API Routes

### Auth
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`

### Problems
- `GET /api/problems`
- `GET /api/problems/[id]`
- `POST /api/execute`
- `POST /api/problems/submit`

### Jobs
- `GET /api/jobs`
- `POST /api/jobs`
- `GET /api/jobs/[id]`
- `POST /api/jobs/apply`

### Users
- `GET /api/users/[username]`

### GitHub
- `GET /api/github/connect`

## Development Commands

```bash
# Development
pnpm dev

# Build
pnpm build

# Production
pnpm start

# Database GUI
npx prisma studio

# Regenerate Prisma client
npx prisma generate
```

## GitHub OAuth Setup (Optional)

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Create new OAuth App
3. Set callback URL to `http://localhost:3000/api/github/connect`
4. Copy Client ID and Secret to `.env.local`

## License

MIT
