import React from 'react'
import { Upload, File, Loader2 } from 'lucide-react'

interface UploaderProps {
  onUpload: (file: File) => void;
  loading: boolean;
  filename: string | null;
}

export const FileUploader: React.FC<UploaderProps> = ({ onUpload, loading, filename }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-center">
      <div 
        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-colors cursor-pointer"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files?.[0]) onUpload(e.dataTransfer.files[0]);
        }}
      >
        <input 
          type="file" 
          accept=".pdf,.docx" 
          className="hidden" 
          id="file-input"
          onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
        />
        <label htmlFor="file-input" className="cursor-pointer">
          <Upload className="mx-auto w-10 h-10 text-gray-400 mb-3" />
          <p className="text-sm font-medium text-gray-700">Drag & Drop Resume</p>
          <p className="text-xs text-gray-400 mt-1">PDF or DOCX (Max 5MB)</p>
        </label>
      </div>
      {filename && (
        <div className="mt-4 flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-md w-full border border-gray-100">
          <File className="w-4 h-4 text-blue-500" />
          <span className="truncate">{filename}</span>
          {loading && <Loader2 className="w-4 h-4 animate-spin ml-auto" />}
        </div>
      )}
    </div>
  )
}
