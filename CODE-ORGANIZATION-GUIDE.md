# BioSync: Complete Code Organization Guide
## Detailed Structure, Conventions, and Best Practices

---

## TABLE OF CONTENTS

1. [Complete Directory Structure](#complete-directory-structure)
2. [Backend Organization (Node.js/Express)](#backend-organization)
3. [Frontend Organization (React)](#frontend-organization)
4. [Database & Configuration](#database--configuration)
5. [Naming Conventions](#naming-conventions)
6. [File Purpose & Contents](#file-purpose--contents)
7. [Import/Export Patterns](#importexport-patterns)
8. [Best Practices](#best-practices)
9. [Common Mistakes to Avoid](#common-mistakes-to-avoid)
10. [Scaling Your Code](#scaling-your-code)

---

# PART 1: COMPLETE DIRECTORY STRUCTURE

## Full Project Tree (Completely Detailed)

```
biosync/                                    ← ROOT PROJECT FOLDER
│
├── .git/                                   ← Git configuration (auto-created)
├── .github/                                ← GitHub-specific files
│   └── workflows/
│       ├── deploy-frontend.yml             ← Auto-deploy frontend
│       └── deploy-backend.yml              ← Auto-deploy backend
│
├── frontend/                               ← REACT APPLICATION
│   ├── public/                             ← Static files (images, favicon)
│   │   ├── favicon.ico                     ← Browser tab icon
│   │   └── robots.txt                      ← SEO configuration
│   │
│   ├── src/                                ← SOURCE CODE (where you write)
│   │   │
│   │   ├── components/                     ← REUSABLE UI COMPONENTS
│   │   │   ├── common/                     ← Components used everywhere
│   │   │   │   ├── Button.jsx              ← Reusable button
│   │   │   │   ├── Input.jsx               ← Reusable input field
│   │   │   │   ├── Modal.jsx               ← Reusable modal dialog
│   │   │   │   ├── Spinner.jsx             ← Loading spinner
│   │   │   │   ├── Card.jsx                ← Card container
│   │   │   │   ├── Navbar.jsx              ← Navigation bar
│   │   │   │   └── Footer.jsx              ← Footer component
│   │   │   │
│   │   │   ├── auth/                       ← Authentication components
│   │   │   │   ├── LoginForm.jsx           ← Google OAuth login
│   │   │   │   ├── UserProfile.jsx         ← User profile display
│   │   │   │   └── LogoutButton.jsx        ← Logout button
│   │   │   │
│   │   │   ├── dashboard/                  ← Dashboard components
│   │   │   │   ├── Dashboard.jsx           ← Main dashboard page
│   │   │   │   ├── ToolGrid.jsx            ← Grid of 10 tools
│   │   │   │   ├── RecentJobs.jsx          ← Recent analysis list
│   │   │   │   ├── DriveStatus.jsx         ← Drive sync status
│   │   │   │   └── QuickStats.jsx          ← Usage statistics
│   │   │   │
│   │   │   ├── tools/                      ← Tool-specific components
│   │   │   │   ├── ToolBase.jsx            ← Base component for all tools
│   │   │   │   ├── blast/
│   │   │   │   │   ├── BLASTForm.jsx       ← BLAST input form
│   │   │   │   │   ├── BLASTResults.jsx    ← Display BLAST results
│   │   │   │   │   └── BLASTViewer.jsx     ← Visualize alignments
│   │   │   │   ├── fasta/
│   │   │   │   │   ├── FASTAForm.jsx
│   │   │   │   │   ├── FASTAResults.jsx
│   │   │   │   │   └── FASTAViewer.jsx
│   │   │   │   └── alignment/
│   │   │   │       ├── AlignmentForm.jsx
│   │   │   │       ├── AlignmentResults.jsx
│   │   │   │       └── AlignmentViewer.jsx
│   │   │   │
│   │   │   ├── results/                    ← Results management
│   │   │   │   ├── ResultsPage.jsx         ← Display results
│   │   │   │   ├── ResultsTable.jsx        ← Results as table
│   │   │   │   ├── ResultsVisualization.jsx← Charts & visualizations
│   │   │   │   ├── ExportButton.jsx        ← Download results
│   │   │   │   └── ShareButton.jsx         ← Share results
│   │   │   │
│   │   │   ├── jobHistory/                 ← Job history components
│   │   │   │   ├── JobHistory.jsx          ← Full history page
│   │   │   │   ├── JobTable.jsx            ← Jobs as table
│   │   │   │   ├── JobFilter.jsx           ← Filter/search jobs
│   │   │   │   └── JobDetail.jsx           ← Single job details
│   │   │   │
│   │   │   ├── collaboration/              ← Sharing & collaboration
│   │   │   │   ├── ShareModal.jsx          ← Share dialog
│   │   │   │   ├── CommentSection.jsx      ← Comments on results
│   │   │   │   └── CollaboratorList.jsx    ← List of collaborators
│   │   │   │
│   │   │   ├── education/                  ← Learning components
│   │   │   │   ├── TutorialVideo.jsx       ← Embed tutorial
│   │   │   │   ├── ConceptExplainer.jsx    ← Explain concepts
│   │   │   │   └── ProgressTracker.jsx     ← Track learning progress
│   │   │   │
│   │   │   ├── settings/                   ← User settings
│   │   │   │   ├── Settings.jsx            ← Settings page
│   │   │   │   ├── ProfileSettings.jsx     ← Edit profile
│   │   │   │   ├── PrivacySettings.jsx     ← Privacy controls
│   │   │   │   └── NotificationSettings.jsx← Notification prefs
│   │   │   │
│   │   │   └── errors/                     ← Error pages
│   │   │       ├── ErrorBoundary.jsx       ← Catch errors
│   │   │       ├── NotFound404.jsx         ← 404 page
│   │   │       └── ErrorMessage.jsx        ← Generic error display
│   │   │
│   │   ├── pages/                          ← FULL PAGES (routes)
│   │   │   ├── HomePage.jsx                ← Landing page
│   │   │   ├── DashboardPage.jsx           ← /dashboard
│   │   │   ├── ToolPage.jsx                ← /tools/:toolName
│   │   │   ├── ResultsPage.jsx             ← /results
│   │   │   ├── JobHistoryPage.jsx          ← /history
│   │   │   ├── SettingsPage.jsx            ← /settings
│   │   │   ├── ProfilePage.jsx             ← /profile
│   │   │   ├── CollaborationPage.jsx       ← /collaborate
│   │   │   ├── EducationPage.jsx           ← /learn
│   │   │   ├── NotFoundPage.jsx            ← /404
│   │   │   └── ErrorPage.jsx               ← Error boundary
│   │   │
│   │   ├── services/                       ← API CALLS & LOGIC
│   │   │   ├── api.js                      ← Base API configuration
│   │   │   ├── authService.js              ← Authentication API calls
│   │   │   ├── toolService.js              ← Tool execution API calls
│   │   │   ├── resultsService.js           ← Results API calls
│   │   │   ├── jobService.js               ← Job history API calls
│   │   │   ├── driveService.js             ← Google Drive API calls
│   │   │   ├── collaborationService.js     ← Sharing API calls
│   │   │   ├── userService.js              ← User profile API calls
│   │   │   └── analyticsService.js         ← Analytics tracking
│   │   │
│   │   ├── hooks/                          ← CUSTOM REACT HOOKS
│   │   │   ├── useAuth.js                  ← Authentication state
│   │   │   ├── useFetch.js                 ← Data fetching hook
│   │   │   ├── useLocalStorage.js          ← Browser storage hook
│   │   │   ├── usePagination.js            ← Pagination logic
│   │   │   ├── useForm.js                  ← Form state management
│   │   │   ├── useTool.js                  ← Tool execution state
│   │   │   └── useResults.js               ← Results state management
│   │   │
│   │   ├── context/                        ← GLOBAL STATE (Context API)
│   │   │   ├── AuthContext.js              ← User auth state
│   │   │   ├── ThemeContext.js             ← Dark/light mode
│   │   │   ├── ToolContext.js              ← Current tool state
│   │   │   ├── ResultsContext.js           ← Results state
│   │   │   └── NotificationContext.js      ← Toast notifications
│   │   │
│   │   ├── styles/                         ← GLOBAL STYLES
│   │   │   ├── globals.css                 ← Global styles
│   │   │   ├── colors.css                  ← Color variables
│   │   │   ├── typography.css              ← Font styles
│   │   │   ├── spacing.css                 ← Margin/padding utilities
│   │   │   └── animations.css              ← Keyframe animations
│   │   │
│   │   ├── utils/                          ← UTILITY FUNCTIONS
│   │   │   ├── formatters.js               ← Format data (dates, numbers)
│   │   │   ├── validators.js               ← Input validation
│   │   │   ├── parsers.js                  ← Parse API responses
│   │   │   ├── constants.js                ← App-wide constants
│   │   │   ├── helpers.js                  ← General helper functions
│   │   │   └── converters.js               ← Data type conversions
│   │   │
│   │   ├── assets/                         ← IMAGES & ICONS
│   │   │   ├── images/
│   │   │   │   ├── logo.png
│   │   │   │   ├── hero.jpg
│   │   │   │   └── illustrations/
│   │   │   └── icons/
│   │   │       ├── tool-icons/
│   │   │       └── ui-icons/
│   │   │
│   │   ├── tests/                          ← TEST FILES
│   │   │   ├── components/
│   │   │   │   ├── Button.test.jsx
│   │   │   │   ├── Dashboard.test.jsx
│   │   │   │   └── ToolGrid.test.jsx
│   │   │   ├── services/
│   │   │   │   ├── authService.test.js
│   │   │   │   └── toolService.test.js
│   │   │   ├── hooks/
│   │   │   │   ├── useAuth.test.js
│   │   │   │   └── useFetch.test.js
│   │   │   └── setup.js                    ← Test configuration
│   │   │
│   │   ├── App.jsx                         ← ROOT APP COMPONENT
│   │   ├── App.css                         ← App styles
│   │   ├── main.jsx                        ← ENTRY POINT (do not modify)
│   │   └── index.html                      ← HTML template
│   │
│   ├── .env.local                          ← ENVIRONMENT VARIABLES (DO NOT COMMIT)
│   ├── .gitignore                          ← Files to ignore in git
│   ├── package.json                        ← Dependencies & scripts
│   ├── package-lock.json                   ← Locked versions (auto-generated)
│   ├── vite.config.js                      ← Vite configuration
│   ├── README.md                           ← Frontend documentation
│   └── index.html                          ← HTML entry point
│
├── backend/                                ← NODE.JS/EXPRESS APPLICATION
│   ├── src/                                ← SOURCE CODE
│   │   │
│   │   ├── routes/                         ← API ENDPOINTS
│   │   │   ├── index.js                    ← Register all routes
│   │   │   ├── auth.js                     ← /api/auth routes
│   │   │   │   ├── POST /auth/google/login
│   │   │   │   ├── POST /auth/google/callback
│   │   │   │   ├── GET /auth/logout
│   │   │   │   └── GET /auth/user
│   │   │   ├── tools.js                    ← /api/tools routes
│   │   │   │   ├── POST /api/tools/blast
│   │   │   │   ├── POST /api/tools/fasta
│   │   │   │   ├── POST /api/tools/alignment
│   │   │   │   └── GET /api/tools (list)
│   │   │   ├── results.js                  ← /api/results routes
│   │   │   │   ├── GET /api/results/:id
│   │   │   │   ├── GET /api/results (list)
│   │   │   │   ├── DELETE /api/results/:id
│   │   │   │   └── POST /api/results/:id/export
│   │   │   ├── jobs.js                     ← /api/jobs routes
│   │   │   │   ├── GET /api/jobs
│   │   │   │   ├── GET /api/jobs/:id
│   │   │   │   ├── POST /api/jobs/:id/rerun
│   │   │   │   └── DELETE /api/jobs/:id
│   │   │   ├── users.js                    ← /api/users routes
│   │   │   │   ├── GET /api/users/profile
│   │   │   │   ├── PUT /api/users/profile
│   │   │   │   ├── DELETE /api/users/:id
│   │   │   │   └── POST /api/users/settings
│   │   │   ├── drive.js                    ← /api/drive routes
│   │   │   │   ├── GET /api/drive/status
│   │   │   │   ├── POST /api/drive/sync
│   │   │   │   └── GET /api/drive/files
│   │   │   ├── collaboration.js            ← /api/collaboration routes
│   │   │   │   ├── POST /api/share
│   │   │   │   ├── GET /api/share/:id
│   │   │   │   ├── PUT /api/share/:id
│   │   │   │   └── DELETE /api/share/:id
│   │   │   └── analytics.js                ← /api/analytics routes
│   │   │       ├── POST /api/analytics/event
│   │   │       └── GET /api/analytics/usage
│   │   │
│   │   ├── wrappers/                       ← TOOL WRAPPERS (Call external APIs)
│   │   │   ├── index.js                    ← Export all wrappers
│   │   │   ├── BaseWrapper.js              ← Base class for all wrappers
│   │   │   ├── BLASTWrapper.js             ← NCBI BLAST integration
│   │   │   │   ├── submitBlast()           ← Submit job
│   │   │   │   ├── pollResults()           ← Wait for completion
│   │   │   │   ├── parseResults()          ← Parse XML response
│   │   │   │   └── formatOutput()          ← Format for frontend
│   │   │   ├── FASTAWrapper.js             ← EBI FASTA integration
│   │   │   │   ├── submitFasta()
│   │   │   │   ├── getStatus()
│   │   │   │   ├── fetchResults()
│   │   │   │   └── formatOutput()
│   │   │   ├── AlignmentWrapper.js         ← MAFFT/Clustal integration
│   │   │   │   ├── submitAlignment()
│   │   │   │   ├── monitorProgress()
│   │   │   │   ├── parseAlignment()
│   │   │   │   └── formatOutput()
│   │   │   ├── PhylogenicsWrapper.js       ← RAxML integration
│   │   │   ├── GenePredictionWrapper.js    ← Augustus integration
│   │   │   ├── StructureWrapper.js         ← AlphaFold integration
│   │   │   ├── VariantWrapper.js           ← SAMtools integration
│   │   │   ├── MotifWrapper.js             ← MEME integration
│   │   │   ├── DomainWrapper.js            ← InterProScan integration
│   │   │   └── CustomWrapper.js            ← Custom analysis
│   │   │
│   │   ├── services/                       ← BUSINESS LOGIC
│   │   │   ├── index.js                    ← Export all services
│   │   │   ├── AuthService.js              ← Authentication logic
│   │   │   │   ├── validateGoogleToken()
│   │   │   │   ├── createSession()
│   │   │   │   ├── generateJWT()
│   │   │   │   └── verifyJWT()
│   │   │   ├── JobService.js               ← Job management
│   │   │   │   ├── createJob()
│   │   │   │   ├── getJob()
│   │   │   │   ├── updateJobStatus()
│   │   │   │   └── deleteJob()
│   │   │   ├── ToolService.js              ← Tool execution logic
│   │   │   │   ├── executeBlast()
│   │   │   │   ├── executeFasta()
│   │   │   │   ├── executeAlignment()
│   │   │   │   └── validateInput()
│   │   │   ├── DriveService.js             ← Google Drive integration
│   │   │   │   ├── uploadResult()
│   │   │   │   ├── createFolder()
│   │   │   │   ├── shareFile()
│   │   │   │   └── syncFiles()
│   │   │   ├── EmailService.js             ← Email notifications
│   │   │   │   ├── sendJobCompleted()
│   │   │   │   ├── sendWelcome()
│   │   │   │   └── sendNotification()
│   │   │   ├── ResultsService.js           ← Results processing
│   │   │   │   ├── parseResults()
│   │   │   │   ├── storeResults()
│   │   │   │   ├── formatForDownload()
│   │   │   │   └── generateVisualization()
│   │   │   ├── UserService.js              ← User management
│   │   │   │   ├── createUser()
│   │   │   │   ├── getUser()
│   │   │   │   ├── updateUser()
│   │   │   │   └── deleteUser()
│   │   │   ├── QueueService.js             ← Job queue management
│   │   │   │   ├── addToQueue()
│   │   │   │   ├── processQueue()
│   │   │   │   ├── retryFailed()
│   │   │   │   └── getQueueStatus()
│   │   │   ├── AnalyticsService.js         ← Usage tracking
│   │   │   │   ├── trackEvent()
│   │   │   │   ├── getUsageStats()
│   │   │   │   └── generateReport()
│   │   │   └── ValidationService.js        ← Input validation
│   │   │       ├── validateSequence()
│   │   │       ├── validateEmail()
│   │   │       └── validateParams()
│   │   │
│   │   ├── models/                         ← DATABASE MODELS
│   │   │   ├── index.js                    ← Initialize all models
│   │   │   ├── User.js                     ← User model
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── email
│   │   │   │   ├── googleId
│   │   │   │   ├── name
│   │   │   │   ├── profilePicture
│   │   │   │   ├── subscription (free/pro/institutional)
│   │   │   │   ├── driveFolder
│   │   │   │   ├── createdAt
│   │   │   │   └── updatedAt
│   │   │   ├── Job.js                      ← Job model
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── userId (FK)
│   │   │   │   ├── toolName
│   │   │   │   ├── status (pending/running/completed/failed)
│   │   │   │   ├── inputParams (JSONB)
│   │   │   │   ├── startTime
│   │   │   │   ├── endTime
│   │   │   │   ├── resultId (FK)
│   │   │   │   ├── error
│   │   │   │   ├── createdAt
│   │   │   │   └── updatedAt
│   │   │   ├── Result.js                   ← Result model
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── jobId (FK)
│   │   │   │   ├── userId (FK)
│   │   │   │   ├── toolName
│   │   │   │   ├── rawOutput (JSONB)
│   │   │   │   ├── formattedOutput (JSONB)
│   │   │   │   ├── visualizationData (JSONB)
│   │   │   │   ├── driveFileId
│   │   │   │   ├── fileSize
│   │   │   │   ├── createdAt
│   │   │   │   └── updatedAt
│   │   │   ├── Subscription.js             ← Subscription model
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── userId (FK)
│   │   │   │   ├── plan (free/pro/institutional)
│   │   │   │   ├── stripeId
│   │   │   │   ├── startDate
│   │   │   │   ├── endDate
│   │   │   │   └── active (boolean)
│   │   │   ├── Share.js                    ← Share/Collaboration model
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── resultId (FK)
│   │   │   │   ├── ownerId (FK)
│   │   │   │   ├── sharedWith (array of emails)
│   │   │   │   ├── permissions (view/edit/comment)
│   │   │   │   ├── expiresAt
│   │   │   │   └── createdAt
│   │   │   ├── ApiKey.js                   ← Developer API keys
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── userId (FK)
│   │   │   │   ├── key (hashed)
│   │   │   │   ├── name
│   │   │   │   ├── createdAt
│   │   │   │   └── expiresAt
│   │   │   ├── AuditLog.js                 ← Compliance/security
│   │   │   │   ├── id (UUID)
│   │   │   │   ├── userId (FK)
│   │   │   │   ├── action
│   │   │   │   ├── resource
│   │   │   │   ├── timestamp
│   │   │   │   └── details (JSONB)
│   │   │   └── ToolConfig.js               ← Tool configuration
│   │   │       ├── id (UUID)
│   │   │       ├── toolName
│   │   │       ├── apiEndpoint
│   │   │       ├── timeout
│   │   │       ├── maxRetries
│   │   │       └── active (boolean)
│   │   │
│   │   ├── middleware/                     ← REQUEST HANDLERS
│   │   │   ├── index.js                    ← Initialize middleware
│   │   │   ├── auth.js                     ← JWT verification
│   │   │   │   ├── verifyToken()
│   │   │   │   ├── requireAuth()
│   │   │   │   └── requireAdmin()
│   │   │   ├── errorHandler.js             ← Global error handling
│   │   │   │   ├── handleErrors()
│   │   │   │   ├── logError()
│   │   │   │   └── sendErrorResponse()
│   │   │   ├── logger.js                   ← Request logging
│   │   │   │   ├── logRequest()
│   │   │   │   ├── logError()
│   │   │   │   └── logPerformance()
│   │   │   ├── rateLimit.js                ← Rate limiting
│   │   │   │   ├── limitByUser()
│   │   │   │   ├── limitByIP()
│   │   │   │   └── handleRateLimit()
│   │   │   ├── validation.js               ← Input validation
│   │   │   │   ├── validateRequest()
│   │   │   │   ├── sanitizeInput()
│   │   │   │   └── checkContentType()
│   │   │   ├── cors.js                     ← CORS configuration
│   │   │   ├── security.js                 ← Security headers
│   │   │   └── compression.js              ← Response compression
│   │   │
│   │   ├── config/                         ← CONFIGURATION
│   │   │   ├── index.js                    ← Load all config
│   │   │   ├── database.js                 ← PostgreSQL connection
│   │   │   │   ├── connectionString
│   │   │   │   ├── poolSize
│   │   │   │   ├── timeout
│   │   │   │   └── retryPolicy
│   │   │   ├── redis.js                    ← Redis connection
│   │   │   │   ├── connectionString
│   │   │   │   └── options
│   │   │   ├── env.js                      ← Environment variables
│   │   │   │   ├── DATABASE_URL
│   │   │   │   ├── REDIS_URL
│   │   │   │   ├── GOOGLE_CLIENT_ID
│   │   │   │   ├── JWT_SECRET
│   │   │   │   ├── API_PORT
│   │   │   │   └── NODE_ENV
│   │   │   ├── google.js                   ← Google OAuth config
│   │   │   ├── stripe.js                   ← Stripe payments config
│   │   │   ├── email.js                    ← Email (SendGrid) config
│   │   │   ├── aws.js                      ← AWS S3 config
│   │   │   ├── logging.js                  ← Sentry/logging config
│   │   │   └── constants.js                ← App constants
│   │   │
│   │   ├── utils/                          ← UTILITY FUNCTIONS
│   │   │   ├── index.js                    ← Export all utils
│   │   │   ├── logger.js                   ← Logging utility
│   │   │   ├── errorHandler.js             ← Error classes & handling
│   │   │   ├── validators.js               ← Input validators
│   │   │   ├── formatters.js               ← Format data
│   │   │   ├── parsers.js                  ← Parse responses
│   │   │   ├── converters.js               ← Type conversions
│   │   │   ├── helpers.js                  ← General helpers
│   │   │   ├── crypto.js                   ← Encryption utilities
│   │   │   └── fileHandlers.js             ← File operations
│   │   │
│   │   ├── jobs/                           ← JOB QUEUE PROCESSORS
│   │   │   ├── index.js                    ← Initialize queue
│   │   │   ├── toolExecutor.js             ← Process tool jobs
│   │   │   │   ├── processBlastJob()
│   │   │   │   ├── processFastaJob()
│   │   │   │   └── handleFailure()
│   │   │   ├── resultProcessor.js          ← Process results
│   │   │   │   ├── parseResults()
│   │   │   │   ├── saveResults()
│   │   │   │   └── uploadToDrive()
│   │   │   ├── emailProcessor.js           ← Send emails
│   │   │   │   ├── sendCompletion()
│   │   │   │   ├── sendError()
│   │   │   │   └── sendNotification()
│   │   │   └── retryLogic.js               ← Handle retries
│   │   │       ├── retryFailed()
│   │   │       ├── exponentialBackoff()
│   │   │       └── logRetry()
│   │   │
│   │   ├── tests/                          ← TEST FILES
│   │   │   ├── setup.js                    ← Test configuration
│   │   │   ├── routes/
│   │   │   │   ├── auth.test.js
│   │   │   │   ├── tools.test.js
│   │   │   │   └── results.test.js
│   │   │   ├── services/
│   │   │   │   ├── AuthService.test.js
│   │   │   │   ├── JobService.test.js
│   │   │   │   └── ToolService.test.js
│   │   │   ├── wrappers/
│   │   │   │   ├── BLASTWrapper.test.js
│   │   │   │   └── FASTAWrapper.test.js
│   │   │   └── middleware/
│   │   │       ├── auth.test.js
│   │   │       └── validation.test.js
│   │   │
│   │   ├── migrations/                     ← DATABASE MIGRATIONS
│   │   │   ├── 001_create_users_table.sql
│   │   │   ├── 002_create_jobs_table.sql
│   │   │   ├── 003_create_results_table.sql
│   │   │   └── 004_create_indexes.sql
│   │   │
│   │   ├── seeds/                          ← SEED DATA (for testing)
│   │   │   ├── users.json
│   │   │   ├── toolConfigs.json
│   │   │   └── sampleResults.json
│   │   │
│   │   └── app.js                          ← EXPRESS APP SETUP
│   │       ├── Initialize Express
│   │       ├── Setup middleware
│   │       ├── Register routes
│   │       ├── Setup WebSocket
│   │       └── Error handling
│   │
│   ├── .env                                ← ENVIRONMENT VARIABLES (DO NOT COMMIT)
│   ├── .env.example                        ← Example .env template
│   ├── .gitignore                          ← Files to ignore
│   ├── package.json                        ← Dependencies & scripts
│   ├── package-lock.json                   ← Locked versions
│   ├── Dockerfile                          ← Container config
│   ├── docker-compose.yml                  ← Local development
│   ├── nodemon.json                        ← Dev server config
│   ├── jest.config.js                      ← Testing config
│   ├── server.js                           ← ENTRY POINT
│   ├── README.md                           ← Backend docs
│   └── index.js                            ← Alternative entry point
│
├── docs/                                   ← DOCUMENTATION
│   ├── README.md                           ← Project overview
│   ├── SETUP.md                            ← Local setup guide
│   ├── ARCHITECTURE.md                     ← System architecture
│   ├── API.md                              ← API documentation
│   ├── DATABASE.md                         ← Database schema
│   ├── DEPLOYMENT.md                       ← Deployment guide
│   ├── CONTRIBUTING.md                     ← How to contribute
│   ├── TOOLS.md                            ← Tool integrations
│   ├── TROUBLESHOOTING.md                  ← Common issues
│   └── images/                             ← Documentation images
│       ├── architecture-diagram.png
│       └── deployment-flow.png
│
├── .github/                                ← GITHUB SPECIFIC
│   ├── workflows/
│   │   ├── ci.yml                          ← Run tests on push
│   │   ├── deploy-frontend.yml             ← Auto-deploy Vercel
│   │   └── deploy-backend.yml              ← Auto-deploy Railway
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md
│       └── feature_request.md
│
├── .gitignore                              ← GLOBAL GIT IGNORE
├── .env.example                            ← Example config
├── docker-compose.yml                      ← Full stack local dev
├── package.json                            ← Root dependencies (optional)
├── README.md                               ← Project readme
├── LICENSE                                 ← License file
└── CONTRIBUTING.md                         ← Contribution guidelines
```

---

# PART 2: BACKEND ORGANIZATION (Detailed)

## Backend Folder Structure Explained

### routes/ (API Endpoints)

**Purpose**: Define all API endpoints

**File: backend/src/routes/auth.js**
```javascript
const express = require('express');
const router = express.Router();
const { AuthService } = require('../services');
const { verifyToken } = require('../middleware/auth');

// Public routes (no auth required)
router.post('/google/login', async (req, res) => {
  // Handle Google OAuth login
});

router.post('/google/callback', async (req, res) => {
  // Handle callback from Google
});

// Protected routes (auth required)
router.get('/user', verifyToken, async (req, res) => {
  // Get current user profile
});

router.post('/logout', verifyToken, async (req, res) => {
  // Logout user
});

module.exports = router;
```

**File: backend/src/routes/index.js**
```javascript
// Register all routes
const authRoutes = require('./auth');
const toolRoutes = require('./tools');
const resultsRoutes = require('./results');
const jobRoutes = require('./jobs');
const userRoutes = require('./users');
const driveRoutes = require('./drive');

function registerRoutes(app) {
  app.use('/api/auth', authRoutes);
  app.use('/api/tools', toolRoutes);
  app.use('/api/results', resultsRoutes);
  app.use('/api/jobs', jobRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/drive', driveRoutes);
}

module.exports = { registerRoutes };
```

---

### wrappers/ (Tool Integrations)

**Purpose**: Wrap external bioinformatics APIs

**File: backend/src/wrappers/BLASTWrapper.js**
```javascript
const axios = require('axios');
const { logger } = require('../utils');

class BLASTWrapper {
  constructor(config) {
    this.baseUrl = 'https://blast.ncbi.nlm.nih.gov/Blast.cgi';
    this.timeout = config.timeout || 600000; // 10 minutes
    this.maxRetries = config.maxRetries || 3;
  }

  // Submit BLAST job
  async submitBlast(sequence, program = 'blastn', database = 'nr') {
    try {
      const response = await axios.post(this.baseUrl, {
        QUERY: sequence,
        PROGRAM: program,
        DATABASE: database,
        FORMAT_TYPE: 'XML'
      });
      
      const rid = this.extractRid(response.data);
      return { rid, program, database };
    } catch (error) {
      logger.error('BLAST submission failed', error);
      throw new Error('Failed to submit BLAST job');
    }
  }

  // Poll for results
  async pollResults(rid, maxWait = 600000) {
    const startTime = Date.now();
    const pollInterval = 5000; // Poll every 5 seconds

    while (Date.now() - startTime < maxWait) {
      const status = await this.checkStatus(rid);
      
      if (status.ready) {
        return await this.fetchResults(rid);
      }
      
      // Wait before polling again
      await new Promise(resolve => setTimeout(resolve, pollInterval));
    }

    throw new Error('BLAST job timed out');
  }

  // Helper methods
  async checkStatus(rid) { }
  async fetchResults(rid) { }
  extractRid(xmlData) { }
}

module.exports = BLASTWrapper;
```

---

### services/ (Business Logic)

**Purpose**: Implement business logic (separate from routes)

**File: backend/src/services/JobService.js**
```javascript
const { Job } = require('../models');
const { logger } = require('../utils');

class JobService {
  // Create new job
  async createJob(userId, toolName, params) {
    const job = await Job.create({
      userId,
      toolName,
      inputParams: params,
      status: 'pending'
    });
    return job;
  }

  // Get job by ID
  async getJob(jobId, userId) {
    const job = await Job.findOne({
      where: { id: jobId, userId }
    });
    if (!job) throw new Error('Job not found');
    return job;
  }

  // Update job status
  async updateJobStatus(jobId, status, resultId = null, error = null) {
    const job = await Job.update(
      { status, resultId, error },
      { where: { id: jobId } }
    );
    return job;
  }

  // Get all jobs for user
  async getUserJobs(userId, limit = 50, offset = 0) {
    const jobs = await Job.findAndCountAll({
      where: { userId },
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });
    return jobs;
  }
}

module.exports = new JobService();
```

---

### models/ (Database Models)

**Purpose**: Define database tables

**File: backend/src/models/User.js**
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('User', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    googleId: {
      type: DataTypes.STRING,
      unique: true
    },
    name: {
      type: DataTypes.STRING
    },
    subscription: {
      type: DataTypes.ENUM('free', 'pro', 'institutional'),
      defaultValue: 'free'
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  });
};
```

---

### middleware/ (Request Handlers)

**Purpose**: Process requests before routes

**File: backend/src/middleware/auth.js**
```javascript
const jwt = require('jsonwebtoken');
const { logger } = require('../utils');

function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    logger.error('Token verification failed', error);
    res.status(403).json({ error: 'Invalid token' });
  }
}

module.exports = { verifyToken };
```

---

## Backend File Naming Conventions

| Type | Naming | Example |
|------|--------|---------|
| Route files | `toolName.js` | `blast.js`, `fasta.js` |
| Service files | `ToolNameService.js` | `BLASTService.js`, `JobService.js` |
| Wrapper files | `ToolNameWrapper.js` | `BLASTWrapper.js`, `FASTAWrapper.js` |
| Model files | `EntityName.js` | `User.js`, `Job.js` |
| Middleware files | `purposeName.js` | `auth.js`, `errorHandler.js` |
| Utility files | `purposeName.js` | `logger.js`, `validators.js` |

---

# PART 3: FRONTEND ORGANIZATION (Detailed)

## Frontend Component Structure

### Component Naming Convention

**File naming**: `ComponentName.jsx` (PascalCase)

**Folder structure**: One folder per feature
```
src/components/
├── common/              ← Reusable components
│   ├── Button.jsx
│   ├── Button.module.css
│   └── Button.test.jsx
├── tools/               ← Tool-specific components
│   ├── blast/
│   │   ├── BLASTForm.jsx
│   │   ├── BLASTForm.module.css
│   │   └── BLASTForm.test.jsx
│   └── ...
└── dashboard/           ← Feature-specific components
    ├── ToolGrid.jsx
    └── ToolGrid.module.css
```

### Example Component Structure

**File: src/components/common/Button.jsx**
```jsx
import styles from './Button.module.css';
import PropTypes from 'prop-types';

function Button({ 
  label, 
  onClick, 
  variant = 'primary',
  disabled = false,
  loading = false 
}) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? 'Loading...' : label}
    </button>
  );
}

Button.propTypes = {
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  disabled: PropTypes.bool,
  loading: PropTypes.bool
};

export default Button;
```

**File: src/components/common/Button.module.css**
```css
.button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.primary {
  background-color: #007bff;
  color: white;
}

.primary:hover {
  background-color: #0056b3;
}

.secondary {
  background-color: #6c757d;
  color: white;
}

.danger {
  background-color: #dc3545;
  color: white;
}
```

---

### Custom Hooks Structure

**File: src/hooks/useAuth.js**
```javascript
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}

export default useAuth;
```

---

### Context API Structure

**File: src/context/AuthContext.js**
```jsx
import React, { createContext, useState, useCallback } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);

  const login = useCallback(async (googleToken) => {
    setLoading(true);
    try {
      const response = await fetch('/api/auth/google/login', {
        method: 'POST',
        body: JSON.stringify({ token: googleToken })
      });
      const data = await response.json();
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('token', data.token);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
```

---

## Frontend File Organization

### Services (API Calls)

**File: src/services/api.js**
```javascript
// Base API configuration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function apiCall(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}
```

**File: src/services/toolService.js**
```javascript
import { apiCall } from './api';

export async function submitBlast(sequence, database = 'nr') {
  return apiCall('/api/tools/blast', {
    method: 'POST',
    body: JSON.stringify({
      sequence,
      database
    })
  });
}

export async function getFastaResults(jobId) {
  return apiCall(`/api/results/${jobId}`);
}

export async function getJobHistory(limit = 50) {
  return apiCall(`/api/jobs?limit=${limit}`);
}
```

---

### Utils (Helper Functions)

**File: src/utils/formatters.js**
```javascript
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(date));
}

export function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

export function formatSequence(sequence) {
  return sequence.toUpperCase().replace(/\s/g, '');
}
```

---

# PART 4: DATABASE & CONFIGURATION

## Database Schema Organization

**File: backend/src/config/database.js**
```javascript
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'biosync',
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  logging: process.env.NODE_ENV === 'development' ? console.log : false
});

module.exports = sequelize;
```

---

## Environment Variables

**File: backend/.env.example**
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/biosync
DB_HOST=localhost
DB_PORT=5432
DB_NAME=biosync
DB_USER=postgres
DB_PASSWORD=yourpassword

# Redis
REDIS_URL=redis://localhost:6379

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# JWT
JWT_SECRET=your_secret_key_change_in_production

# Server
API_PORT=5000
NODE_ENV=development
API_URL=http://localhost:5000

# Email
SENDGRID_API_KEY=your_sendgrid_key
FROM_EMAIL=noreply@biosync.app

# AWS
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=biosync-bucket

# Stripe
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLISHABLE_KEY=your_publishable_key

# Sentry (Error tracking)
SENTRY_DSN=your_sentry_dsn

# Logging
LOG_LEVEL=info
```

---

# PART 5: NAMING CONVENTIONS

## File Naming

| Purpose | Case | Example |
|---------|------|---------|
| React Components | PascalCase | `Button.jsx`, `Dashboard.jsx` |
| React Files (utils, services) | camelCase | `api.js`, `formatter.js` |
| CSS Modules | camelCase | `button.module.css` |
| Folders | kebab-case | `auth-form`, `job-history` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES`, `API_TIMEOUT` |
| Node.js (Backend) Classes | PascalCase | `BLASTWrapper.js`, `UserService.js` |
| Node.js Functions | camelCase | `submitBlast()`, `validateInput()` |

---

## Variable Naming

| Type | Convention | Example |
|------|-----------|---------|
| Constants | UPPER_SNAKE_CASE | `const MAX_ATTEMPTS = 10` |
| Functions | camelCase | `function getUserById()` |
| Classes | PascalCase | `class BLASTWrapper` |
| Booleans | is/has prefix | `isLoading`, `hasError` |
| Event handlers | on + Action | `onClick`, `onSubmit`, `onChange` |
| Callbacks | handle + Action | `handleClick`, `handleSubmit` |

---

## Database Naming

| Entity | Convention | Example |
|--------|-----------|---------|
| Table names | singular, lowercase | `user`, `job`, `result` |
| Column names | snake_case | `created_at`, `user_id` |
| Foreign keys | tableName_id | `user_id`, `job_id` |
| Indexes | idx_tableName_column | `idx_user_email` |

---

# PART 6: FILE PURPOSE & CONTENTS

## Backend File Purposes

### routes/index.js
**Purpose**: Register all routes
**Contains**: route.use() for each feature

### services/index.js
**Purpose**: Export all services
**Contains**: export { ServiceName } from './ServiceName'

### models/index.js
**Purpose**: Initialize and export all models
**Contains**: All model definitions

### middleware/index.js
**Purpose**: Export all middleware
**Contains**: export { middlewareName } from './middleware'

### config/index.js
**Purpose**: Load configuration
**Contains**: Load all config files, return single config object

### utils/errorHandler.js
**Purpose**: Custom error classes
**Contains**: ValidationError, AuthError, NotFoundError

### utils/logger.js
**Purpose**: Logging utility
**Contains**: logger.info(), logger.error(), logger.warn()

### app.js
**Purpose**: Express app setup
**Contains**: Initialize express, setup middleware, register routes

### server.js
**Purpose**: Start server
**Contains**: Listen on port, error handling

---

## Frontend File Purposes

### App.jsx
**Purpose**: Root component
**Contains**: Routes, providers, layout

### pages/*.jsx
**Purpose**: Full page components (routes)
**Contains**: Page layout, page-specific logic

### components/common/*.jsx
**Purpose**: Reusable components
**Contains**: Generic, tool-agnostic components

### components/tools/*.jsx
**Purpose**: Tool-specific components
**Contains**: BLAST-specific, FASTA-specific components

### context/*.js
**Purpose**: Global state
**Contains**: Context creation, provider

### hooks/*.js
**Purpose**: Reusable logic
**Contains**: useState, useEffect, custom logic

### services/*.js
**Purpose**: API calls
**Contains**: fetch(), axios calls

### utils/*.js
**Purpose**: Helper functions
**Contains**: formatters, validators, parsers

### styles/*.css
**Purpose**: Global styles
**Contains**: CSS variables, utility classes

---

# PART 7: IMPORT/EXPORT PATTERNS

## Backend Export Pattern

**File: backend/src/services/index.js**
```javascript
// Export all services
const AuthService = require('./AuthService');
const JobService = require('./JobService');
const ToolService = require('./ToolService');
const UserService = require('./UserService');

module.exports = {
  AuthService,
  JobService,
  ToolService,
  UserService
};
```

**Usage in routes:**
```javascript
const { JobService, ToolService } = require('../services');

router.post('/jobs', async (req, res) => {
  const job = await JobService.createJob(...);
});
```

---

## Frontend Export Pattern

**File: src/hooks/index.js**
```javascript
export { default as useAuth } from './useAuth';
export { default as useFetch } from './useFetch';
export { default as useForm } from './useForm';
```

**Usage in components:**
```javascript
import { useAuth, useFetch } from '../hooks';

function MyComponent() {
  const { user } = useAuth();
  const { data } = useFetch('/api/data');
}
```

---

# PART 8: BEST PRACTICES

## ✅ DO's

### 1. Group Related Files
```
✅ GOOD
src/components/tools/blast/
├── BLASTForm.jsx
├── BLASTResults.jsx
└── BLASTViewer.jsx

❌ BAD
src/components/
├── BLASTForm.jsx
├── FASTAForm.jsx
├── BLASTResults.jsx
├── FASTAResults.jsx
```

### 2. Separate Concerns
```javascript
✅ GOOD
// routes/tools.js - only routing
router.post('/blast', ToolService.executeBlast);

// services/ToolService.js - business logic
executeBlast(sequence) { ... }

// wrappers/BLASTWrapper.js - external API calls
submitBlast(sequence) { ... }

❌ BAD
// routes/tools.js - does everything
router.post('/blast', async (req, res) => {
  // Validation
  // API call
  // Result processing
  // Response formatting
});
```

### 3. Use Index Files for Exports
```javascript
✅ GOOD
// utils/index.js
export { logger } from './logger';
export { formatDate } from './formatters';
export { validateEmail } from './validators';

// Component usage
import { logger, formatDate, validateEmail } from '../utils';

❌ BAD
import logger from '../utils/logger';
import formatDate from '../utils/formatters';
import validateEmail from '../utils/validators';
```

### 4. Keep Components Small
```javascript
✅ GOOD - Small, focused components
// ToolGrid.jsx
export function ToolGrid({ tools, onSelectTool }) {
  return (
    <div className="grid">
      {tools.map(tool => (
        <ToolCard key={tool.id} tool={tool} onSelect={onSelectTool} />
      ))}
    </div>
  );
}

❌ BAD - Monolithic component
// Dashboard.jsx (500 lines)
// Contains: navigation, grid, filters, search, results, etc.
```

### 5. Use Consistent Error Handling
```javascript
✅ GOOD
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.status = 400;
  }
}

try {
  await validateInput(data);
} catch (error) {
  if (error instanceof ValidationError) {
    res.status(error.status).json({ error: error.message });
  } else {
    res.status(500).json({ error: 'Internal error' });
  }
}
```

---

## ❌ DON'Ts

### 1. Don't Mix Concerns
```javascript
❌ BAD
// Hard to test, hard to reuse
async function processToolRequest(req, res) {
  const { sequence } = req.body;
  
  // Validation
  if (!sequence) return res.status(400).json({ error: '...' });
  
  // API call
  const result = await axios.post('https://ncbi.nlm.nih.gov/...', ...);
  
  // Processing
  const parsed = parseXML(result);
  
  // Saving
  await db.query('INSERT INTO results...');
  
  // Formatting
  const formatted = { ... };
  
  // Response
  res.json(formatted);
}

✅ GOOD
// Each function has one job
async function processToolRequest(req, res) {
  try {
    const sequence = req.body.sequence;
    validateSequence(sequence);
    
    const result = await ToolService.executeTool(sequence);
    res.json(result);
  } catch (error) {
    handleError(error, res);
  }
}
```

### 2. Don't Create Deep Nesting
```javascript
❌ BAD
src/components/dashboard/
├── sections/
│   ├── tools/
│   │   ├── categories/
│   │   │   ├── dna/
│   │   │   │   └── BLASTTool.jsx

✅ GOOD
src/components/tools/blast/
├── BLASTForm.jsx
└── BLASTResults.jsx
```

### 3. Don't Repeat Code
```javascript
❌ BAD
// Same validation in 3 places
router.post('/blast', (req, res) => {
  if (!req.body.sequence) res.status(400).json({ error: '...' });
  if (req.body.sequence.length < 10) res.status(400).json({ error: '...' });
});

router.post('/fasta', (req, res) => {
  if (!req.body.sequence) res.status(400).json({ error: '...' });
  if (req.body.sequence.length < 10) res.status(400).json({ error: '...' });
});

✅ GOOD
// Create reusable middleware
function validateSequence(req, res, next) {
  if (!req.body.sequence) return res.status(400).json({ error: '...' });
  if (req.body.sequence.length < 10) return res.status(400).json({ error: '...' });
  next();
}

router.post('/blast', validateSequence, handleBlast);
router.post('/fasta', validateSequence, handleFasta);
```

---

# PART 9: COMMON MISTAKES TO AVOID

## ❌ Mistake 1: Naming Components Same as HTML Elements
```javascript
❌ BAD
function Button() { } // Confusing - is this HTML <button> or component?
function Input() { }
function Form() { }

✅ GOOD
function CustomButton() { }
function SequenceInput() { }
function ToolForm() { }
```

## ❌ Mistake 2: Importing Everything
```javascript
❌ BAD
import * as utils from '../utils'; // What's in here?
utils.formatDate();
utils.validateEmail();
utils.parseJSON();

✅ GOOD
import { formatDate, validateEmail, parseJSON } from '../utils';
```

## ❌ Mistake 3: Not Using Middleware
```javascript
❌ BAD
// Validating in every route
router.post('/jobs', (req, res) => {
  if (!req.headers.authorization) return res.status(401).json(...);
  const token = req.headers.authorization.split(' ')[1];
  // ... validate token
});

router.post('/results', (req, res) => {
  if (!req.headers.authorization) return res.status(401).json(...);
  const token = req.headers.authorization.split(' ')[1];
  // ... validate token
});

✅ GOOD
// Use middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json(...);
  req.user = verifyToken(token);
  next();
}

router.post('/jobs', authMiddleware, handleJobs);
router.post('/results', authMiddleware, handleResults);
```

## ❌ Mistake 4: Committing .env Files
```
❌ BAD
.gitignore:
(empty)

✓ Commits:
+ .env (contains API keys!!) 😱

✅ GOOD
.gitignore:
.env
.env.local
node_modules/

.env.example:
DATABASE_URL=your_database_url
API_KEY=your_api_key
```

## ❌ Mistake 5: No Error Boundaries
```javascript
❌ BAD
// Component crashes entire app
function Dashboard() {
  const [data] = useState(null);
  return data.results.map(...); // CRASH if data is null
}

✅ GOOD
// Use error boundaries
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    logger.error(error);
  }
  render() {
    return this.state.hasError ? <ErrorUI /> : this.props.children;
  }
}
```

---

# PART 10: SCALING YOUR CODE

## Phase 1: MVP (100s of users)

**Structure**:
```
backend/src/
├── routes/
├── services/
├── models/
├── middleware/
├── config/
└── utils/

frontend/src/
├── components/
├── pages/
├── services/
├── hooks/
├── context/
└── utils/
```

**No need for**: Complex state management (Redux), microservices, caching layer

---

## Phase 2: Growth (1,000s of users)

**Add**:
```
backend/src/
├── jobs/                     ← Job queue processors
├── wrappers/ (expanded)      ← More tool integrations
├── tests/                    ← Comprehensive testing
├── migrations/               ← Database versioning
└── seeds/                    ← Test data

frontend/src/
├── hooks/ (expanded)
└── tests/                    ← Component tests
```

**Consider**: Redux or Zustand for complex state, Apollo Client for GraphQL

---

## Phase 3: Scale (10,000+ users)

**Reorganize**:
```
backend/
├── services/
│   ├── auth/
│   │   ├── GoogleAuthService.js
│   │   ├── JWTService.js
│   │   └── index.js
│   ├── tools/
│   │   ├── BLASTService.js
│   │   ├── FASTAService.js
│   │   └── index.js
│   └── ...
├── repositories/             ← Database access layer
├── events/                   ← Event-driven architecture
└── websockets/               ← Real-time updates

frontend/src/
├── store/ (Redux or Zustand)
├── api-client/
└── testing/
```

**Consider**: Microservices, Kubernetes, message queues, separate database per feature

---

---

## SUMMARY: Organization Checklist

- [ ] Backend routes in `src/routes/`
- [ ] Services in `src/services/`
- [ ] Models in `src/models/`
- [ ] Middleware in `src/middleware/`
- [ ] Configuration in `src/config/`
- [ ] Utilities in `src/utils/`
- [ ] Tool wrappers in `src/wrappers/`
- [ ] Tests in `src/tests/`
- [ ] Frontend components in `src/components/`
- [ ] Pages in `src/pages/`
- [ ] Custom hooks in `src/hooks/`
- [ ] Context in `src/context/`
- [ ] Services in `src/services/`
- [ ] Utilities in `src/utils/`
- [ ] Global styles in `src/styles/`
- [ ] Environment variables in `.env.example`
- [ ] GitHub workflows in `.github/workflows/`
- [ ] Documentation in `docs/`

---

**Your codebase is now professionally organized and ready to scale!** 🚀
