import { User } from "lucide-react";

export default function PatientInfoBar({
  patient,
  predictionHistory,
  healthAssessments,
  darkMode,
}) {
  if (!patient) return null;

  return (
    <div
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-lg shadow p-4 mb-6 flex items-center justify-between border transition-colors duration-300`}
    >
      <div className="flex items-center space-x-3">
        <div className="bg-blue-100 p-2 rounded-full">
          <User className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold">{patient.name}</h3>
          <p className="text-sm opacity-75">
            {patient.age && `${patient.age} years old`}
            {patient.gender && ` • ${patient.gender}`}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-4 text-sm">
        <div className="text-center">
          <div className="font-semibold">{predictionHistory.length}</div>
          <div className="opacity-75">Scans</div>
        </div>
        <div className="text-center">
          <div className="font-semibold">{healthAssessments.length}</div>
          <div className="opacity-75">Assessments</div>
        </div>
      </div>
    </div>
  );
}
