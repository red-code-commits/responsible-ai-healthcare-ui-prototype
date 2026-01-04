import { useState } from 'react';
import { Lock, Eye, EyeOff, Database, Shield, FileText, Download, Trash2, CheckCircle } from 'lucide-react';

interface DataElement {
  id: string;
  name: string;
  category: string;
  included: boolean;
  sensitivity: 'low' | 'medium' | 'high';
}

const initialDataElements: DataElement[] = [
  { id: '1', name: 'Age', category: 'Demographics', included: true, sensitivity: 'low' },
  { id: '2', name: 'Gender', category: 'Demographics', included: true, sensitivity: 'low' },
  { id: '3', name: 'Race/Ethnicity', category: 'Demographics', included: true, sensitivity: 'medium' },
  { id: '4', name: 'Zip Code', category: 'Demographics', included: true, sensitivity: 'medium' },
  { id: '5', name: 'Chronic Conditions', category: 'Clinical', included: true, sensitivity: 'high' },
  { id: '6', name: 'Medications', category: 'Clinical', included: true, sensitivity: 'high' },
  { id: '7', name: 'Lab Results', category: 'Clinical', included: true, sensitivity: 'high' },
  { id: '8', name: 'Social History', category: 'Social', included: true, sensitivity: 'high' },
  { id: '9', name: 'Insurance Type', category: 'Administrative', included: true, sensitivity: 'medium' },
  { id: '10', name: 'Income Level', category: 'Social', included: false, sensitivity: 'high' }
];

export function PrivacyControls() {
  const [dataElements, setDataElements] = useState(initialDataElements);
  const [anonymizationLevel, setAnonymizationLevel] = useState<'identified' | 'pseudonymized' | 'anonymized'>('pseudonymized');
  const [dataRetention, setDataRetention] = useState('2-years');
  const [consentGiven, setConsentGiven] = useState(true);
  const [showAuditLog, setShowAuditLog] = useState(false);

  const toggleDataElement = (id: string) => {
    setDataElements(prev =>
      prev.map(el => el.id === id ? { ...el, included: !el.included } : el)
    );
  };

  const getSensitivityColor = (sensitivity: string) => {
    switch (sensitivity) {
      case 'low':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'high':
        return 'bg-red-100 text-red-700 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const includedCount = dataElements.filter(el => el.included).length;
  const highSensitivityCount = dataElements.filter(el => el.included && el.sensitivity === 'high').length;

  const auditLogEntries = [
    { timestamp: '2024-12-04 09:23:15', action: 'Data access', user: 'Dr. Sarah Chen', details: 'Viewed prediction for PT-2024-1847' },
    { timestamp: '2024-12-04 09:20:42', action: 'Model query', user: 'System', details: 'Prediction generated for PT-2024-1847' },
    { timestamp: '2024-12-04 09:18:30', action: 'Consent verified', user: 'System', details: 'Patient consent confirmed for AI analysis' },
    { timestamp: '2024-12-03 14:55:12', action: 'Data export', user: 'Dr. Sarah Chen', details: 'Exported anonymized cohort data (n=150)' },
    { timestamp: '2024-12-03 10:12:05', action: 'Privacy settings updated', user: 'Admin', details: 'Changed retention policy to 2 years' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-green-100 rounded-lg">
          <Lock className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h2 className="text-gray-900">Privacy & Data Governance</h2>
          <p className="text-gray-600">Control what data is used and how it's protected</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Data Controls */}
        <div className="space-y-6">
          {/* Patient Consent */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                <h3 className="text-gray-900">Patient Consent</h3>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm border ${
                consentGiven 
                  ? 'bg-green-100 text-green-700 border-green-300' 
                  : 'bg-red-100 text-red-700 border-red-300'
              }`}>
                {consentGiven ? 'Active' : 'Not Given'}
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              Patient has {consentGiven ? 'consented' : 'not consented'} to AI-assisted analysis of their medical records.
            </p>
            <button
              onClick={() => setConsentGiven(!consentGiven)}
              className={`w-full px-4 py-2 rounded-lg border-2 transition-colors ${
                consentGiven
                  ? 'bg-red-50 border-red-300 text-red-700 hover:bg-red-100'
                  : 'bg-green-50 border-green-300 text-green-700 hover:bg-green-100'
              }`}
            >
              {consentGiven ? 'Revoke Consent' : 'Grant Consent'}
            </button>
            {!consentGiven && (
              <p className="text-red-700 mt-3 p-3 bg-red-50 rounded border border-red-200">
                AI predictions are disabled without patient consent. Only standard clinical protocols apply.
              </p>
            )}
          </div>

          {/* Anonymization Level */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-4">
              <EyeOff className="w-5 h-5 text-blue-600" />
              <h3 className="text-gray-900">Data Anonymization Level</h3>
            </div>
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="anonymization"
                  value="identified"
                  checked={anonymizationLevel === 'identified'}
                  onChange={(e) => setAnonymizationLevel(e.target.value as any)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="text-gray-900">Identified</p>
                  <p className="text-gray-600">Full patient identifiers retained (for direct clinical use)</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="anonymization"
                  value="pseudonymized"
                  checked={anonymizationLevel === 'pseudonymized'}
                  onChange={(e) => setAnonymizationLevel(e.target.value as any)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="text-gray-900">Pseudonymized (Recommended)</p>
                  <p className="text-gray-600">Identifiers replaced with codes, reversible with key</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                <input
                  type="radio"
                  name="anonymization"
                  value="anonymized"
                  checked={anonymizationLevel === 'anonymized'}
                  onChange={(e) => setAnonymizationLevel(e.target.value as any)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="text-gray-900">Anonymized</p>
                  <p className="text-gray-600">All identifiers permanently removed (for research only)</p>
                </div>
              </label>
            </div>
          </div>

          {/* Data Retention */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Data Retention Policy</h3>
            </div>
            <label className="text-gray-700 mb-2 block">Automatically delete data after:</label>
            <select
              value={dataRetention}
              onChange={(e) => setDataRetention(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="6-months">6 months</option>
              <option value="1-year">1 year</option>
              <option value="2-years">2 years (Default)</option>
              <option value="5-years">5 years</option>
              <option value="indefinite">Indefinite (Requires justification)</option>
            </select>
            <p className="text-gray-600 mt-3">
              Complies with HIPAA minimum necessary standard. Predictions and audit logs are retained separately.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
            <h3 className="text-gray-900 mb-4">Patient Rights</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText className="w-4 h-4 text-gray-600" />
                <span className="text-gray-700">Export My Data (GDPR/HIPAA Request)</span>
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4 text-gray-600" />
                <span className="text-gray-700">Download Prediction History</span>
              </button>
              <button className="w-full flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors">
                <Trash2 className="w-4 h-4" />
                <span>Request Data Deletion (Right to be Forgotten)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Data Elements & Audit Log */}
        <div className="space-y-6">
          {/* Data Elements Selection */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Data Elements Used in Prediction</h3>
              <div className="text-gray-600">
                {includedCount} / {dataElements.length} selected
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              Choose which data elements the AI can use. Excluding sensitive data may reduce prediction accuracy.
            </p>
            
            {highSensitivityCount > 0 && (
              <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-2">
                <Eye className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <p className="text-orange-700">
                  {highSensitivityCount} high-sensitivity data element{highSensitivityCount !== 1 ? 's' : ''} currently in use. 
                  Review carefully.
                </p>
              </div>
            )}

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {dataElements.map((element) => (
                <div
                  key={element.id}
                  className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${
                    element.included ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <input
                      type="checkbox"
                      checked={element.included}
                      onChange={() => toggleDataElement(element.id)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex-1">
                      <p className="text-gray-900">{element.name}</p>
                      <p className="text-gray-600">{element.category}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-sm border ${getSensitivityColor(element.sensitivity)}`}>
                    {element.sensitivity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Log */}
          <div className="border border-gray-200 rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-600" />
                <h3 className="text-gray-900">Audit Log</h3>
              </div>
              <button
                onClick={() => setShowAuditLog(!showAuditLog)}
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                {showAuditLog ? 'Hide' : 'Show'} Log
              </button>
            </div>
            
            {showAuditLog ? (
              <>
                <p className="text-gray-700 mb-4">
                  All access to patient data and AI predictions is logged for transparency and accountability.
                </p>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {auditLogEntries.map((entry, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-gray-900">{entry.action}</span>
                        <span className="text-gray-600">{entry.timestamp}</span>
                      </div>
                      <p className="text-gray-700 mb-1">User: {entry.user}</p>
                      <p className="text-gray-600">{entry.details}</p>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  <span>Export Full Audit Log</span>
                </button>
              </>
            ) : (
              <p className="text-gray-600">
                Click "Show Log" to view recent access history and system actions.
              </p>
            )}
          </div>

          {/* Compliance Status */}
          <div className="border-2 border-green-300 rounded-lg p-5 bg-green-50">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h3 className="text-gray-900">Compliance Status</h3>
            </div>
            <div className="space-y-2 text-gray-700">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span><span className="text-gray-900">HIPAA:</span> Compliant - PHI properly secured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span><span className="text-gray-900">GDPR:</span> Compliant - Data subject rights enabled</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span><span className="text-gray-900">21st Century Cures Act:</span> Interoperability enabled</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span><span className="text-gray-900">FDA AI/ML Guidance:</span> Monitoring protocols active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
