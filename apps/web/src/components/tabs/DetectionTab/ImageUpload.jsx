import { Upload, FileImage } from "lucide-react";

export default function ImageUpload({
  onImageUpload,
  selectedImage,
  currentPatient,
  darkMode,
  handleDrop,
  handleDragOver,
}) {
  return (
    <div
      className={`${darkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} rounded-xl shadow-lg p-6 border transition-colors duration-300`}
    >
      <h2 className="text-lg font-semibold mb-4 flex items-center">
        <FileImage className="h-5 w-5 mr-2 text-blue-600" />
        MRI Image Upload
      </h2>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer ${darkMode ? "border-gray-600 hover:border-blue-500" : "border-gray-300"}`}
      >
        <input
          type="file"
          accept="image/*"
          onChange={(e) => e.target.files[0] && onImageUpload(e.target.files[0])}
          className="hidden"
          id="file-upload"
          disabled={!currentPatient}
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload
            className={`h-12 w-12 mx-auto mb-4 ${darkMode ? "text-gray-400" : "text-gray-400"}`}
          />
          <p className="text-lg font-medium mb-2">
            Drop MRI image here
          </p>
          <p className="text-sm opacity-75">or click to browse files</p>
          <p className="text-xs opacity-50 mt-2">
            Supports: JPG, PNG, DICOM
          </p>
        </label>
      </div>

      {selectedImage && (
        <div className="mt-4">
          <img
            src={URL.createObjectURL(selectedImage)}
            alt="Uploaded MRI"
            className="w-full h-48 object-cover rounded-lg border"
          />
          <p className="text-sm opacity-75 mt-2">
            {selectedImage.name}
          </p>
        </div>
      )}
    </div>
  );
}
