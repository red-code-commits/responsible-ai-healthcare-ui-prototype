import { useState } from 'react'
import { Activity, Lock, Shield } from 'lucide-react'
import { PredictionInterface } from './components/PredictionInterface'
import { FairnessMonitor } from './components/FairnessMonitor'
import { PrivacyControls } from './components/PrivacyControls'

export default function App() {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2' | 'tab3'>('tab1')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-gray-900">Responsible AI in Healthcare, a Human-Centered Design</h1>
              <p className="text-gray-600">HCAI Prototype</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="flex gap-4 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('tab1')}
            className={`flex cursor-pointer items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'tab1'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Activity className="w-5 h-5" />
            <span>Diabetes Risk Prediction</span>
          </button>

          <button
            onClick={() => setActiveTab('tab2')}
            className={`flex cursor-pointer items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'tab2'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Shield className="w-5 h-5" />
            <span>Fairness & Bias Monitoring</span>
          </button>

          <button
            onClick={() => setActiveTab('tab3')}
            className={`flex cursor-pointer items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
              activeTab === 'tab3'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <Lock className="w-5 h-5" />
            <span>Privacy & Data Governance</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'tab1' && <PredictionInterface />}
        {activeTab === 'tab2' && <FairnessMonitor />}
        {activeTab === 'tab3' && <PrivacyControls />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            This prototype demonstrates Human-Centered AI principles in Healthcare for the Responsible AI Module, UWL.
          </p>
        </div>
      </footer>
    </div>
  )
}
