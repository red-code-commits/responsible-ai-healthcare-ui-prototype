import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Shield, AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react'
import { AILabel } from './AILabel'

const demographicPerformance = [
  { group: 'White', accuracy: 89, fpr: 8, fnr: 14, sampleSize: 45200 },
  { group: 'Black', accuracy: 82, fpr: 12, fnr: 22, sampleSize: 18500 },
  { group: 'Hispanic', accuracy: 84, fpr: 11, fnr: 19, sampleSize: 22100 },
  { group: 'Asian', accuracy: 87, fpr: 9, fnr: 16, sampleSize: 12800 },
  { group: 'Other', accuracy: 79, fpr: 15, fnr: 25, sampleSize: 6400 }
]

const genderPerformance = [
  { group: 'Male', accuracy: 88, fpr: 9, fnr: 15 },
  { group: 'Female', accuracy: 85, fpr: 11, fnr: 18 }
]

const agePerformance = [
  { group: '18-30', accuracy: 86, fpr: 10, fnr: 17 },
  { group: '31-50', accuracy: 88, fpr: 9, fnr: 14 },
  { group: '51-70', accuracy: 87, fpr: 10, fnr: 15 },
  { group: '71+', accuracy: 83, fpr: 12, fnr: 20 }
]

type MetricType = 'accuracy' | 'fpr' | 'fnr'

export function FairnessMonitor() {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('accuracy')
  const [selectedDemographic, setSelectedDemographic] = useState<'race' | 'gender' | 'age'>('race')

  const getChartData = () => {
    switch (selectedDemographic) {
      case 'race':
        return demographicPerformance
      case 'gender':
        return genderPerformance
      case 'age':
        return agePerformance
      default:
        return demographicPerformance
    }
  }

  const getMetricLabel = (metric: MetricType) => {
    switch (metric) {
      case 'accuracy':
        return 'Accuracy (%)'
      case 'fpr':
        return 'False Positive Rate (%)'
      case 'fnr':
        return 'False Negative Rate (%)'
    }
  }

  const getMetricColor = (metric: MetricType) => {
    switch (metric) {
      case 'accuracy':
        return '#3b82f6' // blue
      case 'fpr':
        return '#f59e0b' // orange
      case 'fnr':
        return '#ef4444' // red
    }
  }

  const calculateDisparity = () => {
    const data = getChartData()
    const values = data.map((d) => d[selectedMetric])
    const max = Math.max(...values)
    const min = Math.min(...values)
    const disparity = max - min

    return {
      disparity: disparity.toFixed(1),
      maxGroup: data.find((d) => d[selectedMetric] === max)?.group || '',
      minGroup: data.find((d) => d[selectedMetric] === min)?.group || ''
    }
  }

  const disparityInfo = calculateDisparity()
  const isHighDisparity = parseFloat(disparityInfo.disparity) > 8

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Shield className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-gray-900">Fairness & Bias Monitoring</h2>
            <p className="text-gray-600">Real-time model performance across demographic groups</p>
          </div>
        </div>
        <AILabel variant="badge" size="md" customText="AI Analytics" />
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="text-gray-700 mb-2 block">Demographic Dimension</label>
          <select
            value={selectedDemographic}
            onChange={(e) => setSelectedDemographic(e.target.value as 'race' | 'gender' | 'age')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="race">Race/Ethnicity</option>
            <option value="gender">Gender</option>
            <option value="age">Age Group</option>
          </select>
        </div>
        <div>
          <label className="text-gray-700 mb-2 block">Performance Metric</label>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value as MetricType)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="accuracy">Accuracy</option>
            <option value="fpr">False Positive Rate</option>
            <option value="fnr">False Negative Rate</option>
          </select>
        </div>
      </div>

      {/* Disparity Alert */}
      <div
        className={`p-4 rounded-lg border-2 mb-6 ${
          isHighDisparity ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'
        }`}
      >
        <div className="flex items-start gap-3">
          {isHighDisparity ? (
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
          ) : (
            <Shield className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <p className={`${isHighDisparity ? 'text-red-900' : 'text-green-900'} mb-1`}>
              {isHighDisparity
                ? 'Fairness Alert: Significant Disparity Detected'
                : 'Fairness Check: Within Acceptable Range'}
            </p>
            <p className={isHighDisparity ? 'text-red-700' : 'text-green-700'}>
              {getMetricLabel(selectedMetric)} varies by{' '}
              <span className="font-bold">{disparityInfo.disparity} percentage points</span> between{' '}
              {disparityInfo.maxGroup} (best) and {disparityInfo.minGroup} (worst) groups.
            </p>
            {isHighDisparity && (
              <p className="text-red-700 mt-2">
                <span className="text-red-900">Action Required:</span> This disparity exceeds the 8-point threshold.
                Consider model retraining with balanced data or implementing group-specific calibration.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h3 className="text-gray-900 mb-4">
          {getMetricLabel(selectedMetric)} by{' '}
          {selectedDemographic === 'race'
            ? 'Race/Ethnicity'
            : selectedDemographic === 'gender'
            ? 'Gender'
            : 'Age Group'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={getChartData()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="group" />
            <YAxis domain={selectedMetric === 'accuracy' ? [70, 100] : [0, 30]} />
            <Tooltip />
            <Legend />
            <Bar dataKey={selectedMetric} fill={getMetricColor(selectedMetric)} name={getMetricLabel(selectedMetric)} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Metrics Table */}
      {selectedDemographic === 'race' && (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-gray-900">Demographic Group</th>
                <th className="px-4 py-3 text-center text-gray-900">Sample Size</th>
                <th className="px-4 py-3 text-center text-gray-900">Accuracy</th>
                <th className="px-4 py-3 text-center text-gray-900">False Positive Rate</th>
                <th className="px-4 py-3 text-center text-gray-900">False Negative Rate</th>
              </tr>
            </thead>
            <tbody>
              {demographicPerformance.map((demo, idx) => (
                <tr key={idx} className="border-t border-gray-200">
                  <td className="px-4 py-3 text-gray-900">{demo.group}</td>
                  <td className="px-4 py-3 text-center text-gray-700">{demo.sampleSize.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        demo.accuracy >= 87
                          ? 'text-green-700'
                          : demo.accuracy >= 82
                          ? 'text-orange-700'
                          : 'text-red-700'
                      }`}
                    >
                      {demo.accuracy}%
                      {demo.accuracy >= 87 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`${
                        demo.fpr <= 9 ? 'text-green-700' : demo.fpr <= 12 ? 'text-orange-700' : 'text-red-700'
                      }`}
                    >
                      {demo.fpr}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`${
                        demo.fnr <= 16 ? 'text-green-700' : demo.fnr <= 20 ? 'text-orange-700' : 'text-red-700'
                      }`}
                    >
                      {demo.fnr}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  )
}
