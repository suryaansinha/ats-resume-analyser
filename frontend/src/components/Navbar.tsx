import React from 'react'
import { FileText, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react'
import { HealthStatus } from '../types'

interface NavbarProps {
  health: HealthStatus | null;
  loading: boolean;
  error: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({ health, loading, error }) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              ATS Resume Analyser
            </h1>
            <p className="text-xs text-gray-500 font-medium hidden sm:block">AI-Powered Resume Intelligence Platform</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          {loading ? (
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span className="font-medium">Connecting...</span>
            </div>
          ) : error ? (
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span className="font-medium">Backend Offline</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="font-medium">API Ready (v{health?.version})</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
