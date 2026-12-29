import React, { useEffect, useState } from 'react'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

interface HealthStatus {
  status: string;
  version: string;
}

function App() {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/health')
      .then(res => {
        if (!res.ok) throw new Error('Server unreachable');
        return res.json();
      })
      .then(data => {
        setHealth(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">ATS Resume Analyser</h1>
        <p className="text-gray-600">AI-Powered Resume Intelligence Platform</p>
      </header>
      <main className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          {loading ? (
            <><Loader2 className="animate-spin text-blue-500" size={24} /> <span className="text-blue-500 font-semibold">Checking Status...</span></>
          ) : error ? (
            <><AlertCircle className="text-red-500" size={24} /> <span className="text-red-500 font-semibold">System Offline: {error}</span></>
          ) : (
            <><CheckCircle className="text-green-600" size={24} /> <span className="text-green-600 font-semibold">System Operational: {health?.status} (v{health?.version})</span></>
          )}
        </div>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-10 text-center text-gray-500">
          Upload Target Shell
        </div>
      </main>
    </div>
  )
}

export default App
