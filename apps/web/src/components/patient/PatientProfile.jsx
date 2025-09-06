import { User } from "lucide-react";

export default function PatientProfile({
  patientData,
  onPatientDataChange,
  onSubmit,
  darkMode,
}) {
  return (
    <div
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 mb-8 border transition-colors duration-300`}
    >
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <User className="h-5 w-5 mr-2 text-blue-600" />
        Create Patient Profile
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          value={patientData.name}
          onChange={(e) => onPatientDataChange("name", e.target.value)}
          className={`px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
          placeholder="Patient Name"
        />
        <input
          type="number"
          value={patientData.age}
          onChange={(e) => onPatientDataChange("age", e.target.value)}
          className={`px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
          placeholder="Age"
        />
        <select
          value={patientData.gender}
          onChange={(e) => onPatientDataChange("gender", e.target.value)}
          className={`px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="mt-4">
        <input
          type="email"
          value={patientData.email}
          onChange={(e) => onPatientDataChange("email", e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300"}`}
          placeholder="Email (optional)"
        />
      </div>
      <button
        onClick={onSubmit}
        disabled={!patientData.name}
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Create Profile
      </button>
    </div>
  );
}
