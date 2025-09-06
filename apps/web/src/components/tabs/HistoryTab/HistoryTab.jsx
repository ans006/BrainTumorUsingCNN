import { Brain, History, Heart, Activity } from "lucide-react";

export default function HistoryTab({
  predictionHistory,
  healthAssessments,
  darkMode,
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Prediction History */}
      <div
        className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300`}
      >
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Brain className="h-5 w-5 mr-2 text-blue-600" />
          Tumor Detection History
        </h2>

        {predictionHistory.length > 0 ? (
          <div className="space-y-4">
            {predictionHistory.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`px-2 py-1 rounded text-xs ${
                      item.has_tumor
                        ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    }`}
                  >
                    {item.has_tumor ? "Tumor Detected" : "No Tumor"}
                  </div>
                  <span className="text-sm opacity-75">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-sm">
                  <p>
                    Confidence: {(item.confidence_score * 100).toFixed(1)}%
                  </p>
                  <p>
                    Risk Level:{" "}
                    <span className="capitalize">{item.risk_level}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <History className="h-12 w-12 mx-auto mb-2 opacity-25" />
            <p className="text-sm opacity-75">
              No prediction history yet
            </p>
          </div>
        )}
      </div>

      {/* Health Assessment History */}
      <div
        className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300`}
      >
        <h2 className="text-lg font-semibold mb-4 flex items-center">
          <Heart className="h-5 w-5 mr-2 text-red-500" />
          Health Assessment History
        </h2>

        {healthAssessments.length > 0 ? (
          <div className="space-y-4">
            {healthAssessments.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50 border-gray-200"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`px-2 py-1 rounded text-xs ${
                      item.risk_score < 40
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : item.risk_score < 70
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                    }`}
                  >
                    Risk Score: {item.risk_score}/100
                  </div>
                  <span className="text-sm opacity-75">
                    {new Date(item.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-sm">
                  <p>
                    Recommendations: {item.recommendations?.length || 0}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Activity className="h-12 w-12 mx-auto mb-2 opacity-25" />
            <p className="text-sm opacity-75">
              No health assessments yet
            </p>
            <p className="text-xs opacity-50 mt-1">
              Chat with the health assistant to generate insights
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
