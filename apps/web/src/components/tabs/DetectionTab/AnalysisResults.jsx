import {
  BarChart3,
  Brain,
  AlertTriangle,
  CheckCircle,
  Activity,
  Download,
} from "lucide-react";

export default function AnalysisResults({
  loading,
  prediction,
  currentPatient,
  onDownloadReport,
  darkMode,
}) {
  return (
    <div
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300 lg:col-span-2`}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
        Analysis Results
      </h2>

      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="opacity-75 mt-4">Analyzing MRI image...</p>
        </div>
      )}

      {prediction && !loading && (
        <div className="space-y-6">
          {/* Main Result */}
          <div
            className={`p-6 rounded-lg ${
              prediction.hasTumor
                ? "bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-800"
                : "bg-green-50 border border-green-200 dark:bg-green-900/20 dark:border-green-800"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                {prediction.hasTumor ? (
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                ) : (
                  <CheckCircle className="h-8 w-8 text-green-600" />
                )}
                <div>
                  <h3 className="text-xl font-bold">
                    {prediction.hasTumor
                      ? "Tumor Detected"
                      : "No Tumor Detected"}
                  </h3>
                  <p className="text-sm opacity-75">
                    Confidence: {(prediction.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              {prediction.riskLevel && (
                <div className="text-right">
                  <div className="text-sm opacity-75">Risk Level</div>
                  <div
                    className={`font-bold text-lg ${
                      prediction.riskLevel === "high"
                        ? "text-red-600"
                        : prediction.riskLevel === "medium"
                          ? "text-yellow-600"
                          : "text-green-600"
                    }`}
                  >
                    {prediction.riskLevel.toUpperCase()}
                  </div>
                </div>
              )}
            </div>

            <div
              className={`bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-center ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}
            >
              <Activity className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm opacity-75">
                Grad-CAM Heatmap Visualization
              </p>
              <p className="text-xs opacity-50 mt-1">
                Highlighting areas of concern
              </p>
            </div>
          </div>

          {/* Confidence Breakdown & Feature Analysis */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Tumor Probability</span>
                <span>
                  {(prediction.tumorProbability * 100).toFixed(1)}%
                </span>
              </div>
              <div className={`w-full rounded-full h-3 ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}>
                <div
                  className="bg-red-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${prediction.tumorProbability * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Normal Probability</span>
                <span>
                  {((1 - prediction.tumorProbability) * 100).toFixed(1)}%
                </span>
              </div>
              <div className={`w-full rounded-full h-3 ${darkMode ? "bg-gray-700" : "bg-gray-200"}`}>
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(1 - prediction.tumorProbability) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          {prediction.features && (
            <div>
              <h4 className="font-medium mb-3">Feature Analysis</h4>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {Object.entries(prediction.features).map(([feature, score]) => (
                    <div key={feature} className={`p-3 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                      <div className="text-sm font-medium capitalize">{feature}</div>
                      <div className="text-lg font-bold text-blue-600">{(score * 100).toFixed(0)}%</div>
                    </div>
                ))}
              </div>
            </div>
          )}

          {prediction.recommendations && (
            <div>
              <h4 className="font-medium mb-3">Clinical Recommendations</h4>
              <ul className="space-y-2">
                {prediction.recommendations.slice(0, 4).map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={onDownloadReport}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Download className="h-5 w-5" />
            <span>Download Comprehensive Report</span>
          </button>
        </div>
      )}

      {!prediction && !loading && (
        <div className="text-center py-12">
          <Brain className="h-16 w-16 mx-auto mb-4 opacity-25" />
          <p className="opacity-75">
            Upload an MRI image to begin analysis
          </p>
          {!currentPatient && (
            <p className="text-sm opacity-50 mt-2">
              Create a patient profile first
            </p>
          )}
        </div>
      )}
    </div>
  );
}
