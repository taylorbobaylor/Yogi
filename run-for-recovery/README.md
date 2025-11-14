# 🏃 Run for Recovery - Pocket Tool

> **One Day at a Time** - A comprehensive recovery support tool built with modern web technologies

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)
![Tests](https://img.shields.io/badge/Tests-22%20passing-success)

## 📖 About This App

**Run for Recovery - Pocket Tool** is a free, privacy-focused web application designed to support individuals in their recovery journey from alcohol addiction. The app provides daily tools, tracking features, inspirational content, and community resources—all in one place.

### 🎯 Purpose

This tool helps people in recovery by providing:
- **Daily accountability** through habit tracking
- **Sobriety milestone tracking** with real-time countdown
- **Mental wellness tools** including guided breathing and journaling
- **Spiritual support** with daily verses and inspirational actions
- **Community connections** through meeting links and support groups
- **Privacy-first design** with all data stored locally on your device

### ✨ Key Features

1. **⏱️ Sobriety Timer**
   - Set your sobriety date and track days, hours, minutes, seconds
   - Real-time countdown that updates every second
   - Shareable sobriety milestones
   - Date validation to prevent future dates
   - Persistent storage (never lose your progress)

2. **🫁 Box Breathing Exercise**
   - Interactive 4-step breathing guidance (Inhale → Hold → Exhale → Hold)
   - 4-second cycles for optimal relaxation
   - Visual animations with smooth transitions
   - Click to start/stop anytime
   - Helps with anxiety, stress, and cravings

3. **📝 Gratitude Journal**
   - Track your mood with 7 emoji options (😀😔😡😢😌😱😇)
   - Write and save unlimited journal entries
   - Review past entries to track emotional progress
   - Copy entries to share with sponsors or therapists
   - Local storage keeps your thoughts private

4. **✅ Daily Habits Tracker**
   - 4 essential recovery habits to complete daily:
     - Pray / Reflect
     - Call Three Other Alcoholics
     - Read Daily Reflection
     - Hit a Meeting
   - Visual completion feedback
   - Builds consistency and accountability

5. **💡 Daily Action Generator**
   - 10 recovery-focused action suggestions
   - Randomized daily inspiration
   - Mindfulness, connection, and service activities
   - Generate unlimited new suggestions

6. **📖 Bible Verse Generator**
   - Curated verses for strength and encouragement
   - Random selection for daily inspiration
   - Copy verses to share or save
   - 6 powerful recovery-focused scriptures

7. **🔗 Resource Links**
   - **Online Zoom Meetings** - Join virtual AA meetings
   - **In-Person Meetings** - Find local AA meetings (via aa.org)
   - **Digital Big Book** - Access the AA Big Book online
   - **Trail Finder** - Connect with nature via AllTrails
   - **WhatsApp Community** - Join recovery support chat
   - **Donation Support** - Help keep this tool free via Venmo

8. **🌓 Light/Dark Mode**
   - Toggle between light and dark themes
   - Preference saved automatically
   - Easy on the eyes, day or night
   - Accessible design for all users

### 🛡️ Privacy & Data

- **100% Client-Side** - All data stays on your device
- **No Accounts Required** - No sign-up, no passwords
- **No Tracking** - We don't collect any personal information
- **Offline Capable** - Works without internet (after first load)
- **LocalStorage** - Your data persists between sessions

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or higher ([Download here](https://nodejs.org/))
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/run-for-recovery.git
   cd run-for-recovery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal)

The app will automatically reload when you make changes to the code.

---

## 🧪 Testing

This project includes comprehensive tests for utilities, validation, and components.

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm test -- --watch
```

### Run Tests with UI

```bash
npm test -- --ui
```

### Test Coverage

To see test coverage report:

```bash
npm test -- --coverage
```

### Test Results Location

- **Test Files**: `__tests__/` directory
  - `__tests__/lib/storage.test.ts` - localStorage utilities (10 tests)
  - `__tests__/lib/validation.test.ts` - Zod schemas (9 tests)
  - `__tests__/components/daily-habits.test.tsx` - Component tests (3 tests)

- **Test Output**: Terminal displays results after running `npm test`
- **Coverage Reports**: Generated in `coverage/` directory (if coverage flag is used)

**Current Test Status**: ✅ **22 tests passing**

---

## 🏗️ Tech Stack

### Core Framework
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety

### Styling
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS
- **[shadcn/ui](https://ui.shadcn.com/)** - Accessible component library
- **[Radix UI](https://www.radix-ui.com/)** - Headless UI primitives

### State & Validation
- **React Context API** - Theme and global state management
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation
- **LocalStorage API** - Client-side data persistence

### Testing
- **[Vitest](https://vitest.dev/)** - Fast unit test framework
- **[Testing Library](https://testing-library.com/)** - Component testing utilities
- **[jsdom](https://github.com/jsdom/jsdom)** - DOM implementation for Node.js

### UI Components
- **[Lucide React](https://lucide.dev/)** - Beautiful icon set
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications

---

## 📦 Build for Production

### Create Production Build

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### Test Production Build Locally

```bash
npm run build
npm start
```

The production server will run at [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deployment

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js apps (made by the Next.js team).

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Import Project"
   - Select your repository
   - Click "Deploy"

Your app will be live in ~2 minutes! 🚀

### Option 2: GitHub Pages (Static Export)

For GitHub Pages deployment, you need to export as static HTML:

1. **Update `next.config.ts`**

   Add the following to enable static export:
   ```typescript
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   }
   ```

2. **Add deployment script to `package.json`**
   ```json
   "scripts": {
     "deploy": "next build && npx gh-pages -d out"
   }
   ```

3. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Update repository settings**
   - Add `"homepage": "https://yourusername.github.io/run-for-recovery"` to `package.json`
   - Ensure your GitHub repo has Pages enabled (Settings → Pages)

5. **Deploy**
   ```bash
   npm run deploy
   ```

Your site will be live at `https://yourusername.github.io/run-for-recovery`

**Note**: Static export has limitations:
- No server-side features
- No API routes
- No image optimization
- This app works fine as static export since it's fully client-side!

### Option 3: Other Platforms

This Next.js app can also be deployed to:
- **Netlify** - [netlify.com](https://netlify.com)
- **Cloudflare Pages** - [pages.cloudflare.com](https://pages.cloudflare.com)
- **Railway** - [railway.app](https://railway.app)
- **Render** - [render.com](https://render.com)

---

## 📂 Project Structure

```
run-for-recovery/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page with all sections
│   ├── providers.tsx           # Context providers wrapper
│   └── globals.css             # Tailwind CSS imports
├── components/
│   ├── header/
│   │   └── site-header.tsx     # Header with theme toggle
│   ├── sections/
│   │   ├── sobriety-timer.tsx  # Sobriety countdown
│   │   ├── box-breathing.tsx   # Breathing exercise
│   │   ├── gratitude-journal.tsx # Journal with moods
│   │   ├── daily-habits.tsx    # Habit checkboxes
│   │   ├── daily-action.tsx    # Random actions
│   │   ├── daily-verse.tsx     # Random Bible verses
│   │   └── links.tsx           # Resource links
│   ├── footer/
│   │   └── site-footer.tsx     # Footer with credits
│   └── ui/                     # shadcn/ui components
├── lib/
│   ├── storage.ts              # localStorage utilities
│   ├── validation.ts           # Zod schemas
│   ├── utils.ts                # Helper functions
│   └── contexts/
│       └── theme-context.tsx   # Theme provider
├── __tests__/                  # Test files
├── public/                     # Static assets
└── package.json                # Dependencies & scripts
```

---

## 🛠️ Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with webpack |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm test` | Run all tests |
| `npm test -- --ui` | Run tests with UI |
| `npm run lint` | Lint code with ESLint |

### Development Server Instances

When you run `npm run dev`, the development server will start on an available port:

- **Default**: `http://localhost:3000`
- **If port 3000 is busy**: `http://localhost:3001` (or next available)

The terminal will display the exact URL, for example:
```
▲ Next.js 16.0.1 (webpack)
- Local:        http://localhost:3001
- Network:      http://192.168.1.132:3001
```

- **Local URL**: Access from the same computer
- **Network URL**: Access from other devices on your network (phone, tablet, etc.)

### Hot Reload

The dev server includes **Fast Refresh** (Hot Module Replacement):
- Edits to components reload instantly without losing state
- Syntax errors show overlay in browser
- Changes to `app/` files auto-update

---

## 🤝 Contributing

This is an open-source recovery tool. Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available for anyone to use, modify, and distribute.

---

## 💖 Support

If this tool helps you or someone you love, consider supporting the project:

- **Donate via Venmo**: [@Corey-Gay-3](https://venmo.com/u/Corey-Gay-3)
- **Share the app** with others in recovery
- **Star the repository** on GitHub
- **Contribute** features or bug fixes

---

## 📞 Crisis Resources

**If you or someone you know is in crisis:**

- **National Suicide Prevention Lifeline**: 1-800-273-8255
- **SAMHSA National Helpline**: 1-800-662-4357 (24/7 free treatment referral)
- **Crisis Text Line**: Text HOME to 741741

---

## 🙏 Credits

**Designed by Corey** © RunForRecovery Productions

**Follow us on Instagram**: [@reverserunners](https://www.instagram.com/reverserunners)

**Built with**:
- Next.js team for the amazing framework
- shadcn for the beautiful UI components
- The recovery community for inspiration and feedback

---

## 📊 Current Status

- ✅ All features implemented and working
- ✅ 22 tests passing
- ✅ TypeScript strict mode enabled
- ✅ Fully responsive design
- ✅ Accessible (WCAG compliant)
- ✅ Production ready

---

**One day at a time. You've got this. 💪**
