# BioSync Platform - Backend MVP Setup Guide

## Project Structure
```
biosync-backend/
├── src/
│   ├── api/
│   │   ├── routes/
│   │   │   ├── auth.js          # Google OAuth
│   │   │   ├── jobs.js          # Job CRUD
│   │   │   └── tools.js         # Tool execution
│   │   └── middleware/
│   │       └── auth.js          # JWT validation
│   ├── services/
│   │   ├── toolWrappers/
│   │   │   ├── blast.js         # BLAST wrapper
│   │   │   ├── fasta.js         # FASTA wrapper
│   │   │   └── alignment.js     # Alignment wrapper
│   │   ├── googleDrive.js       # Drive integration
│   │   ├── jobQueue.js          # Job management
│   │   └── logger.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── ToolConfig.js
│   ├── utils/
│   │   ├── validators.js
│   │   └── helpers.js
│   └── index.js                 # Main server
├── .env.example
├── package.json
└── README.md
```

## Setup Steps

### 1. Initialize Node.js Project
```bash
mkdir biosync-backend && cd biosync-backend
npm init -y
npm install express dotenv cors multer axios google-auth-library bull redis pg joi uuid
npm install --save-dev nodemon
```

### 2. Environment Variables (.env)
```
# Server
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/biosync

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_secret
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRY=7d

# Redis (for job queue)
REDIS_URL=redis://localhost:6379

# Tool APIs
NCBI_API_KEY=your_ncbi_key
BLAST_API_ENDPOINT=https://blast.ncbi.nlm.nih.gov/
```

### 3. Database Schema (PostgreSQL)

```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  google_id VARCHAR(255) UNIQUE,
  access_token TEXT,
  refresh_token TEXT,
  drive_folder_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Jobs table
CREATE TABLE jobs (
  id UUID PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  tool_name VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'queued', -- queued, running, completed, failed
  input_params JSONB,
  output_file_path TEXT,
  error_message TEXT,
  drive_file_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  completed_at TIMESTAMP
);

-- Tool configurations table
CREATE TABLE tool_configs (
  id SERIAL PRIMARY KEY,
  tool_name VARCHAR(100) UNIQUE NOT NULL,
  api_endpoint TEXT,
  params_schema JSONB,
  timeout_seconds INTEGER DEFAULT 300,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Core Services Overview

### A. Google Drive Integration (services/googleDrive.js)
**Responsibilities:**
- Authenticate user via Google OAuth
- Create/manage BioSync folder in user's Drive
- Upload job results automatically
- Organize by date/tool type

**Key Methods:**
```javascript
- authenticateUser(code) → access_token, refresh_token
- createBioSyncFolder() → folder_id
- uploadJobResult(jobId, filePath) → drive_file_id
- listJobsOnDrive() → array of files
- shareResults(userId, fileId, emails) → shared link
```

### B. Tool Wrappers (services/toolWrappers/)
**Pattern for each tool wrapper:**
```javascript
class BLASTWrapper {
  async execute(params) {
    // 1. Validate input
    // 2. Format request for NCBI BLAST API
    // 3. Submit job & poll for status
    // 4. Parse results
    // 5. Return standardized output
  }
  
  validateParams(params) { }
  formatRequest(params) { }
  pollJobStatus(jobId) { }
  parseResults(rawResults) { }
}
```

**Tool 1: BLAST**
- Input: FASTA sequence, database, e-value threshold
- Output: XML/JSON hits with alignments
- API: NCBI BLAST+ RID polling

**Tool 2: FASTA (FastA/s)**
- Input: Query sequence, target database
- Output: Alignment scores, E-values
- API: EBI FASTA submission

**Tool 3: Sequence Alignment (MAFFT/Clustal)**
- Input: Multiple FASTA sequences
- Output: Aligned FASTA, guide tree
- API: EMBL-EBI Alignment API

### C. Job Queue (services/jobQueue.js)
**Uses Bull queue with Redis backend:**
```javascript
- Create job → Add to queue
- Worker processes → Executes tool wrapper
- Update status in DB
- Auto-upload to Google Drive
- Handle retries & errors
```

### D. API Routes

**Authentication:**
```
POST /auth/google/login
  → Returns: access_token, user_data

GET /auth/google/callback
  → OAuth redirect from Google

POST /auth/logout
  → Invalidates session
```

**Jobs:**
```
POST /api/jobs
  Body: { tool_name, input_params }
  → Returns: { jobId, status, estimatedTime }

GET /api/jobs/:jobId
  → Returns: { status, progress, results }

GET /api/jobs
  → Returns: User's job history (paginated)

DELETE /api/jobs/:jobId
  → Cancels queued/running job
```

**Tools:**
```
GET /api/tools
  → Returns: Available tools, parameters, examples

GET /api/tools/:name/schema
  → Returns: JSON schema for parameters
```

## Next Steps
1. Set up PostgreSQL locally
2. Create Google OAuth credentials (Google Cloud Console)
3. Create Redis instance (local or Docker)
4. Implement core services one at a time
5. Build job queue worker process
6. Test with frontend

## Deployment Readiness
- Container: Docker (include PostgreSQL, Redis)
- Hosting: AWS (EC2), Railway, or Render
- CI/CD: GitHub Actions
- Monitoring: Sentry, DataDog
