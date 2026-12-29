import React, { useState } from 'react'
import { SectionData } from '../types'

interface ViewerProps {
  sections: SectionData[];
}

export const SectionViewer: React.FC<ViewerProps> = ({ sections }) => {
  const [activeTab, setActiveTab] = useState(sections[0]?.name || 'Summary');

  if (sections.length === 0) return <div className="p-8 text-center text-gray-400 text-sm">No sections parsed yet</div>;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[500px] flex flex-col">
      <div className="flex border-b border-gray-100 p-1 bg-gray-50 overflow-x-auto">
        {sections.map(s => (
          <button
            key={s.name}
            onClick={() => setActiveTab(s.name)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap ${
              activeTab === s.name ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className="p-6 flex-1 overflow-y-auto">
        <pre className="text-sm text-gray-600 whitespace-pre-wrap font-sans">
          {sections.find(s => s.name === activeTab)?.content}
        </pre>
      </div>
    </div>
  )
}
