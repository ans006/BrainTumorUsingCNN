import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadialBarChart,
  RadialBar,
} from "recharts";
import { Shield } from "lucide-react";

const trainingData = [
  { epoch: 1, trainAcc: 0.65, valAcc: 0.62 },
  { epoch: 2, trainAcc: 0.72, valAcc: 0.69 },
  { epoch: 3, trainAcc: 0.78, valAcc: 0.74 },
  { epoch: 4, trainAcc: 0.83, valAcc: 0.79 },
  { epoch: 5, trainAcc: 0.87, valAcc: 0.82 },
  { epoch: 6, trainAcc: 0.9, valAcc: 0.85 },
  { epoch: 7, trainAcc: 0.92, valAcc: 0.88 },
  { epoch: 8, trainAcc: 0.94, valAcc: 0.9 },
  { epoch: 9, trainAcc: 0.95, valAcc: 0.91 },
  { epoch: 10, trainAcc: 0.96, valAcc: 0.92 },
];

export default function AnalyticsTab({ healthInsights, darkMode }) {
  return (
    <div className="space-y-8">
      {/* Model Performance */}
      <div
        className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300`}
      >
        <h2 className="text-2xl font-bold mb-6">
          Model Performance Analytics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 dark:text-blue-200">
              Training Accuracy
            </h3>
            <p className="text-2xl font-bold text-blue-600">94.2%</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <h3 className="font-semibold text-green-900 dark:text-green-200">
              Validation Accuracy
            </h3>
            <p className="text-2xl font-bold text-green-600">91.8%</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
            <h3 className="font-semibold text-purple-900 dark:text-purple-200">
              Precision
            </h3>
            <p className="text-2xl font-bold text-purple-600">89.5%</p>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
            <h3 className="font-semibold text-orange-900 dark:text-orange-200">
              F1-Score
            </h3>
            <p className="text-2xl font-bold text-orange-600">90.1%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div
            className={`p-6 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}
          >
            <h3 className="text-lg font-semibold mb-4">Training Progress</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trainingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="epoch" />
                <YAxis domain={[0.5, 1]} />
                <Tooltip
                  formatter={(value) => `${(value * 100).toFixed(1)}%`}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="trainAcc"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  name="Training"
                />
                <Line
                  type="monotone"
                  dataKey="valAcc"
                  stroke="#10B981"
                  strokeWidth={2}
                  name="Validation"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {healthInsights && (
            <div
              className={`p-6 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}
            >
              <h3 className="text-lg font-semibold mb-4">
                Patient Health Factors
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={healthInsights.lifestyleFactors}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="factor" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar
                    dataKey="score"
                    fill="#3B82F6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Health Analytics Dashboard */}
      {healthInsights && (
        <div
          className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300`}
        >
          <h2 className="text-2xl font-bold mb-6">
            Health Analytics Dashboard
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Risk Score Gauge */}
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-4">
                Overall Risk Score
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="90%"
                  startAngle={180}
                  endAngle={-180}
                  data={[{ value: healthInsights.riskScore }]}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    fill="#3B82F6"
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="text-2xl font-bold">
                {healthInsights.riskScore}/100
              </div>
            </div>

            {/* Lifestyle Breakdown */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Lifestyle Assessment
              </h3>
              <div className="space-y-3">
                {healthInsights.lifestyleFactors.map((factor, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm">{factor.factor}</span>
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-20 h-2 rounded-full ${darkMode ? "bg-gray-600" : "bg-gray-200"}`}
                      >
                        <div
                          className="h-2 rounded-full bg-blue-600"
                          style={{ width: `${factor.score}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-8">
                        {factor.score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Recommendations
              </h3>
              <div className="space-y-2">
                {healthInsights.recommendations
                  .slice(0, 4)
                  .map((rec, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-2"
                    >
                      <Shield className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{rec}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
