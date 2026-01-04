import { useState } from 'react';
import { PredictionInterface } from './PredictionInterface';
import { FairnessMonitor } from './FairnessMonitor';
import { PrivacyControls } from './PrivacyControls';
import { Info } from 'lucide-react';

export function PrototypeDemo() {
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="space-y-6">
      {/* Information Banner */}
      {showInfo && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 relative">
          <button
            onClick={() => setShowInfo(false)}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          >
            ×
          </button>
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-gray-900 mb-2">Human-Centered AI Prototype</h3>
              <p className="text-gray-700 mb-3">
                This prototype demonstrates key HCAI principles in a healthcare prediction context.
              </p>
              <ul className="space-y-1 text-gray-700">
                <li>• <span className="text-gray-900">Transparency</span> is achieved through clear explanations of AI predictions</li>
                <li>• <span className="text-gray-900">Explainability</span> shows which factors influenced the decision</li>
                <li>• <span className="text-gray-900">Control</span> allows clinicians to override and adjust predictions</li>
                <li>• <span className="text-gray-900">Feedback loops</span> enable continuous improvement from user input</li>
                <li>• <span className="text-gray-900">Trust & Ethics</span> are built through bias monitoring and privacy controls</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Prediction Interface */}
      <PredictionInterface />

      {/* Fairness Monitoring */}
      <FairnessMonitor />

      {/* Privacy Controls */}
      <PrivacyControls />
    </div>
  );
}
