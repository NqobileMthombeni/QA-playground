# 🚀 Quick Start Guide - QA Playground

**Project**: QA Playground Management Dashboard  
**Status**: ✅ Production Ready  
**Dev Server**: http://localhost:5175/

---

## ⚡ 60-Second Setup

```bash
# 1. Navigate to project
cd /Users/nqobile.mthombeni/Desktop/project2

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:5175/
```

**That's it! App is running.** 🎉

---

## 📱 What to Try First

### 1️⃣ Explore the Dashboard
- URL: http://localhost:5175/
- See: 6 stat cards with key metrics
- Try: Toggle dark/light mode (button in top right)

### 2️⃣ View Bug List
- Click: "🐛 Bug List" in navigation
- See: 4 sample bugs with filtering
- Try: Filter by severity or status

### 3️⃣ View Bug Details
- Click: Any bug in the list
- See: Full bug information + status history
- Try: Change status (note: only valid transitions allowed)

### 4️⃣ Create Test Run
- Click: "🧪 Test Results" in navigation
- Click: "Create New Test Run"
- Fill: Name and environment
- See: Real-time pass rate calculation

### 5️⃣ View Metrics Dashboard
- Click: "📊 Metrics" in navigation
- See: 6 key QA metrics
- Scroll: View 5 different chart types
- Try: Hover over charts for details

---

## 🎯 Key Features to Explore

### Bug Management
```
✅ Create bugs with full details
✅ View bug lifecycle with status history
✅ Change status with validation
✅ Filter by severity/status/search
✅ See who changed what and why
```

### Test Execution
```
✅ Create new test runs
✅ Track test results
✅ Calculate pass rate
✅ View detailed results
✅ Filter by environment
```

### Analytics
```
✅ 7 critical QA metrics
✅ 5 interactive charts
✅ Trend analysis
✅ Quality indicators
✅ Export ready data
```

---

## 📚 Understanding the Code

### Project Structure
```
src/
├── pages/          ← Main application pages
├── components/     ← Reusable UI components
├── services/       ← Business logic & data
├── types/          ← TypeScript definitions
└── utils/          ← Helper functions
```

### Main Pages
- **Dashboard**: Overview with stats
- **BugList**: List of all bugs
- **BugDetail**: Detailed bug view
- **CreateBug**: Report new bug
- **TestRunsPage**: Test execution
- **MetricsPage**: Analytics dashboard

### Services
- **bugService**: Bug CRUD + workflow
- **testRunService**: Test execution
- **metricsService**: QA metrics (14 functions)

---

## 🧪 Running Tests

```bash
# Run all tests once
npm test

# Watch mode (re-run on file changes)
npm test:watch

# Coverage report
npm test:coverage
```

**Expected Result**: 37 tests passing ✅

---

## 🏗️ Building for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview

# Output location: dist/ folder
```

**Build Size**: 655KB (192KB gzipped)

---

## 🎨 Customizing the App

### Change Colors
Edit: `src/components/Badge.tsx`
```typescript
// Modify color variants
const variantStyles = {
  critical: { bg: '#fee2e2', ... },
  // ... more colors
}
```

### Add New Metrics
Edit: `src/services/metricsService.ts`
```typescript
// Add new calculation function
export function newMetric(data: any): number {
  // Your calculation
  return result;
}
```

### Create New Page
1. Create: `src/pages/NewPage.tsx`
2. Import in: `src/App.tsx`
3. Add to: `renderPage()` switch statement
4. Link in: `src/components/Navigation.tsx`

---

## 💻 Available Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run preview          # Preview build
npm run lint             # Run ESLint
npm test                 # Run tests once
npm test:watch           # Watch mode
npm test:coverage        # Coverage report
```

---

## 📖 Documentation Files

Read these to understand the project:

1. **PROJECT_COMPLETE.md** ← Start here
2. **PHASE_2_3_COMPLETE.md** ← Feature details
3. **PHASE_1_COMPLETE.md** ← Backend details
4. **FILE_INVENTORY.md** ← File structure

---

## 🐛 Common Issues

### Issue: Port 5175 is in use
```bash
# Kill process on port 5175
lsof -ti:5175 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Issue: Changes not reflecting
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Issue: TypeScript errors
```bash
# Check type compilation
npx tsc -b

# Reset build cache
rm -rf dist/ node_modules/.vite/
npm run build
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts - select "Vite" for framework
```

### Deploy to Netlify
```bash
# Drag & drop the dist/ folder to Netlify
# Or use Netlify CLI
npm i -g netlify-cli
netlify deploy
```

### Deploy to GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in Settings
3. Select `main` branch, `docs` folder
4. Build using `npm run build` and commit `dist/` as `docs/`

---

## 🎓 Learning Resources

### Understanding the Architecture
- Check `src/App.tsx` - Main router
- Check `src/pages/` - Page components
- Check `src/services/` - Business logic

### Understanding the Data Flow
1. User clicks button → Handler function
2. Handler calls service → Fetches/processes data
3. Service returns data → Component updates state
4. Component re-renders → Updated UI displayed

### Understanding the Tests
```bash
# Run tests in watch mode
npm test:watch

# See test output
# Check: src/services/__tests__/metricsService.test.ts

# Run specific test
npm test -- --testNamePattern="calculateTestPassRate"
```

---

## ✅ Verification Checklist

- [ ] Dev server running at http://localhost:5175/
- [ ] Can navigate between all 7 pages
- [ ] Dark/Light mode toggle works
- [ ] Bug list filters work
- [ ] Can view bug details
- [ ] Can change bug status
- [ ] Metrics charts display
- [ ] Tests pass with `npm test`
- [ ] Production build completes with `npm run build`

---

## 🎯 Next Steps

### Short Term (1-2 weeks)
- [ ] Deploy to Vercel/Netlify
- [ ] Share with recruiters
- [ ] Gather feedback
- [ ] Fix any issues

### Medium Term (2-4 weeks)
- [ ] Add more test coverage
- [ ] Implement real backend
- [ ] Add user authentication
- [ ] Write E2E tests

### Long Term (1-2 months)
- [ ] Role-based access control
- [ ] Advanced filtering
- [ ] Report generation
- [ ] CI/CD pipeline

---

## 📞 Quick Reference

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Build | `npm run build` |
| Test | `npm test` |
| Test watch | `npm test:watch` |
| Type check | `npx tsc -b` |
| Deploy | `npm run build` → upload `dist/` |

---

## 🎉 You're Ready!

Everything is set up and working. The app is:
- ✅ Fully functional
- ✅ Well documented
- ✅ Production ready
- ✅ Deployed ready

**Time to show it off to the world! 🚀**

---

## 💬 Questions?

Check these docs:
- **"How do I...?"** → FILE_INVENTORY.md
- **"What features...?"** → PROJECT_COMPLETE.md
- **"How does it work...?"** → PHASE_2_3_COMPLETE.md
- **"What metrics...?"** → PHASE_1_COMPLETE.md

---

**Built with ❤️ for junior developers**

*Last Updated: February 28, 2026*
