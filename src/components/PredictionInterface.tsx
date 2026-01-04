import { useState } from 'react';
import { Activity, AlertCircle, CheckCircle, TrendingUp, User, Edit3, ThumbsUp, ThumbsDown, MessageSquare, Eye, EyeOff } from 'lucide-react';
import { AILabel } from './AILabel';

interface PatientData {
  id: string;
  age: number;
  gender: string;
  ethnicity: string;
  chronicConditions: string[];
  recentHospitalizations: number;
  medications: number;
}

const mockPatient: PatientData = {
  id: 'PT-2024-1847',
  age: 67,
  gender: 'Female',
  ethnicity: 'Hispanic/Latino',
  chronicConditions: ['Type 2 Diabetes', 'Hypertension', 'Osteoarthritis'],
  recentHospitalizations: 2,
  medications: 5
};

interface FeatureContribution {
  feature: string;
  impact: number;
  description: string;
}

const featureContributions: FeatureContribution[] = [
  { feature: 'Recent Hospitalizations', impact: 35, description: '2 hospitalizations in past 6 months' },
  { feature: 'Age', impact: 25, description: 'Age 67 increases risk' },
  { feature: 'Chronic Conditions', impact: 20, description: '3 chronic conditions present' },
  { feature: 'Medication Count', impact: 15, description: '5 active medications' },
  { feature: 'Social Determinants', impact: 5, description: 'Limited healthcare access indicators' }
];

export function PredictionInterface() {
  const [aiPrediction, setAiPrediction] = useState(72);
  const [clinicianOverride, setClinicianOverride] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(true);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<'agree' | 'disagree' | null>(null);
  const [feedbackNote, setFeedbackNote] = useState('');
  const [confidenceDetails, setConfidenceDetails] = useState(false);

  const finalPrediction = clinicianOverride ?? aiPrediction;
  const hasOverride = clinicianOverride !== null;

  const handleOverrideChange = (value: string) => {
    const numValue = parseInt(value);
    if (numValue >= 0 && numValue <= 100) {
      setClinicianOverride(numValue);
    }
  };

  const resetOverride = () => {
    setClinicianOverride(null);
  };

  const handleFeedbackSubmit = () => {
    if (selectedFeedback) {
      setFeedbackSubmitted(true);
      setTimeout(() => {
        setFeedbackSubmitted(false);
        setSelectedFeedback(null);
        setFeedbackNote('');
      }, 3000);
    }
  };

  const getRiskLevel = (score: number) => {
    if (score >= 70) return { level: 'High', color: 'red', bgColor: 'bg-red-100', textColor: 'text-red-700', borderColor: 'border-red-300' };
    if (score >= 40) return { level: 'Moderate', color: 'orange', bgColor: 'bg-orange-100', textColor: 'text-orange-700', borderColor: 'border-orange-300' };
    return { level: 'Low', color: 'green', bgColor: 'bg-green-100', textColor: 'text-green-700', borderColor: 'border-green-300' };
  };

  const risk = getRiskLevel(finalPrediction);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      {/* AI Disclosure Banner */}
      <div className="mb-6">
        <AILabel 
          variant="banner" 
          customText="This system uses artificial intelligence to assist clinical decision-making. All predictions should be verified by healthcare professionals." 
        />
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Activity className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-gray-900">Diabetes Risk Prediction</h2>
            <p className="text-gray-600">AI-Assisted Clinical Decision Support</p>
          </div>
        </div>
        <AILabel variant="badge" size="md" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Patient Info & Prediction */}
        <div className="space-y-6">
          {/* Patient Information */}
          <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-gray-600" />
              <h3 className="text-gray-900">Patient Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-gray-600">ID</p>
                <p className="text-gray-900">{mockPatient.id}</p>
              </div>
              <div>
                <p className="text-gray-600">Age</p>
                <p className="text-gray-900">{mockPatient.age} years</p>
              </div>
              <div>
                <p className="text-gray-600">Gender</p>
                <p className="text-gray-900">{mockPatient.gender}</p>
              </div>
              <div>
                <p className="text-gray-600">Ethnicity</p>
                <p className="text-gray-900">{mockPatient.ethnicity}</p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-gray-600 mb-2">Chronic Conditions</p>
              <div className="flex flex-wrap gap-2">
                {mockPatient.chronicConditions.map((condition, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                    {condition}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Prediction */}
          <div className={`border-2 ${risk.borderColor} rounded-lg p-6 ${risk.bgColor}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-gray-900">AI Prediction</h3>
                <AILabel variant="inline" size="sm" showTooltip={false} />
              </div>
              <button
                onClick={() => setConfidenceDetails(!confidenceDetails)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                {confidenceDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{confidenceDetails ? 'Hide' : 'Show'} Details</span>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className={`text-5xl ${risk.textColor}`}>{aiPrediction}%</div>
                  <div>
                    <div className={`px-3 py-1 rounded-full ${risk.bgColor} border ${risk.borderColor}`}>
                      <span className={risk.textColor}>{risk.level} Risk</span>
                    </div>
                    <p className="text-gray-600 mt-1">Diabetes readmission</p>
                  </div>
                </div>
              </div>
              <TrendingUp className={`w-12 h-12 ${risk.textColor}`} />
            </div>
            
            {confidenceDetails && (
              <div className="mt-4 pt-4 border-t border-gray-300">
                <p className="text-gray-700 mb-2">Model Confidence: <span className="text-gray-900">82%</span></p>
                <p className="text-gray-700">
                  <span className="text-gray-900">Note:</span> This patient's demographic profile is well-represented 
                  in the training data (n=1,847 similar cases). Confidence is high.
                </p>
                <div className="mt-3 bg-white/50 p-3 rounded border border-gray-300">
                  <p className="text-gray-700">
                    <span className="text-gray-900">Calibration check:</span> For patients with this risk score, 
                    historical readmission rate is 69-75% (within expected range).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Clinician Override */}
          <div className="border-2 border-purple-300 rounded-lg p-6 bg-purple-50">
            <div className="flex items-center gap-2 mb-4">
              <Edit3 className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Clinician Override</h3>
            </div>
            <p className="text-gray-700 mb-4">
              You can adjust the risk score based on clinical judgment and factors not captured by the model.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="text-gray-700 mb-2 block">Adjusted Risk Score (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={clinicianOverride ?? ''}
                  onChange={(e) => handleOverrideChange(e.target.value)}
                  placeholder={`AI suggests ${aiPrediction}%`}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              {hasOverride && (
                <button
                  onClick={resetOverride}
                  className="mt-7 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
            {hasOverride && (
              <div className="mt-4 p-3 bg-purple-100 border border-purple-300 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="text-gray-900">Override Active</p>
                    <p className="text-gray-700">
                      You've adjusted the risk from {aiPrediction}% to {clinicianOverride}%. 
                      This override will be logged and can be reviewed for model improvement.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Explanation & Feedback */}
        <div className="space-y-6">
          {/* Explanation */}
          <div className="border border-gray-200 rounded-lg p-6 bg-gradient-to-br from-blue-50 to-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Why This Prediction?</h3>
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                {showExplanation ? 'Hide' : 'Show'}
              </button>
            </div>
            
            {showExplanation && (
              <>
                <p className="text-gray-700 mb-4">
                  The AI model analyzed 47 clinical and demographic features. Here are the top factors contributing 
                  to this prediction:
                </p>
                
                <div className="space-y-3">
                  {featureContributions.map((contribution, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-900">{contribution.feature}</span>
                        <span className="text-blue-600">+{contribution.impact}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${contribution.impact}%` }}
                        />
                      </div>
                      <p className="text-gray-600">{contribution.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-gray-900 mb-1">Important Context</p>
                      <p className="text-gray-700">
                        These feature contributions are calculated using SHAP (SHapley Additive exPlanations) values. 
                        They show how each feature pushes the prediction higher or lower from the baseline risk of 
                        28% for the general population.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-white border border-blue-200 rounded-lg">
                  <p className="text-gray-900 mb-2">Model Details</p>
                  <div className="space-y-1 text-gray-700">
                    <p>• Model: Gradient Boosting Classifier (XGBoost)</p>
                    <p>• Training data: 125,000 patient records (2020-2024)</p>
                    <p>• Overall accuracy: 87% | AUC-ROC: 0.91</p>
                    <p>• Last updated: November 2024</p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Feedback Loop */}
          <div className="border border-gray-200 rounded-lg p-6 bg-green-50">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-green-600" />
              <h3 className="text-gray-900">Provide Feedback</h3>
            </div>
            
            {!feedbackSubmitted ? (
              <>
                <p className="text-gray-700 mb-4">
                  Your feedback helps improve the model's accuracy and fairness for future predictions.
                </p>
                
                <div className="flex gap-3 mb-4">
                  <button
                    onClick={() => setSelectedFeedback('agree')}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                      selectedFeedback === 'agree'
                        ? 'bg-green-600 border-green-600 text-white'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-green-600'
                    }`}
                  >
                    <ThumbsUp className="w-5 h-5" />
                    <span>Agree with AI</span>
                  </button>
                  <button
                    onClick={() => setSelectedFeedback('disagree')}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                      selectedFeedback === 'disagree'
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-red-600'
                    }`}
                  >
                    <ThumbsDown className="w-5 h-5" />
                    <span>Disagree</span>
                  </button>
                </div>

                {selectedFeedback && (
                  <div className="space-y-3">
                    <textarea
                      value={feedbackNote}
                      onChange={(e) => setFeedbackNote(e.target.value)}
                      placeholder="Optional: Explain your reasoning or provide additional context..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                      rows={3}
                    />
                    <button
                      onClick={handleFeedbackSubmit}
                      className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Submit Feedback
                    </button>
                    <p className="text-gray-600">
                      This feedback will be used to retrain and improve the model. Patient outcomes will be tracked 
                      to validate predictions.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-green-300">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <div>
                  <p className="text-gray-900">Thank you for your feedback!</p>
                  <p className="text-gray-700">Your input helps improve healthcare AI for everyone.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}