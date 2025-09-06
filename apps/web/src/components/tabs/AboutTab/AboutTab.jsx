export default function AboutTab({ darkMode }) {
  return (
    <div
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-8 border transition-colors duration-300`}
    >
      <h2 className="text-3xl font-bold mb-6">
        About Brain Health Analytics
      </h2>

      <div className="prose max-w-none dark:prose-invert">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">
              AI in Healthcare
            </h3>
            <p className="opacity-90 mb-4">
              Our comprehensive brain health platform combines advanced AI
              with personalized health insights to provide a holistic
              approach to brain health monitoring and wellness guidance.
            </p>
            <p className="opacity-90">
              The system integrates CNN-based tumor detection with
              lifestyle analysis and personalized recommendations,
              creating a complete health management solution.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Key Features</h3>
            <ul className="list-disc list-inside opacity-90 space-y-2">
              <li>CNN-based brain tumor detection from MRI scans</li>
              <li>AI-powered health chatbot for lifestyle guidance</li>
              <li>Comprehensive health analytics dashboard</li>
              <li>Personalized risk assessment and recommendations</li>
              <li>Historical tracking and trend analysis</li>
              <li>Professional medical reporting</li>
            </ul>
          </div>
        </div>

        <div
          className={`border rounded-lg p-6 mb-8 ${darkMode ? "bg-yellow-900/20 border-yellow-700" : "bg-yellow-50 border-yellow-200"}`}
        >
          <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
            ⚠️ Important Medical Disclaimer
          </h4>
          <p className="text-yellow-700 dark:text-yellow-300">
            This platform is designed for educational and research
            purposes only. All AI-generated insights and recommendations
            are for general guidance and should not replace professional
            medical consultation. Always consult qualified healthcare
            professionals for medical decisions and diagnosis.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Technology Stack</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium mb-2">AI & Machine Learning</h4>
              <ul className="text-sm opacity-75 space-y-1">
                <li>• Convolutional Neural Networks (CNN)</li>
                <li>• Natural Language Processing</li>
                <li>• Predictive Analytics</li>
                <li>• Computer Vision</li>
                <li>• Risk Assessment Algorithms</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Frontend Technologies</h4>
              <ul className="text-sm opacity-75 space-y-1">
                <li>• React.js with Hooks</li>
                <li>• Tailwind CSS</li>
                <li>• Recharts for Data Visualization</li>
                <li>• Responsive Design</li>
                <li>• Dark/Light Mode Support</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Backend & Database</h4>
              <ul className="text-sm opacity-75 space-y-1">
                <li>• Node.js REST APIs</li>
                <li>• PostgreSQL Database</li>
                <li>• Real-time Chat Integration</li>
                <li>• File Upload & Processing</li>
                <li>• PDF Report Generation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
