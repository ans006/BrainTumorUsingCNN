import { Brain, MessageCircle, BarChart3, History, Info } from "lucide-react";

const TABS = [
  { id: "detection", label: "Detection", icon: Brain },
  { id: "chat", label: "Health Chat", icon: MessageCircle },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "history", label: "History", icon: History },
  { id: "about", label: "About", icon: Info },
];

export default function NavigationBar({ activeTab, onTabChange, darkMode }) {
  return (
    <nav
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} border-b transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === id
                  ? "border-blue-500 text-blue-600"
                  : `border-transparent opacity-75 hover:opacity-100 ${darkMode ? "hover:border-gray-600" : "hover:border-gray-300"}`
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
