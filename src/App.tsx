import { useState } from 'react';
import BasicHooks from './components/BasicHooks';
import FormHooks from './components/FormHooks';
import AdvancedHooks from './components/AdvancedHooks';
import PerformanceHooks from './components/PerformanceHooks';
import UtilityHooks from './components/UtilityHooks';

function App() {
  const [activeTab, setActiveTab] = useState<'basic' | 'performance' | 'forms' | 'utility' | 'advanced'>('basic');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            React 19 Hooks Showcase
          </h1>
          <nav className="flex flex-wrap justify-center space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('basic')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'basic' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Basic
            </button>
            <button
              onClick={() => setActiveTab('performance')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'performance' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Performance
            </button>
            <button
              onClick={() => setActiveTab('forms')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'forms' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Forms
            </button>
            <button
              onClick={() => setActiveTab('utility')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'utility' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Utility
            </button>
            <button
              onClick={() => setActiveTab('advanced')}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'advanced' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              Advanced
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'basic' && <BasicHooks />}
        {activeTab === 'performance' && <PerformanceHooks />}
        {activeTab === 'forms' && <FormHooks />}
        {activeTab === 'utility' && <UtilityHooks />}
        {activeTab === 'advanced' && <AdvancedHooks />}
      </main>
    </div>
  );
}

export default App;
