# BioSync: Week-by-Week Action Plan & Skills Tracker

## PART 1: 16-WEEK DETAILED ACTION PLAN

### WEEKS 1-2: Foundation Setup (10 hours/week)

#### Week 1: Environment Setup
**Goal**: Get all tools installed and accounts created

**Monday**
- [ ] Download VS Code (20 min)
- [ ] Download Node.js (10 min)
- [ ] Create GitHub account (5 min)
- [ ] Create Vercel account (5 min)
- [ ] Total: 40 minutes

**Tuesday**
- [ ] Download Git (or use GitHub Desktop) (20 min)
- [ ] Learn git basics (1 hour) → 30-minute YouTube video
- [ ] Initialize first repo locally (20 min)
- [ ] Push to GitHub (15 min)
- [ ] Total: 1.75 hours

**Wednesday**
- [ ] Create Railway.app account (10 min)
- [ ] Create Upstash account (10 min)
- [ ] Create Google Cloud project (20 min)
- [ ] Create Figma account (5 min)
- [ ] Watch: "Node.js for beginners" (1 hour)
- [ ] Total: 1.75 hours

**Thursday**
- [ ] Install PostgreSQL locally (15 min)
- [ ] Create first PostgreSQL database (15 min)
- [ ] Learn SQL basics (1 hour 30 min)
- [ ] Create users table (15 min)
- [ ] Total: 2 hours 15 min

**Friday**
- [ ] Review week's learning (30 min)
- [ ] Create first Express server (30 min)
- [ ] Test locally (15 min)
- [ ] Push to GitHub (15 min)
- [ ] Total: 1.5 hours

**Saturday-Sunday**
- [ ] REST API concepts (1 hour)
- [ ] Free: Start freeCodeCamp JavaScript (1 hour)
- [ ] Total: 2 hours

**WEEK 1 TOTAL: 10 hours**

---

#### Week 2: Express + Database Foundation
**Goal**: Get Express server talking to PostgreSQL

**Monday**
- [ ] Learn Express routing (1 hour)
- [ ] Build first route (GET /api/hello) (30 min)
- [ ] Test with Postman (20 min)
- [ ] Total: 1.75 hours

**Tuesday**
- [ ] Learn Express middleware (1 hour)
- [ ] Add error handling middleware (30 min)
- [ ] Add CORS middleware (15 min)
- [ ] Total: 1.75 hours

**Wednesday**
- [ ] Learn PostgreSQL connection in Node (1 hour)
- [ ] Connect Express to PostgreSQL (1 hour)
- [ ] Create first database query (30 min)
- [ ] Total: 2.5 hours

**Thursday**
- [ ] Learn JWT tokens basics (1 hour)
- [ ] Implement simple JWT middleware (1 hour)
- [ ] Test authentication (30 min)
- [ ] Total: 2.5 hours

**Friday**
- [ ] Deploy Express server to Railway (1 hour)
- [ ] Test deployed API (30 min)
- [ ] Set up environment variables (15 min)
- [ ] Total: 1.75 hours

**Saturday-Sunday**
- [ ] Review & fix bugs (1 hour)
- [ ] Continue freeCodeCamp JavaScript (1.5 hours)
- [ ] Total: 2.5 hours

**WEEK 2 TOTAL: 12 hours**

---

### WEEKS 3-4: Authentication & API (12 hours/week)

#### Week 3: Google OAuth Implementation
**Goal**: Users can login with Google

**Monday**
- [ ] Learn Google OAuth flow (1 hour)
- [ ] Create Google OAuth credentials (30 min)
- [ ] Read Google strategy docs (30 min)
- [ ] Total: 2 hours

**Tuesday**
- [ ] Install Passport.js (15 min)
- [ ] Implement Google OAuth strategy (1.5 hours)
- [ ] Test login locally (30 min)
- [ ] Total: 2.25 hours

**Wednesday**
- [ ] Create User table schema (30 min)
- [ ] Save user data from OAuth (1 hour)
- [ ] Create JWT token on login (45 min)
- [ ] Total: 2.25 hours

**Thursday**
- [ ] Create login page (React basics first) (1.5 hours)
- [ ] Test Google button (45 min)
- [ ] Handle redirect (30 min)
- [ ] Total: 2.75 hours

**Friday**
- [ ] Fix bugs in auth flow (1 hour)
- [ ] Test end-to-end auth (30 min)
- [ ] Document auth endpoints (30 min)
- [ ] Total: 2 hours

**Saturday-Sunday**
- [ ] Continue React tutorial (2 hours)
- [ ] Review week (30 min)
- [ ] Total: 2.5 hours

**WEEK 3 TOTAL: 13.75 hours**

---

#### Week 4: Job Management API
**Goal**: Can submit, track, and retrieve jobs

**Monday-Friday** (similar structure to Week 3)

- [ ] Design Job table schema (45 min)
- [ ] Create POST /api/jobs endpoint (1.5 hours)
- [ ] Create GET /api/jobs/:id endpoint (1 hour)
- [ ] Create GET /api/jobs endpoint (1 hour)
- [ ] Learn Bull job queue basics (1.5 hours)
- [ ] Integrate Bull with Express (1.5 hours)
- [ ] Test job submission (1 hour)
- [ ] Test job status tracking (1 hour)

**WEEK 4 TOTAL: 13 hours**

---

### WEEKS 5-6: Tool Wrappers (BLAST, FASTA, Alignment) (15 hours/week)

#### Week 5: BLAST Wrapper
**Goal**: Can submit BLAST jobs to NCBI and get results

**Monday**
- [ ] Study NCBI BLAST API (1 hour)
- [ ] Read BLAST output format (1 hour)
- [ ] Total: 2 hours

**Tuesday-Wednesday**
- [ ] Create BLASTWrapper class (1 hour)
- [ ] Implement parameter validation (1 hour)
- [ ] Implement job submission (1.5 hours)
- [ ] Implement status polling (1.5 hours)
- [ ] Total: 5 hours

**Thursday-Friday**
- [ ] Implement result parsing (1.5 hours)
- [ ] Test with real NCBI API (1.5 hours)
- [ ] Fix bugs and refine (1 hour)
- [ ] Total: 4 hours

**Saturday-Sunday**
- [ ] Document BLAST wrapper (1 hour)
- [ ] Continue React tutorial (1 hour)
- [ ] Total: 2 hours

**WEEK 5 TOTAL: 13 hours**

---

#### Week 6: FASTA & Alignment Wrappers
**Goal**: Two more tools working

**Monday-Tuesday**
- [ ] Study EBI FASTA API (1.5 hours)
- [ ] Create FASTAWrapper class (1 hour)
- [ ] Implement full FASTA wrapper (2.5 hours)
- [ ] Test with EBI API (1 hour)
- [ ] Total: 6 hours

**Wednesday-Thursday**
- [ ] Study alignment tools (1 hour)
- [ ] Create AlignmentWrapper (2 hours)
- [ ] Test alignment (1.5 hours)
- [ ] Total: 4.5 hours

**Friday**
- [ ] Integrate all 3 wrappers into job queue (1.5 hours)
- [ ] Test end-to-end (1 hour)
- [ ] Total: 2.5 hours

**Saturday-Sunday**
- [ ] Fix bugs from testing (1.5 hours)
- [ ] React JSX/components tutorial (1.5 hours)
- [ ] Total: 3 hours

**WEEK 6 TOTAL: 15.5 hours**

---

### WEEKS 7-8: Frontend Development (15 hours/week)

#### Week 7: Login & Dashboard
**Goal**: Users see tool selection page after login

**Monday-Tuesday**
- [ ] Learn React hooks (useState, useEffect, useContext) (2 hours)
- [ ] Create project structure in React (30 min)
- [ ] Build LoginPage component (1.5 hours)
- [ ] Add Google button & redirect (1 hour)
- [ ] Total: 5 hours

**Wednesday**
- [ ] Build Dashboard component (1 hour)
- [ ] Create ToolGrid component (1 hour)
- [ ] Create Tool cards (1.5 hours)
- [ ] Total: 3.5 hours

**Thursday**
- [ ] Add navigation between pages (1 hour)
- [ ] Store JWT in localStorage (45 min)
- [ ] Implement user profile display (45 min)
- [ ] Total: 2.5 hours

**Friday**
- [ ] Deploy frontend to Vercel (45 min)
- [ ] Test deployed frontend (45 min)
- [ ] Connect to backend API (1 hour)
- [ ] Total: 2.5 hours

**Saturday-Sunday**
- [ ] Fix styling issues (1.5 hours)
- [ ] Add loading states (1 hour)
- [ ] Total: 2.5 hours

**WEEK 7 TOTAL: 16 hours**

---

#### Week 8: Tool Forms & Results Page
**Goal**: Can submit jobs and see results

**Monday-Tuesday**
- [ ] Create BLASTForm component (1.5 hours)
- [ ] Add textarea for sequence (45 min)
- [ ] Add database selector (45 min)
- [ ] Add E-value input (30 min)
- [ ] Total: 3.5 hours

**Wednesday**
- [ ] Create FASTAForm component (1.5 hours)
- [ ] Create AlignmentForm component (1.5 hours)
- [ ] Test all forms (1 hour)
- [ ] Total: 4 hours

**Thursday**
- [ ] Create ResultsPage component (1.5 hours)
- [ ] Display job status (1 hour)
- [ ] Show results in formatted way (1.5 hours)
- [ ] Total: 4 hours

**Friday**
- [ ] Add progress bar for running jobs (1 hour)
- [ ] Add download button (45 min)
- [ ] Test end-to-end (1 hour)
- [ ] Total: 2.75 hours

**Saturday-Sunday**
- [ ] Fix UI bugs (1.5 hours)
- [ ] Improve styling with Tailwind (1.5 hours)
- [ ] Total: 3 hours

**WEEK 8 TOTAL: 17 hours**

---

### WEEKS 9-10: Google Drive Integration (15 hours/week)

#### Week 9: Drive OAuth & Folder Setup
**Goal**: Users' results auto-save to their Drive

**Monday-Tuesday**
- [ ] Learn Google Drive API (1.5 hours)
- [ ] Create Google Drive OAuth scopes (45 min)
- [ ] Implement Drive authentication (1.5 hours)
- [ ] Total: 3.75 hours

**Wednesday**
- [ ] Create /createFolder endpoint (1.5 hours)
- [ ] Implement "BioSync Results" folder creation (1 hour)
- [ ] Test folder creation (1 hour)
- [ ] Total: 3.5 hours

**Thursday-Friday**
- [ ] Implement file upload to Drive (2 hours)
- [ ] Test upload with real Drive (1 hour)
- [ ] Handle errors gracefully (1 hour)
- [ ] Total: 4 hours

**Saturday-Sunday**
- [ ] Connect to job completion event (1 hour)
- [ ] Auto-upload on job finish (1.5 hours)
- [ ] Test full workflow (1.5 hours)
- [ ] Total: 4 hours

**WEEK 9 TOTAL: 15 hours**

---

#### Week 10: Job History & Cleanup
**Goal**: Users can see all their past jobs

**Monday**
- [ ] Create JobHistory component (1 hour)
- [ ] Fetch jobs from API (45 min)
- [ ] Display in list format (1 hour)
- [ ] Total: 2.75 hours

**Tuesday**
- [ ] Add filters (by tool, by date) (1.5 hours)
- [ ] Add pagination (1 hour)
- [ ] Total: 2.5 hours

**Wednesday-Thursday**
- [ ] Add download from history (1.5 hours)
- [ ] Add share functionality (1.5 hours)
- [ ] Test all features (1.5 hours)
- [ ] Total: 4.5 hours

**Friday**
- [ ] Performance optimization (1 hour)
- [ ] Fix bugs from testing (1.5 hours)
- [ ] Total: 2.5 hours

**Saturday-Sunday**
- [ ] Mobile responsiveness (1.5 hours)
- [ ] Accessibility improvements (1 hour)
- [ ] Total: 2.5 hours

**WEEK 10 TOTAL: 14.75 hours**

---

### WEEKS 11-12: Testing & Refinement (12 hours/week)

#### Week 11: Comprehensive Testing
**Goal**: Everything works together smoothly

**Monday-Tuesday**
- [ ] Write unit tests for tool wrappers (2 hours)
- [ ] Write integration tests for APIs (2 hours)
- [ ] Total: 4 hours

**Wednesday-Thursday**
- [ ] Manual testing of all features (3 hours)
- [ ] Test with real NCBI/EBI APIs (2 hours)
- [ ] Total: 5 hours

**Friday**
- [ ] Bug fixes from testing (1.5 hours)
- [ ] Performance testing (1 hour)
- [ ] Total: 2.5 hours

**Saturday-Sunday**
- [ ] Test on mobile devices (1 hour)
- [ ] Final cleanup (1 hour)
- [ ] Total: 2 hours

**WEEK 11 TOTAL: 13.5 hours**

---

#### Week 12: Documentation & Launch Prep
**Goal**: Code is documented, ready to launch

**Monday-Tuesday**
- [ ] Write API documentation (2 hours)
- [ ] Write README (1.5 hours)
- [ ] Document setup instructions (1 hour)
- [ ] Total: 4.5 hours

**Wednesday-Thursday**
- [ ] Create user guide/tutorial (1.5 hours)
- [ ] Create architecture diagram (1 hour)
- [ ] Document code comments (1.5 hours)
- [ ] Total: 4 hours

**Friday**
- [ ] Prepare for launch (1.5 hours)
- [ ] Final deployment check (1 hour)
- [ ] Total: 2.5 hours

**Saturday-Sunday**
- [ ] Buffer for unexpected issues (2 hours)
- [ ] Mental prep for launch (30 min)
- [ ] Total: 2.5 hours

**WEEK 12 TOTAL: 13.5 hours**

---

### WEEKS 13-16: Polish, Launch & First Users (10 hours/week)

#### Week 13: Public Launch 🚀
**Goal**: Tell people about BioSync

**Activities** (10 hours)
- [ ] Create landing page (2 hours)
- [ ] Write launch post (1 hour)
- [ ] Share on social media (1 hour)
- [ ] Email university professors (1 hour)
- [ ] Invite 10 beta testers (1 hour)
- [ ] Prepare for feedback (1 hour)
- [ ] Monitor for bugs (2 hours)

---

#### Week 14: User Feedback Loop
**Goal**: First 10-20 users, gather feedback

**Activities** (10 hours)
- [ ] Monitor for bugs/errors (3 hours)
- [ ] Respond to user feedback (2 hours)
- [ ] Quick bug fixes (3 hours)
- [ ] Monitor server health (1 hour)
- [ ] Update documentation (1 hour)

---

#### Week 15-16: Iteration & Growth
**Goal**: 50+ users, plan next features

**Activities** (20 hours)
- [ ] Analyze user behavior (2 hours)
- [ ] Implement user feedback (4 hours)
- [ ] Add 1-2 small requested features (3 hours)
- [ ] Marketing to more universities (2 hours)
- [ ] Plan Phase 2 features (2 hours)
- [ ] Monitor costs & scaling (1 hour)
- [ ] Community engagement (2 hours)
- [ ] Buffer for issues (2 hours)

---

## TOTAL TIME COMMITMENT

```
Weeks 1-4: 10 + 12 + 13.75 + 13 = 48.75 hours
Weeks 5-8: 13 + 15.5 + 16 + 17 = 61.5 hours
Weeks 9-12: 15 + 14.75 + 13.5 + 13.5 = 56.75 hours
Weeks 13-16: 10 + 10 + 20 + (overflow) = 40+ hours

TOTAL: 207 hours over 16 weeks

Average: 12.9 hours/week
(Manageable alongside college: 2-3 hours/day)
```

---

## PART 2: SKILLS PROGRESSION TRACKER

### Skill 1: JavaScript Fundamentals

**Week 1**: Basics
- [ ] Variables (var, let, const)
- [ ] Data types (string, number, boolean, object)
- [ ] Functions (arrow functions, parameters)
- [ ] Can write: Simple calculator, greeting function

**Week 2-3**: Advanced
- [ ] Async/await
- [ ] Promises
- [ ] ES6+ syntax (destructuring, spread operator)
- [ ] Can write: Fetch data from API, handle errors

**Week 4+**: Mastery
- [ ] Event handling
- [ ] Closures, scope
- [ ] Callbacks
- [ ] Can write: Complex async operations, Promise chains

---

### Skill 2: Node.js & Express

**Week 2**: Basics
- [ ] Express server setup
- [ ] Routes (GET, POST)
- [ ] Middleware
- [ ] Can write: Simple API with 3-4 routes

**Week 3-4**: Intermediate
- [ ] Authentication (JWT)
- [ ] Error handling
- [ ] Environment variables
- [ ] Can write: Secure API with user auth

**Week 5+**: Advanced
- [ ] Scaling considerations
- [ ] Performance optimization
- [ ] Production deployment
- [ ] Can write: Production-grade API

---

### Skill 3: React.js

**Week 7**: Basics
- [ ] Components (functional)
- [ ] JSX syntax
- [ ] Props
- [ ] Can write: Simple component with props

**Week 8**: Intermediate
- [ ] Hooks (useState, useEffect)
- [ ] Conditional rendering
- [ ] Forms & validation
- [ ] Can write: Multi-page app with forms

**Week 9+**: Advanced
- [ ] Context API
- [ ] Custom hooks
- [ ] Performance optimization
- [ ] Can write: Complex app with state management

---

### Skill 4: PostgreSQL

**Week 2**: Basics
- [ ] SELECT, INSERT, UPDATE, DELETE
- [ ] WHERE clauses
- [ ] Basic joins
- [ ] Can write: Simple queries to retrieve data

**Week 3-4**: Intermediate
- [ ] Schema design
- [ ] Primary/Foreign keys
- [ ] Indexes
- [ ] Can write: Multi-table schema, optimized queries

**Week 5+**: Advanced
- [ ] Transactions
- [ ] Stored procedures
- [ ] Performance tuning
- [ ] Can write: Complex queries with joins & aggregations

---

### Skill 5: Google APIs

**Week 9**: OAuth
- [ ] OAuth 2.0 flow
- [ ] Google credentials setup
- [ ] Login implementation
- [ ] Can write: Google login in app

**Week 10**: Drive API
- [ ] File upload
- [ ] Folder creation
- [ ] Permission management
- [ ] Can write: Auto-upload results to Drive

---

### Skill 6: Deployment

**Week 2**: Basic
- [ ] GitHub pushes
- [ ] Vercel deployment
- [ ] Can deploy: Static website

**Week 4**: Intermediate
- [ ] Railway.app deployment
- [ ] Environment variables
- [ ] Can deploy: Full-stack app

**Week 12+**: Advanced
- [ ] CI/CD pipelines
- [ ] Docker containerization
- [ ] Can deploy: Production app with auto-scaling

---

## PART 3: DAILY CHECKLIST TEMPLATE

Use this template each day:

```
DATE: ___________
TOPIC: __________

GOALS FOR TODAY:
- [ ] Goal 1 (estimated time: ___ hours)
- [ ] Goal 2 (estimated time: ___ hours)
- [ ] Goal 3 (estimated time: ___ hours)

ACTUAL PROGRESS:
- [progress %] Goal 1 (actual time: ___ hours)
- [progress %] Goal 2 (actual time: ___ hours)
- [progress %] Goal 3 (actual time: ___ hours)

BLOCKERS:
[ ] None
[ ] Need to learn: ___________
[ ] Need help with: __________
[ ] Need to research: ________

TOMORROW'S FOCUS:
- [ ] Continue: ___________
- [ ] Learn: ___________
- [ ] Fix: ___________

NOTES:
___________________________
```

---

## PART 4: WEEKLY REVIEW CHECKLIST

Every Sunday, review:

- [ ] How many hours did I work? ___
- [ ] Did I hit my goals? (Yes/No)
- [ ] What went well? _______
- [ ] What was hard? _______
- [ ] What do I need to learn? _______
- [ ] Next week's focus: _______
- [ ] Motivation level: 1-10 ___

---

## PART 5: MOTIVATION HACKS

### When You Feel Stuck

1. **Watch someone else's code** (5 min)
   - GitHub trending repos
   - YouTube tutorials
   - Helps: See you're not alone

2. **Work on a different section** (20 min)
   - Switch from backend to frontend
   - Helps: Brain refresh, momentum

3. **Test your code** (15 min)
   - Actually use what you built
   - Helps: See progress, feel accomplishment

4. **Tell a friend** (10 min)
   - Explain what you built
   - Helps: Realize how much you know

5. **Take a break** (30 min)
   - Walk, eat, sleep
   - Helps: Fresh perspective

### Track Small Wins

Keep a "wins list":
- ✅ Got Express server running
- ✅ Connected to PostgreSQL
- ✅ Implemented Google OAuth
- ✅ BLAST wrapper functional
- ✅ Frontend deployed
- ...

Review weekly. You're making progress!

---

## PART 6: WHEN TO GET HELP

### Ask for Help When:
- Blocked for >30 minutes on same issue
- Error message you can't understand
- Conceptual confusion (not just syntax)
- Need code review

### Where to Get Help:
1. **Google the error** (80% of time works)
2. **Stack Overflow** (search similar questions)
3. **Official documentation** (usually has examples)
4. **YouTube tutorials** (visual learners)
5. **Discord communities** (Node.js, React servers)
6. **Ask professor/mentor** (expert advice)

### How to Ask for Help:
Good question format:
```
Problem: [What are you trying to do?]
Expected: [What should happen?]
Actual: [What's actually happening?]
Error: [Paste exact error message]
Code: [Show relevant code snippet]
What I tried: [What did you already try?]
```

---

## PART 7: STAYING HEALTHY

Build habits to avoid burnout:

```
DAILY:
├─ Sleep 7-8 hours (essential for learning)
├─ Exercise 30 min (helps focus)
├─ Eat well (fuel for coding)
└─ Take breaks every 50 min (Pomodoro)

WEEKLY:
├─ 1 full day off (no coding)
├─ Social time (friends, family)
├─ Reflect on progress
└─ Adjust next week's plan

MONTHLY:
├─ Celebrate milestone
├─ Review goals
├─ Update project roadmap
└─ Share progress publicly
```

---

## FINAL THOUGHTS

**You've got 16 weeks and 207 hours.**

**That's:**
- 13 hours per week
- 2-3 hours per day
- Totally doable alongside college
- Zero excuses

**Start this week. Do it.**

The perfect time to start was 3 months ago.
The second best time is today.

🚀
