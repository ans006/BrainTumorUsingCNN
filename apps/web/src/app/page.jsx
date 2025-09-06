"use client";
import { useBrainHealthAnalytics } from "@/hooks/useBrainHealthAnalytics";
import Header from "@/components/layout/Header";
import NavigationBar from "@/components/layout/NavigationBar";
import PatientProfile from "@/components/patient/PatientProfile";
import PatientInfoBar from "@/components/patient/PatientInfoBar";
import DetectionTab from "@/components/tabs/DetectionTab/DetectionTab";
import ChatTab from "@/components/tabs/ChatTab/ChatTab";
import AnalyticsTab from "@/components/tabs/AnalyticsTab/AnalyticsTab";
import HistoryTab from "@/components/tabs/HistoryTab/HistoryTab";
import AboutTab from "@/components/tabs/AboutTab/AboutTab";
import GlobalStyles from "@/components/common/GlobalStyles";

export default function BrainTumorDetection() {
  const {
    selectedImage,
    prediction,
    loading,
    activeTab,
    darkMode,
    currentPatient,
    patientData,
    chatMessages,
    chatInput,
    chatLoading,
    streamingMessage,
    predictionHistory,
    healthAssessments,
    healthInsights,
    setActiveTab,
    setDarkMode,
    setChatInput,
    handlePatientDataChange,
    handlePatientSubmit,
    handleImageUpload,
    handleChatSubmit,
    handleDrop,
    handleDragOver,
    generateHealthInsights,
    downloadReport,
  } = useBrainHealthAnalytics();

  const themeClasses = darkMode
    ? "bg-gray-900 text-white"
    : "bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900";

  const renderTabContent = () => {
    switch (activeTab) {
      case "detection":
        return (
          <DetectionTab
            handleImageUpload={handleImageUpload}
            selectedImage={selectedImage}
            currentPatient={currentPatient}
            darkMode={darkMode}
            handleDrop={handleDrop}
            handleDragOver={handleDragOver}
            loading={loading}
            prediction={prediction}
            downloadReport={downloadReport}
          />
        );
      case "chat":
        return (
          <ChatTab
            chatMessages={chatMessages}
            streamingMessage={streamingMessage}
            chatLoading={chatLoading}
            chatInput={chatInput}
            setChatInput={setChatInput}
            handleChatSubmit={handleChatSubmit}
            currentPatient={currentPatient}
            darkMode={darkMode}
            generateHealthInsights={generateHealthInsights}
            healthInsights={healthInsights}
          />
        );
      case "analytics":
        return (
          <AnalyticsTab healthInsights={healthInsights} darkMode={darkMode} />
        );
      case "history":
        return (
          <HistoryTab
            predictionHistory={predictionHistory}
            healthAssessments={healthAssessments}
            darkMode={darkMode}
          />
        );
      case "about":
        return <AboutTab darkMode={darkMode} />;
      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${themeClasses}`}>
      <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />
      <NavigationBar activeTab={activeTab} onTabChange={setActiveTab} darkMode={darkMode} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!currentPatient && (
          <PatientProfile
            patientData={patientData}
            onPatientDataChange={handlePatientDataChange}
            onSubmit={handlePatientSubmit}
            darkMode={darkMode}
          />
        )}

        <PatientInfoBar
          patient={currentPatient}
          predictionHistory={predictionHistory}
          healthAssessments={healthAssessments}
          darkMode={darkMode}
        />

        {renderTabContent()}
      </main>

      <GlobalStyles />
    </div>
  );
}
