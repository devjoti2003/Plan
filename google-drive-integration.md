# Google Drive Integration Guide for BioSync

## Overview
Users authenticate with Google OAuth, and BioSync automatically creates a folder structure in their Drive and saves all results there with proper metadata.

---

## Part 1: Google OAuth Setup

### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project: "BioSync"
3. Enable these APIs:
   - Google Drive API
   - Google OAuth 2.0

### Step 2: Create OAuth Credentials

1. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
2. Select **Web application**
3. Add authorized URIs:
   ```
   Authorized JavaScript origins:
   - http://localhost:3000
   - http://localhost:5000
   - https://yourdomain.com

   Authorized redirect URIs:
   - http://localhost:5000/auth/google/callback
   - https://yourdomain.com/auth/google/callback
   ```
4. Download JSON and save as `.env` variables:
   ```
   GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=xxx
   GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback
   ```

---

## Part 2: Backend Implementation

### Installation

```bash
npm install google-auth-library google-drive googleapis
```

### Google Drive Service

```javascript
// services/googleDrive.js

const { google } = require('googleapis');
const { OAuth2 } = google.auth;
const fs = require('fs').promises;
const path = require('path');

class GoogleDriveService {
  constructor() {
    this.oauth2Client = new OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );
    this.drive = google.drive({ version: 'v3' });
    this.BIOSYNC_FOLDER_NAME = 'BioSync Results';
  }

  // Generate OAuth consent URL for frontend redirect
  getAuthUrl() {
    return this.oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: [
        'https://www.googleapis.com/auth/drive',
        'https://www.googleapis.com/auth/drive.file'
      ]
    });
  }

  // Exchange authorization code for tokens
  async getTokens(code) {
    try {
      const { tokens } = await this.oauth2Client.getToken(code);
      console.log('[Google] Tokens obtained:', tokens);

      return {
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token,
        expires_in: tokens.expiry_date
      };
    } catch (error) {
      console.error('[Google] Token exchange error:', error);
      throw new Error('Failed to obtain Google tokens');
    }
  }

  // Set credentials for API calls
  setCredentials(accessToken, refreshToken = null) {
    this.oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken
    });
  }

  // Get or create BioSync folder in user's Drive
  async getOrCreateBioSyncFolder(accessToken, refreshToken = null) {
    try {
      this.setCredentials(accessToken, refreshToken);

      // Search for existing BioSync folder
      const response = await this.drive.files.list({
        q: `name='${this.BIOSYNC_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder' and trashed=false`,
        spaces: 'drive',
        pageSize: 1,
        auth: this.oauth2Client
      });

      if (response.data.files && response.data.files.length > 0) {
        const folderId = response.data.files[0].id;
        console.log(`[Google] Found existing BioSync folder: ${folderId}`);
        return folderId;
      }

      // Create new folder if doesn't exist
      const createResponse = await this.drive.files.create({
        resource: {
          name: this.BIOSYNC_FOLDER_NAME,
          mimeType: 'application/vnd.google-apps.folder',
          properties: {
            appProperties: {
              created_by: 'biosync_platform',
              version: '1.0'
            }
          }
        },
        fields: 'id, name',
        auth: this.oauth2Client
      });

      const folderId = createResponse.data.id;
      console.log(`[Google] Created new BioSync folder: ${folderId}`);
      return folderId;
    } catch (error) {
      console.error('[Google] Folder creation error:', error);
      throw new Error('Failed to access/create BioSync folder');
    }
  }

  // Create organized subfolder structure
  async createJobFolder(accessToken, parentFolderId, jobId, toolName) {
    try {
      this.setCredentials(accessToken);

      // Create tool-specific folder
      const dateFolder = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
      const jobFolderName = `${toolName}_${jobId.substring(0, 8)}`;

      const folderResponse = await this.drive.files.create({
        resource: {
          name: jobFolderName,
          mimeType: 'application/vnd.google-apps.folder',
          parents: [parentFolderId],
          properties: {
            tool: toolName,
            jobId: jobId,
            date: dateFolder,
            timestamp: new Date().toISOString()
          }
        },
        fields: 'id, name, parents',
        auth: this.oauth2Client
      });

      console.log(`[Google] Created job folder: ${folderResponse.data.id}`);
      return folderResponse.data.id;
    } catch (error) {
      console.error('[Google] Job folder creation error:', error);
      throw error;
    }
  }

  // Upload results to Google Drive
  async uploadJobResult(accessToken, parentFolderId, jobId, resultData, toolName) {
    try {
      this.setCredentials(accessToken);

      // Create job-specific folder
      const jobFolderId = await this.createJobFolder(
        accessToken,
        parentFolderId,
        jobId,
        toolName
      );

      // Upload main result file
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${toolName}_results_${timestamp}.json`;

      // Create temporary file
      const tempFilePath = path.join('/tmp', filename);
      await fs.writeFile(
        tempFilePath,
        JSON.stringify(resultData, null, 2),
        'utf-8'
      );

      // Upload to Drive
      const fileResponse = await this.drive.files.create({
        resource: {
          name: filename,
          mimeType: 'application/json',
          parents: [jobFolderId],
          properties: {
            jobId: jobId,
            tool: toolName,
            uploadedAt: new Date().toISOString()
          }
        },
        media: {
          mimeType: 'application/json',
          body: await fs.readFile(tempFilePath)
        },
        fields: 'id, name, webViewLink, createdTime',
        auth: this.oauth2Client
      });

      // Clean up temp file
      await fs.unlink(tempFilePath);

      console.log(`[Google] Results uploaded: ${fileResponse.data.id}`);

      return {
        id: fileResponse.data.id,
        name: fileResponse.data.name,
        webLink: fileResponse.data.webViewLink,
        uploadedAt: fileResponse.data.createdTime
      };
    } catch (error) {
      console.error('[Google] Upload error:', error);
      throw new Error('Failed to upload results to Google Drive');
    }
  }

  // Create a summary metadata file
  async uploadMetadata(accessToken, jobFolderId, jobMetadata) {
    try {
      this.setCredentials(accessToken);

      const metadataFile = await this.drive.files.create({
        resource: {
          name: 'job_metadata.json',
          mimeType: 'application/json',
          parents: [jobFolderId]
        },
        media: {
          mimeType: 'application/json',
          body: JSON.stringify(jobMetadata, null, 2)
        },
        auth: this.oauth2Client
      });

      return metadataFile.data.id;
    } catch (error) {
      console.error('[Google] Metadata upload error:', error);
      throw error;
    }
  }

  // List all job results in BioSync folder
  async listJobResults(accessToken, parentFolderId) {
    try {
      this.setCredentials(accessToken);

      const response = await this.drive.files.list({
        q: `'${parentFolderId}' in parents and trashed=false`,
        spaces: 'drive',
        pageSize: 100,
        fields: 'files(id, name, createdTime, modifiedTime, properties, webViewLink)',
        auth: this.oauth2Client
      });

      return response.data.files.map(file => ({
        id: file.id,
        name: file.name,
        tool: file.properties?.tool || 'unknown',
        createdAt: file.createdTime,
        webLink: file.webViewLink
      }));
    } catch (error) {
      console.error('[Google] List error:', error);
      throw error;
    }
  }

  // Share results with collaborators
  async shareFile(accessToken, fileId, emailList, role = 'reader') {
    try {
      this.setCredentials(accessToken);

      const permissions = await Promise.all(
        emailList.map(email =>
          this.drive.permissions.create({
            fileId: fileId,
            requestBody: {
              role: role, // 'reader', 'commenter', 'writer'
              type: 'user',
              emailAddress: email
            },
            fields: 'id',
            auth: this.oauth2Client
          })
        )
      );

      console.log(`[Google] File shared with ${emailList.length} recipients`);
      return permissions.map(p => p.data.id);
    } catch (error) {
      console.error('[Google] Share error:', error);
      throw error;
    }
  }

  // Refresh access token using refresh token
  async refreshAccessToken(refreshToken) {
    try {
      this.oauth2Client.setCredentials({
        refresh_token: refreshToken
      });

      const { credentials } = await this.oauth2Client.refreshAccessToken();
      console.log('[Google] Access token refreshed');

      return credentials.access_token;
    } catch (error) {
      console.error('[Google] Token refresh error:', error);
      throw error;
    }
  }
}

module.exports = new GoogleDriveService();
```

---

## Part 3: Backend Routes

### Authentication Routes

```javascript
// routes/auth.js

const express = require('express');
const router = express.Router();
const googleDriveService = require('../services/googleDrive');
const db = require('../models');
const jwt = require('jsonwebtoken');

// Step 1: Redirect to Google OAuth consent screen
router.get('/google/login', (req, res) => {
  const authUrl = googleDriveService.getAuthUrl();
  res.redirect(authUrl);
});

// Step 2: OAuth callback from Google
router.get('/google/callback', async (req, res) => {
  try {
    const { code, error } = req.query;

    if (error) {
      return res.status(400).json({ error: 'Google OAuth failed' });
    }

    // Exchange code for tokens
    const tokens = await googleDriveService.getTokens(code);

    // Verify token and get user info (use JWT decode or Google API)
    // For simplicity, we'll create/update user
    const user = await db.User.findOrCreate({
      where: { google_id: 'temp_id' }, // Should fetch from token payload
      defaults: {
        email: 'temp@example.com',
        access_token: tokens.access_token,
        refresh_token: tokens.refresh_token
      }
    });

    // Create BioSync folder in Drive
    const folderId = await googleDriveService.getOrCreateBioSyncFolder(
      tokens.access_token,
      tokens.refresh_token
    );

    // Update user with folder ID
    await user[0].update({
      drive_folder_id: folderId
    });

    // Create JWT for frontend
    const jwtToken = jwt.sign(
      { userId: user[0].id, email: user[0].email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Redirect to frontend with token
    res.redirect(
      `http://localhost:3000/dashboard?token=${jwtToken}&userId=${user[0].id}`
    );
  } catch (error) {
    console.error('[Auth] Callback error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  // Frontend should clear token
  res.json({ success: true });
});

module.exports = router;
```

### Job Upload Routes

```javascript
// routes/jobs.js

const express = require('express');
const router = express.Router();
const { jobQueue } = require('../services/jobQueue');
const db = require('../models');
const { authMiddleware } = require('../middleware/auth');

// Submit a job
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { toolName, params } = req.body;
    const userId = req.user.id;

    // Validate tool exists
    const validTools = ['blast', 'fasta', 'alignment'];
    if (!validTools.includes(toolName)) {
      return res.status(400).json({ error: 'Invalid tool name' });
    }

    // Create job record
    const job = await db.Job.create({
      id: require('uuid').v4(),
      user_id: userId,
      tool_name: toolName,
      status: 'queued',
      input_params: params
    });

    // Queue the job
    await jobQueue.add(
      { userId, toolName, params },
      { jobId: job.id, attempts: 3, backoff: { type: 'exponential', delay: 2000 } }
    );

    res.json({
      jobId: job.id,
      status: 'queued',
      message: 'Job submitted. Results will be saved to your Google Drive.'
    });
  } catch (error) {
    console.error('[Jobs] Submission error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get job status
router.get('/:jobId', authMiddleware, async (req, res) => {
  try {
    const job = await db.Job.findByPk(req.params.jobId);

    if (!job || job.user_id !== req.user.id) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({
      jobId: job.id,
      status: job.status,
      progress: job.progress || 0,
      createdAt: job.created_at,
      completedAt: job.completed_at,
      driveFileId: job.drive_file_id,
      errorMessage: job.error_message
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's job history
router.get('/', authMiddleware, async (req, res) => {
  try {
    const jobs = await db.Job.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
      limit: 50
    });

    res.json(jobs.map(job => ({
      jobId: job.id,
      toolName: job.tool_name,
      status: job.status,
      createdAt: job.created_at,
      completedAt: job.completed_at
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

---

## Part 4: Frontend Integration

### Login Button

```javascript
// Frontend component
const handleGoogleLogin = () => {
  // Redirect to backend auth route
  window.location.href = 'http://localhost:5000/auth/google/login';
};
```

### JWT Token Storage

```javascript
// After OAuth redirect callback
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  const userId = params.get('userId');

  if (token) {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userId', userId);
    window.history.replaceState({}, document.title, '/dashboard');
  }
}, []);
```

### Job Submission

```javascript
const handleSubmitJob = async (toolName, params) => {
  const token = localStorage.getItem('authToken');

  try {
    const response = await fetch('http://localhost:5000/api/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ toolName, params })
    });

    const result = await response.json();
    console.log('Job submitted:', result.jobId);
    console.log('Results will be saved to Google Drive automatically');
  } catch (error) {
    console.error('Job submission failed:', error);
  }
};
```

---

## Folder Structure in Google Drive

```
BioSync Results/
├── BLAST_abcd1234/
│   ├── blast_results_2024-01-15-14-30-45.json
│   └── job_metadata.json
├── FASTA_efgh5678/
│   ├── fasta_results_2024-01-15-15-22-10.json
│   └── job_metadata.json
└── Sequence_Alignment_ijkl9012/
    ├── alignment_results_2024-01-15-16-45-20.json
    └── job_metadata.json
```

---

## Testing Google Drive Integration

```bash
# Test OAuth flow
curl -X GET http://localhost:5000/auth/google/login

# Test job submission
curl -X POST http://localhost:5000/api/jobs \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "toolName": "blast",
    "params": {
      "sequence": ">seq1\nATGCATGC",
      "database": "nr",
      "evalue": "0.001"
    }
  }'
```

---

## Deployment Checklist

- [ ] Set up Google Cloud project
- [ ] Create OAuth credentials
- [ ] Set production URLs in Google Console
- [ ] Test full OAuth flow
- [ ] Verify Drive folder creation
- [ ] Test job result uploads
- [ ] Set up token refresh mechanism
- [ ] Monitor Drive API quotas (1 million requests/day)
- [ ] Add proper error handling & logging
