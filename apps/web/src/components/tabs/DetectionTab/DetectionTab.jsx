import ImageUpload from "./ImageUpload";
import AnalysisResults from "./AnalysisResults";

export default function DetectionTab(props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <ImageUpload
        onImageUpload={props.handleImageUpload}
        selectedImage={props.selectedImage}
        currentPatient={props.currentPatient}
        darkMode={props.darkMode}
        handleDrop={props.handleDrop}
        handleDragOver={props.handleDragOver}
      />
      <AnalysisResults
        loading={props.loading}
        prediction={props.prediction}
        currentPatient={props.currentPatient}
        onDownloadReport={props.downloadReport}
        darkMode={props.darkMode}
      />
    </div>
  );
}
