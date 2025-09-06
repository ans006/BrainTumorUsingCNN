import { Heart, MessageCircle } from "lucide-react";

export default function HealthInsightsPanel({
  chatMessages,
  onGenerateInsights,
  healthInsights,
  darkMode,
}) {
  return (
    <div
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300`}
    >
      <h3 className="font-semibold mb-4 flex items-center">
        <Heart className="h-5 w-5 mr-2 text-red-500" />
        Health Insights
      </h3>

      {chatMessages.length > 2 && (
        <div className="space-y-4">
          <button
            onClick={onGenerateInsights}
            className="w-full bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors text-sm"
          >
            Generate Insights
          </button>

          {healthInsights && (
            <>
              <div className="text-center">
                <div className="text-sm opacity-75 mb-1">
                  Health Risk Score
                </div>
                <div
                  className={`text-2xl font-bold ${
                    healthInsights.riskScore < 40
                      ? "text-green-600"
                      : healthInsights.riskScore < 70
                        ? "text-yellow-600"
                        : "text-red-600"
                  }`}
                >
                  {healthInsights.riskScore}/100
                </div>
              </div>

              <div>
                <div className="text-sm font-medium mb-2">
                  Lifestyle Factors
                </div>
                <div className="space-y-2">
                  {healthInsights.lifestyleFactors.map(
                    (factor, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm">{factor.factor}</span>
                        <div
                          className={`px-2 py-1 rounded text-xs ${
                            factor.status === "excellent"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : factor.status === "good"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                : factor.status === "fair"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {factor.status}
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {chatMessages.length <= 2 && (
        <div className="text-center py-8">
          <MessageCircle className="h-12 w-12 mx-auto mb-2 opacity-25" />
          <p className="text-sm opacity-75">
            Chat about your lifestyle to get health insights
          </p>
        </div>
      )}
    </div>
  );
}
