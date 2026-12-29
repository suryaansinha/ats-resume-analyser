import React, { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { FileUploader } from './components/FileUploader'
import { SectionViewer } from './components/SectionViewer'
import { HealthStatus, ParseSectionsResponse } from './types'

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loadingHealth, setLoadingHealth] = useState(true);
  const [healthError, setHealthError] = useState<string | null>(null);
  
  const [parsed, setParsed] = useState<ParseSectionsResponse | null>(null);
  const [parsing, setParsing] = useState(false);

  useEffect(() => {
    fetch('http://localhost:8000/health')
      .then(res => res.json())
      .then(data => { setHealth(data); setLoadingHealth(false); })
      .catch(() => { setHealthError('Offline'); setLoadingHealth(false); });
  }, []);

  const handleUpload = async (file: File) => {
    setParsing(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://localhost:8000/api/v1/parse-sections', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      setParsed(data);
    } catch {
      alert('Upload failed');
    } finally {
      setParsing(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar health={health} loading={loadingHealth} error={healthError} />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <FileUploader onUpload={handleUpload} loading={parsing} filename={parsed?.filename || null} />
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
             <h3 className="font-semibold text-gray-900 mb-2">Job Description</h3>
             <textarea className="w-full h-48 p-3 border border-gray-200 rounded-lg text-sm" placeholder="Paste JD requirements..."></textarea>
          </div>
        </div>
        <div className="lg:col-span-8">
          <SectionViewer sections={parsed?.sections || []} />
        </div>
      </main>
    </div>
  )
}

export default App
