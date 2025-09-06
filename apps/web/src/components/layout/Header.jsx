import { Brain, Sun, Moon } from "lucide-react";

export default function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} shadow-lg border-b transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Brain Health Analytics</h1>
              <p className="text-sm opacity-75">
                AI-Powered Medical Diagnosis & Health Insights
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={onToggleDarkMode}
              className={`p-2 rounded-lg transition-colors ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
            >
              {darkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            <div className="text-right">
              <p className="text-sm opacity-75">Developed by</p>
              <p className="font-semibold">Arpita N Sheelvanth</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
