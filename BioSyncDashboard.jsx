import React, { useState, useEffect } from 'react';
import { Play, Database, RotateCcw, Download, Zap, Clock, CheckCircle, AlertCircle, LogOut, BarChart3, Settings } from 'lucide-react';

const BioSyncDashboard = () => {
  const [activeTab, setActiveTab] = useState('tools');
  const [selectedTool, setSelectedTool] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [driveConnected, setDriveConnected] = useState(false);
  const [jobParams, setJobParams] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Tool definitions
  const tools = [
    {
      id: 'blast',
      name: 'NCBI BLAST',
      icon: '⚡',
      description: 'Sequence similarity search against nucleotide/protein databases',
      params: [
        { name: 'sequence', label: 'Query Sequence (FASTA)', type: 'textarea', required: true },
        { name: 'database', label: 'Database', type: 'select', options: ['nr', 'refseq_protein', 'swissprot'], required: true },
        { name: 'evalue', label: 'E-value Threshold', type: 'number', default: '0.001', required: true }
      ]
    },
    {
      id: 'fasta',
      name: 'FastA Search',
      icon: '🔍',
      description: 'Rapid similarity search using the FASTA algorithm',
      params: [
        { name: 'sequence', label: 'Query Sequence', type: 'textarea', required: true },
        { name: 'database', label: 'Target Database', type: 'select', options: ['uniprot', 'ensembl', 'ncbi'], required: true },
        { name: 'ktup', label: 'Word Size (ktup)', type: 'select', options: ['1', '2', '6'], default: '2' }
      ]
    },
    {
      id: 'alignment',
      name: 'Sequence Alignment',
      icon: '🧬',
      description: 'Multiple sequence alignment using MAFFT or Clustal',
      params: [
        { name: 'sequences', label: 'Multiple Sequences (FASTA)', type: 'textarea', required: true },
        { name: 'method', label: 'Algorithm', type: 'select', options: ['mafft', 'clustalw', 'muscle'], default: 'mafft', required: true },
        { name: 'outputFormat', label: 'Output Format', type: 'select', options: ['fasta', 'phylip', 'nexus'], default: 'fasta' }
      ]
    }
  ];

  const mockJobs = [
    { id: 1, tool: 'NCBI BLAST', status: 'completed', created: '2 hours ago', progress: 100 },
    { id: 2, tool: 'Sequence Alignment', status: 'running', created: '15 mins ago', progress: 65 },
    { id: 3, tool: 'FastA Search', status: 'queued', created: '5 mins ago', progress: 0 }
  ];

  useEffect(() => {
    setJobs(mockJobs);
  }, []);

  const handleGoogleLogin = () => {
    setIsLoggedIn(true);
    setDriveConnected(true);
  };

  const handleToolSelect = (tool) => {
    setSelectedTool(tool);
    setActiveTab('execute');
    setJobParams({});
  };

  const handleParamChange = (paramName, value) => {
    setJobParams(prev => ({ ...prev, [paramName]: value }));
  };

  const handleSubmitJob = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const newJob = {
        id: jobs.length + 1,
        tool: selectedTool.name,
        status: 'queued',
        created: 'just now',
        progress: 0
      };
      setJobs(prev => [newJob, ...prev]);
      setIsSubmitting(false);
      setJobParams({});
      alert('Job submitted! It will be saved to your Google Drive when complete.');
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'text-green-500';
      case 'running': return 'text-blue-500';
      case 'queued': return 'text-yellow-500';
      case 'failed': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <CheckCircle className="w-5 h-5" />;
      case 'running': return <RotateCcw className="w-5 h-5 animate-spin" />;
      case 'queued': return <Clock className="w-5 h-5" />;
      case 'failed': return <AlertCircle className="w-5 h-5" />;
      default: return <Database className="w-5 h-5" />;
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f172a 0%, #1a0f3f 50%, #0f172a 100%)',
      minHeight: '100vh',
      fontFamily: "'Sohne', 'Helvetica Neue', sans-serif",
      color: '#e0e7ff'
    }}>
      {/* Header */}
      <header style={{
        background: 'rgba(15, 23, 42, 0.95)',
        borderBottom: '1px solid rgba(99, 102, 241, 0.1)',
        backdropFilter: 'blur(10px)',
        padding: '1rem 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}>
              🧬
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '700', margin: 0, letterSpacing: '-0.5px' }}>
              BioSync
            </h1>
            <span style={{ fontSize: '0.875rem', color: '#6366f1', marginLeft: '0.5rem' }}>MVP</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {!isLoggedIn ? (
              <button
                onClick={handleGoogleLogin}
                style={{
                  padding: '0.625rem 1.25rem',
                  background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 0 30px rgba(99, 102, 241, 0.5)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
                }}
              >
                🔐 Login with Google
              </button>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '6px' }}>
                  <Database className="w-4 h-4" style={{ color: '#6366f1' }} />
                  <span style={{ fontSize: '0.875rem', color: driveConnected ? '#10b981' : '#ef4444' }}>
                    {driveConnected ? '✓ Drive Connected' : 'Drive Not Connected'}
                  </span>
                </div>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  style={{
                    padding: '0.625rem 1.25rem',
                    background: 'rgba(99, 102, 241, 0.2)',
                    color: '#e0e7ff',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
        {!isLoggedIn ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'rgba(99, 102, 241, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(99, 102, 241, 0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            <Zap style={{ width: '64px', height: '64px', margin: '0 auto 1rem', color: '#6366f1' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: '700', margin: '0 0 1rem 0' }}>Welcome to BioSync</h2>
            <p style={{ color: '#a0aec0', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
              All your bioinformatics tools in one place. Login with Google to get started.
            </p>
            <button
              onClick={handleGoogleLogin}
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)',
                transition: 'all 0.3s'
              }}
            >
              🚀 Get Started
            </button>
          </div>
        ) : (
          <>
            {/* Tab Navigation */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(99, 102, 241, 0.1)', paddingBottom: '1rem' }}>
              {[
                { id: 'tools', label: 'Tools', icon: <Zap className="w-4 h-4" /> },
                { id: 'jobs', label: 'My Jobs', icon: <BarChart3 className="w-4 h-4" /> }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '0.75rem 1.25rem',
                    background: activeTab === tab.id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    color: activeTab === tab.id ? '#6366f1' : '#a0aec0',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>

            {/* Tools Tab */}
            {activeTab === 'tools' && (
              <div>
                {!selectedTool ? (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {tools.map(tool => (
                      <div
                        key={tool.id}
                        onClick={() => handleToolSelect(tool)}
                        style={{
                          padding: '1.5rem',
                          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
                          border: '1px solid rgba(99, 102, 241, 0.2)',
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          backdropFilter: 'blur(10px)',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.5)';
                          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.1) 100%)';
                          e.currentTarget.style.transform = 'translateY(-4px)';
                          e.currentTarget.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.2)';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.2)';
                          e.currentTarget.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{tool.icon}</div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', margin: '0 0 0.5rem 0', color: '#e0e7ff' }}>{tool.name}</h3>
                        <p style={{ color: '#a0aec0', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>{tool.description}</p>
                        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6366f1', fontSize: '0.9rem' }}>
                          <Play className="w-4 h-4" /> Use Tool →
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <button
                      onClick={() => setSelectedTool(null)}
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'rgba(99, 102, 241, 0.1)',
                        color: '#6366f1',
                        border: '1px solid rgba(99, 102, 241, 0.3)',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        marginBottom: '1.5rem',
                        fontSize: '0.9rem'
                      }}
                    >
                      ← Back to Tools
                    </button>

                    <div style={{
                      padding: '2rem',
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      borderRadius: '12px',
                      backdropFilter: 'blur(10px)'
                    }}>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: '700', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontSize: '2rem' }}>{selectedTool.icon}</span>
                        {selectedTool.name}
                      </h2>
                      <p style={{ color: '#a0aec0', marginBottom: '2rem' }}>{selectedTool.description}</p>

                      <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2rem' }}>
                        {selectedTool.params.map(param => (
                          <div key={param.name}>
                            <label style={{
                              display: 'block',
                              fontSize: '0.9rem',
                              fontWeight: '600',
                              marginBottom: '0.5rem',
                              color: '#e0e7ff'
                            }}>
                              {param.label} {param.required && <span style={{ color: '#ef4444' }}>*</span>}
                            </label>
                            {param.type === 'textarea' ? (
                              <textarea
                                placeholder="Paste your FASTA sequence here..."
                                value={jobParams[param.name] || ''}
                                onChange={(e) => handleParamChange(param.name, e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '0.75rem',
                                  background: 'rgba(15, 23, 42, 0.5)',
                                  border: '1px solid rgba(99, 102, 241, 0.2)',
                                  borderRadius: '6px',
                                  color: '#e0e7ff',
                                  fontFamily: 'monospace',
                                  minHeight: '150px',
                                  fontSize: '0.85rem',
                                  resize: 'vertical'
                                }}
                              />
                            ) : param.type === 'select' ? (
                              <select
                                value={jobParams[param.name] || (param.default || '')}
                                onChange={(e) => handleParamChange(param.name, e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '0.75rem',
                                  background: 'rgba(15, 23, 42, 0.5)',
                                  border: '1px solid rgba(99, 102, 241, 0.2)',
                                  borderRadius: '6px',
                                  color: '#e0e7ff',
                                  fontSize: '0.9rem'
                                }}
                              >
                                {param.options.map(opt => (
                                  <option key={opt} value={opt} style={{ background: '#0f172a', color: '#e0e7ff' }}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                type={param.type}
                                defaultValue={param.default}
                                onChange={(e) => handleParamChange(param.name, e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '0.75rem',
                                  background: 'rgba(15, 23, 42, 0.5)',
                                  border: '1px solid rgba(99, 102, 241, 0.2)',
                                  borderRadius: '6px',
                                  color: '#e0e7ff',
                                  fontSize: '0.9rem'
                                }}
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={handleSubmitJob}
                        disabled={isSubmitting}
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: isSubmitting ? 'rgba(99, 102, 241, 0.5)' : 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: isSubmitting ? 'not-allowed' : 'pointer',
                          fontSize: '1rem',
                          fontWeight: '600',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.75rem',
                          boxShadow: '0 10px 30px rgba(99, 102, 241, 0.3)',
                          transition: 'all 0.2s'
                        }}
                      >
                        {isSubmitting ? (
                          <>
                            <RotateCcw className="w-5 h-5 animate-spin" /> Submitting...
                          </>
                        ) : (
                          <>
                            <Play className="w-5 h-5" /> Submit Job
                          </>
                        )}
                      </button>
                      <p style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '1rem', marginBottom: 0 }}>
                        ✓ Results will be automatically saved to your Google Drive
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Jobs Tab */}
            {activeTab === 'jobs' && (
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <BarChart3 className="w-6 h-6" style={{ color: '#6366f1' }} />
                  Job History
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {jobs.length === 0 ? (
                    <div style={{
                      padding: '2rem',
                      textAlign: 'center',
                      background: 'rgba(99, 102, 241, 0.05)',
                      borderRadius: '12px',
                      color: '#a0aec0'
                    }}>
                      No jobs yet. Submit your first analysis above!
                    </div>
                  ) : (
                    jobs.map(job => (
                      <div
                        key={job.id}
                        style={{
                          padding: '1.25rem',
                          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
                          border: '1px solid rgba(99, 102, 241, 0.2)',
                          borderRadius: '10px',
                          backdropFilter: 'blur(10px)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                            <div className={getStatusColor(job.status)}>
                              {getStatusIcon(job.status)}
                            </div>
                            <div>
                              <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '600', color: '#e0e7ff' }}>{job.tool}</h4>
                              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: '#a0aec0' }}>
                                {job.created} • Status: <span style={{ color: '#6366f1', fontWeight: '600' }}>{job.status}</span>
                              </p>
                            </div>
                          </div>
                          <div style={{ marginTop: '0.75rem', background: 'rgba(15, 23, 42, 0.3)', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
                            <div
                              style={{
                                width: `${job.progress}%`,
                                height: '100%',
                                background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 100%)',
                                transition: 'width 0.3s'
                              }}
                            />
                          </div>
                          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: '#6b7280' }}>{job.progress}% complete</p>
                        </div>
                        <button
                          style={{
                            padding: '0.625rem 1rem',
                            background: job.status === 'completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(107, 114, 128, 0.1)',
                            color: job.status === 'completed' ? '#10b981' : '#9ca3af',
                            border: `1px solid ${job.status === 'completed' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(107, 114, 128, 0.3)'}`,
                            borderRadius: '6px',
                            cursor: job.status === 'completed' ? 'pointer' : 'default',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginLeft: '1rem'
                          }}
                          disabled={job.status !== 'completed'}
                        >
                          <Download className="w-4 h-4" /> {job.status === 'completed' ? 'Download' : '–'}
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default BioSyncDashboard;
