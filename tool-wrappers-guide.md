# BioSync Tool Wrappers - Implementation Guide

## Overview
Tool wrappers are adapter classes that standardize the interface between different bioinformatics tools. Each wrapper handles authentication, parameter formatting, job submission, polling, and result parsing.

---

## Tool 1: NCBI BLAST Wrapper

### API Flow
```
1. User submits sequence + params
2. Check if BLAST API key is valid
3. POST to NCBI BLAST API with FASTA sequence
4. Receive RID (Request ID)
5. Poll status every 5 seconds using RID
6. When complete, fetch & parse XML results
7. Convert to JSON format
8. Upload to Google Drive
```

### Implementation

```javascript
// services/toolWrappers/blast.js

const axios = require('axios');
const xml2js = require('xml2js');
const { v4: uuidv4 } = require('uuid');

class BLASTWrapper {
  constructor(apiKey = process.env.NCBI_API_KEY) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://blast.ncbi.nlm.nih.gov/blast/Blast.cgi';
    this.toolName = 'BLAST';
    this.maxPollingAttempts = 120; // 10 minutes with 5s intervals
    this.pollInterval = 5000; // 5 seconds
  }

  // Validate input sequence is valid FASTA format
  validateParams(params) {
    const errors = [];

    if (!params.sequence || params.sequence.trim() === '') {
      errors.push('Sequence is required');
    }

    // Basic FASTA validation
    const fastaLines = params.sequence.trim().split('\n');
    if (!fastaLines[0].startsWith('>')) {
      errors.push('Sequence must be in FASTA format (start with >)');
    }

    if (!params.database) {
      errors.push('Database selection is required');
    }

    const validDatabases = ['nr', 'refseq_protein', 'swissprot'];
    if (!validDatabases.includes(params.database)) {
      errors.push(`Database must be one of: ${validDatabases.join(', ')}`);
    }

    const evalue = parseFloat(params.evalue || '0.001');
    if (isNaN(evalue) || evalue <= 0) {
      errors.push('E-value must be a positive number');
    }

    return { isValid: errors.length === 0, errors };
  }

  // Format request parameters for NCBI BLAST API
  formatRequest(params) {
    return {
      QUERY: params.sequence,
      DATABASE: params.database,
      PROGRAM: params.database === 'nr' ? 'blastn' : 'blastp',
      EXPECT: params.evalue || '0.001',
      FORMAT_TYPE: 'XML',
      TOOL: 'biosync_api',
      EMAIL: process.env.NCBI_EMAIL || 'biosync@example.com'
    };
  }

  // Submit job to NCBI and get RID
  async submitJob(params) {
    try {
      const validation = this.validateParams(params);
      if (!validation.isValid) {
        throw new Error(`Validation failed: ${validation.errors.join(', ')}`);
      }

      const formData = this.formatRequest(params);

      console.log(`[BLAST] Submitting job for sequence: ${params.sequence.split('\n')[0]}`);

      const response = await axios.post(this.baseUrl, null, {
        params: formData,
        timeout: 30000
      });

      // Parse RID from response
      const ridMatch = response.data.match(/RID = (\S+)/);
      if (!ridMatch) {
        throw new Error('Failed to extract RID from BLAST response');
      }

      const rid = ridMatch[1].trim();
      console.log(`[BLAST] Job submitted successfully. RID: ${rid}`);

      return {
        jobId: uuidv4(),
        rid,
        status: 'submitted',
        submittedAt: new Date(),
        estimatedTime: '2-10 minutes'
      };
    } catch (error) {
      console.error('[BLAST] Submission error:', error.message);
      throw new Error(`BLAST submission failed: ${error.message}`);
    }
  }

  // Poll NCBI for job status
  async pollJobStatus(rid) {
    try {
      const params = {
        RID: rid,
        FORMAT_TYPE: 'JSON',
        TOOL: 'biosync_api'
      };

      const response = await axios.post(this.baseUrl, null, {
        params,
        timeout: 30000
      });

      // Check if job is complete
      if (response.data.includes('QBlastInfoBegin')) {
        if (response.data.includes('Status=READY')) {
          return { status: 'complete', rid };
        } else if (response.data.includes('Status=UNKNOWN')) {
          return { status: 'failed', rid };
        } else {
          return { status: 'running', rid };
        }
      }

      return { status: 'running', rid };
    } catch (error) {
      console.error('[BLAST] Polling error:', error.message);
      throw error;
    }
  }

  // Fetch and parse results
  async fetchResults(rid) {
    try {
      console.log(`[BLAST] Fetching results for RID: ${rid}`);

      const params = {
        RID: rid,
        FORMAT_TYPE: 'XML',
        ALIGNMENTS: 50,
        DESCRIPTIONS: 50,
        TOOL: 'biosync_api'
      };

      const response = await axios.post(this.baseUrl, null, {
        params,
        timeout: 30000
      });

      // Parse XML to JSON
      const xmlParser = new xml2js.Parser();
      const jsonData = await xmlParser.parseStringPromise(response.data);

      return this.parseResults(jsonData);
    } catch (error) {
      console.error('[BLAST] Results fetch error:', error.message);
      throw error;
    }
  }

  // Parse XML results into standardized JSON format
  parseResults(xmlData) {
    try {
      const hits = [];

      // Navigate XML structure
      const blastOutput = xmlData['BlastOutput'];
      if (!blastOutput) throw new Error('Invalid BLAST XML structure');

      const iterations = blastOutput['BlastOutput_iterations'][0]['Iteration'];
      if (!iterations) return { hits: [], summary: {} };

      const iterArray = Array.isArray(iterations) ? iterations : [iterations];

      iterArray.forEach((iteration, idx) => {
        const hitList = iteration['Iteration_hits'];
        if (!hitList) return;

        const hitsArray = hitList[0]['Hit'];
        if (!hitsArray) return;

        const hitArrayFiltered = Array.isArray(hitsArray) ? hitsArray : [hitsArray];

        hitArrayFiltered.forEach(hit => {
          const hsps = hit['Hit_hsps'][0]['Hsp'];
          const hspArray = Array.isArray(hsps) ? hsps : [hsps];

          hspArray.forEach(hsp => {
            hits.push({
              description: hit['Hit_def'][0],
              accession: hit['Hit_accession'][0],
              length: parseInt(hit['Hit_len'][0]),
              evalue: parseFloat(hsp['Hsp_evalue'][0]),
              bitScore: parseFloat(hsp['Hsp_bit-score'][0]),
              identity: parseInt(hsp['Hsp_identity'][0]),
              queryLength: parseInt(hsp['Hsp_query-to'][0]),
              hitStart: parseInt(hsp['Hsp_hit-from'][0]),
              hitEnd: parseInt(hsp['Hsp_hit-to'][0])
            });
          });
        });
      });

      // Sort by E-value
      hits.sort((a, b) => a.evalue - b.evalue);

      return {
        hits: hits.slice(0, 50), // Top 50
        summary: {
          totalHits: hits.length,
          topHitEvalue: hits[0]?.evalue || 'N/A',
          topHitDescription: hits[0]?.description || 'No hits'
        }
      };
    } catch (error) {
      console.error('[BLAST] Parsing error:', error.message);
      throw error;
    }
  }

  // Main execution orchestrator
  async execute(params, jobId, updateJobCallback) {
    try {
      // Step 1: Submit
      const submission = await this.submitJob(params);
      await updateJobCallback(jobId, { status: 'running', progress: 10 });

      // Step 2: Poll until complete
      let isComplete = false;
      let attempts = 0;

      while (!isComplete && attempts < this.maxPollingAttempts) {
        await new Promise(resolve => setTimeout(resolve, this.pollInterval));
        
        const pollResult = await this.pollJobStatus(submission.rid);
        attempts++;
        
        // Update progress based on polling time
        const progress = Math.min(90, 10 + (attempts / this.maxPollingAttempts) * 80);
        await updateJobCallback(jobId, { progress });

        if (pollResult.status === 'complete') {
          isComplete = true;
        } else if (pollResult.status === 'failed') {
          throw new Error('BLAST job failed on remote server');
        }

        console.log(`[BLAST] Polling attempt ${attempts}/${this.maxPollingAttempts}`);
      }

      if (!isComplete) {
        throw new Error('BLAST job timeout - exceeded maximum polling duration');
      }

      // Step 3: Fetch results
      const results = await this.fetchResults(submission.rid);
      await updateJobCallback(jobId, { progress: 95 });

      return {
        success: true,
        data: results,
        format: 'json',
        rid: submission.rid
      };
    } catch (error) {
      console.error('[BLAST] Execution error:', error.message);
      throw error;
    }
  }
}

module.exports = BLASTWrapper;
```

---

## Tool 2: FASTA Wrapper

```javascript
// services/toolWrappers/fasta.js

const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

class FASTAWrapper {
  constructor() {
    this.baseUrl = 'https://www.ebi.ac.uk/Tools/services/rest/fasta';
    this.toolName = 'FASTA';
    this.pollInterval = 3000; // 3 seconds
    this.maxAttempts = 200; // ~10 minutes
  }

  validateParams(params) {
    const errors = [];

    if (!params.sequence || params.sequence.trim() === '') {
      errors.push('Sequence is required');
    }

    const fastaLines = params.sequence.trim().split('\n');
    if (!fastaLines[0].startsWith('>')) {
      errors.push('Sequence must be in FASTA format');
    }

    if (!params.database) {
      errors.push('Database selection is required');
    }

    return { isValid: errors.length === 0, errors };
  }

  async submitJob(params) {
    try {
      const validation = this.validateParams(params);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const formData = new URLSearchParams();
      formData.append('sequence', params.sequence);
      formData.append('database', params.database);
      formData.append('ktup', params.ktup || '2');
      formData.append('program', 'fasta34');
      formData.append('stype', 'protein');
      formData.append('email', process.env.FASTA_EMAIL || 'biosync@example.com');

      console.log('[FASTA] Submitting job...');

      const response = await axios.post(`${this.baseUrl}/run`, formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        timeout: 30000
      });

      const jobId = response.data.trim();
      console.log(`[FASTA] Job submitted. JobID: ${jobId}`);

      return { jobId, status: 'submitted', submittedAt: new Date() };
    } catch (error) {
      console.error('[FASTA] Submission error:', error.message);
      throw error;
    }
  }

  async pollJobStatus(jobId) {
    try {
      const response = await axios.get(`${this.baseUrl}/status/${jobId}`, {
        timeout: 30000
      });

      const status = response.data.trim();
      return { status, jobId };
    } catch (error) {
      console.error('[FASTA] Status check error:', error.message);
      throw error;
    }
  }

  async fetchResults(jobId) {
    try {
      console.log(`[FASTA] Fetching results for job: ${jobId}`);

      const response = await axios.get(
        `${this.baseUrl}/result/${jobId}/out`,
        { timeout: 30000 }
      );

      return this.parseResults(response.data);
    } catch (error) {
      console.error('[FASTA] Results fetch error:', error.message);
      throw error;
    }
  }

  parseResults(rawOutput) {
    const lines = rawOutput.split('\n');
    const hits = [];
    let currentHit = null;

    for (const line of lines) {
      if (line.startsWith('>>')) {
        const parts = line.substring(2).split(' ');
        currentHit = {
          accession: parts[0],
          description: parts.slice(1).join(' '),
          scores: []
        };
        hits.push(currentHit);
      } else if (currentHit && line.match(/^\s+\d+/)) {
        const scoreMatch = line.match(/(\d+\.\d+)/);
        if (scoreMatch) {
          currentHit.zscore = parseFloat(scoreMatch[1]);
        }
      }
    }

    return {
      hits: hits.slice(0, 50),
      summary: {
        totalHits: hits.length,
        topHit: hits[0]?.description || 'No hits'
      }
    };
  }

  async execute(params, jobId, updateJobCallback) {
    try {
      const submission = await this.submitJob(params);
      await updateJobCallback(jobId, { status: 'running', progress: 10 });

      let isComplete = false;
      let attempts = 0;

      while (!isComplete && attempts < this.maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, this.pollInterval));

        const statusResult = await this.pollJobStatus(submission.jobId);
        attempts++;

        const progress = Math.min(90, 10 + (attempts / this.maxAttempts) * 80);
        await updateJobCallback(jobId, { progress });

        if (statusResult.status === 'FINISHED') {
          isComplete = true;
        } else if (statusResult.status === 'FAILED') {
          throw new Error('FASTA job failed');
        }

        console.log(`[FASTA] Status: ${statusResult.status} (Attempt ${attempts})`);
      }

      if (!isComplete) {
        throw new Error('FASTA job timeout');
      }

      const results = await this.fetchResults(submission.jobId);
      await updateJobCallback(jobId, { progress: 95 });

      return { success: true, data: results, format: 'json' };
    } catch (error) {
      console.error('[FASTA] Execution error:', error.message);
      throw error;
    }
  }
}

module.exports = FASTAWrapper;
```

---

## Tool 3: Sequence Alignment Wrapper

```javascript
// services/toolWrappers/alignment.js

const axios = require('axios');

class AlignmentWrapper {
  constructor() {
    this.baseUrl = 'https://www.ebi.ac.uk/Tools/services/rest/clustalo';
    this.toolName = 'Sequence Alignment';
    this.pollInterval = 3000;
    this.maxAttempts = 200;
  }

  validateParams(params) {
    const errors = [];

    if (!params.sequences || params.sequences.trim() === '') {
      errors.push('Sequences are required');
    }

    const fastaLines = params.sequences.trim().split('\n');
    let headerCount = fastaLines.filter(l => l.startsWith('>')).length;
    
    if (headerCount < 2) {
      errors.push('At least 2 sequences required for alignment');
    }

    return { isValid: errors.length === 0, errors };
  }

  async submitJob(params) {
    try {
      const validation = this.validateParams(params);
      if (!validation.isValid) {
        throw new Error(validation.errors.join(', '));
      }

      const formData = new URLSearchParams();
      formData.append('sequence', params.sequences);
      formData.append('guidetree', params.method === 'mafft' ? 'nj' : 'guide');
      formData.append('order', 'aligned');
      formData.append('email', process.env.ALIGN_EMAIL || 'biosync@example.com');

      console.log('[ALIGN] Submitting alignment job...');

      const response = await axios.post(`${this.baseUrl}/run`, formData, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        timeout: 30000
      });

      const jobId = response.data.trim();
      return { jobId, status: 'submitted', submittedAt: new Date() };
    } catch (error) {
      throw error;
    }
  }

  async pollJobStatus(jobId) {
    const response = await axios.get(`${this.baseUrl}/status/${jobId}`);
    return { status: response.data.trim(), jobId };
  }

  async fetchResults(jobId, outputFormat = 'aln-fasta') {
    try {
      const response = await axios.get(
        `${this.baseUrl}/result/${jobId}/${outputFormat}`,
        { timeout: 30000 }
      );

      return { alignment: response.data };
    } catch (error) {
      console.error('[ALIGN] Results fetch error:', error.message);
      throw error;
    }
  }

  async execute(params, jobId, updateJobCallback) {
    try {
      const submission = await this.submitJob(params);
      await updateJobCallback(jobId, { status: 'running', progress: 10 });

      let isComplete = false;
      let attempts = 0;

      while (!isComplete && attempts < this.maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, this.pollInterval));

        const statusResult = await this.pollJobStatus(submission.jobId);
        attempts++;

        const progress = Math.min(90, 10 + (attempts / this.maxAttempts) * 80);
        await updateJobCallback(jobId, { progress });

        if (statusResult.status === 'FINISHED') {
          isComplete = true;
        }
      }

      if (!isComplete) {
        throw new Error('Alignment job timeout');
      }

      const results = await this.fetchResults(
        submission.jobId,
        params.outputFormat || 'aln-fasta'
      );
      await updateJobCallback(jobId, { progress: 95 });

      return { success: true, data: results, format: params.outputFormat || 'fasta' };
    } catch (error) {
      console.error('[ALIGN] Execution error:', error.message);
      throw error;
    }
  }
}

module.exports = AlignmentWrapper;
```

---

## Integration with Job Queue

```javascript
// services/jobQueue.js

const Queue = require('bull');
const BLASTWrapper = require('./toolWrappers/blast');
const FASTAWrapper = require('./toolWrappers/fasta');
const AlignmentWrapper = require('./toolWrappers/alignment');
const googleDriveService = require('./googleDrive');
const db = require('../models');

const jobQueue = new Queue('bioinformatics-jobs', process.env.REDIS_URL);

// Initialize wrappers
const wrappers = {
  blast: new BLASTWrapper(),
  fasta: new FASTAWrapper(),
  alignment: new AlignmentWrapper()
};

// Process jobs
jobQueue.process(async (job) => {
  const { userId, toolName, params } = job.data;
  const jobId = job.id;

  try {
    // Update job status in DB
    const updateJob = async (jobId, updates) => {
      await db.Job.update(updates, { where: { id: jobId } });
      job.progress(updates.progress || 0);
    };

    // Get appropriate wrapper
    const wrapper = wrappers[toolName];
    if (!wrapper) {
      throw new Error(`Unknown tool: ${toolName}`);
    }

    // Execute tool
    const result = await wrapper.execute(params, jobId, updateJob);

    // Upload to Google Drive
    const user = await db.User.findByPk(userId);
    const driveFile = await googleDriveService.uploadJobResult(
      user.access_token,
      user.drive_folder_id,
      jobId,
      result.data,
      toolName
    );

    // Mark complete
    await updateJob(jobId, {
      status: 'completed',
      output_file_path: JSON.stringify(result.data),
      drive_file_id: driveFile.id,
      progress: 100,
      completed_at: new Date()
    });

    return { success: true, driveFileId: driveFile.id };
  } catch (error) {
    // Update with error
    await db.Job.update({
      status: 'failed',
      error_message: error.message
    }, { where: { id: jobId } });

    throw error;
  }
});

module.exports = { jobQueue, wrappers };
```

---

## Testing

```javascript
// test/toolWrappers.test.js

const BLASTWrapper = require('../services/toolWrappers/blast');

describe('BLAST Wrapper', () => {
  const blast = new BLASTWrapper();

  it('should validate FASTA format', () => {
    const validResult = blast.validateParams({
      sequence: '>seq1\nATGC',
      database: 'nr',
      evalue: '0.001'
    });
    expect(validResult.isValid).toBe(true);
  });

  it('should reject invalid sequence', () => {
    const invalidResult = blast.validateParams({
      sequence: 'ATGC', // Missing >
      database: 'nr'
    });
    expect(invalidResult.isValid).toBe(false);
  });
});
```

---

## Next Steps

1. **Test each wrapper independently** with real APIs
2. **Set up error handling & retries** for failed submissions
3. **Implement caching** for frequently requested databases
4. **Add result parsing** for different output formats
5. **Scale with worker processes** for parallel job execution
