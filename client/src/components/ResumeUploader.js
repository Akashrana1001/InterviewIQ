import React, { useState } from 'react';
import api from '../services/api';

const ResumeUploader = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('resume', file);

    setUploading(true);
    try {
      const response = await api.post('/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setAnalysis(response.data.analysis);
      alert('Resume analyzed successfully!');
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload resume.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ padding: '1rem', border: '1px dashed #cbd5e1', borderRadius: '0.5rem', textAlign: 'center' }}>
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        id="resume-upload"
      />
      <label
        htmlFor="resume-upload"
        className="btn"
        style={{ backgroundColor: '#f1f5f9', color: '#0f172a', marginBottom: '1rem', display: 'inline-block' }}
      >
        {file ? file.name : 'Select PDF Resume'}
      </label>

      {file && (
        <button
          onClick={handleUpload}
          className="btn btn-primary"
          style={{ marginLeft: '1rem' }}
          disabled={uploading}
        >
          {uploading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      )}

      {analysis && (
        <div style={{ marginTop: '1rem', textAlign: 'left', fontSize: '0.9rem' }}>
          <p><strong>Detected Role:</strong> {analysis.suggestedRole}</p>
          <p><strong>Level:</strong> {analysis.experienceLevel}</p>
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;
