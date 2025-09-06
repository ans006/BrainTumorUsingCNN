import { MessageCircle } from "lucide-react";

export default function ChatInterface({
  messages,
  streamingMessage,
  loading,
  input,
  onInputChange,
  onSubmit,
  currentPatient,
  darkMode,
}) {
  return (
    <div
      className={`lg:col-span-3 ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg border transition-colors duration-300`}
    >
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold flex items-center">
          <MessageCircle className="h-5 w-5 mr-2 text-blue-600" />
          Health & Lifestyle Assistant
        </h2>
        <p className="text-sm opacity-75 mt-1">
          Get personalized health insights and lifestyle recommendations
        </p>
      </div>

      <div className="h-96 overflow-y-auto p-6 space-y-4">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : darkMode
                    ? "bg-gray-700 text-white"
                    : "bg-gray-100 text-gray-900"
              }`}
            >
              <p className="text-sm">{message.content}</p>
            </div>
          </div>
        ))}
        {streamingMessage && (
          <div className="flex justify-start">
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-gray-900"}`}>
              <p className="text-sm">{streamingMessage}</p>
            </div>
          </div>
        )}
        {loading && !streamingMessage && (
          <div className="flex justify-start">
            <div className={`px-4 py-2 rounded-lg ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && onSubmit()}
            className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
            placeholder="Ask about your lifestyle, diet, sleep, exercise..."
            disabled={!currentPatient || loading}
          />
          <button
            onClick={onSubmit}
            disabled={!input.trim() || !currentPatient || loading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
        </div>
        {!currentPatient && (
          <p className="text-xs opacity-50 mt-2">
            Create a patient profile to start chatting
          </p>
        )}
      </div>
    </div>
  );
}
