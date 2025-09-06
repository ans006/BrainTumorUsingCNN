import { useState, useCallback, useEffect } from "react";
import useUpload from "@/utils/useUpload";
import useHandleStreamResponse from "@/utils/useHandleStreamResponse";

export function useBrainHealthAnalytics() {
  // Core state
  const [selectedImage, setSelectedImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("detection");
  const [darkMode, setDarkMode] = useState(false);

  // Patient state
  const [currentPatient, setCurrentPatient] = useState(null);
  const [patientData, setPatientData] = useState({
    name: "",
    age: "",
    gender: "",
    email: "",
    notes: "",
  });

  // Chat state
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatSessionId, setChatSessionId] = useState(null);
  const [streamingMessage, setStreamingMessage] = useState("");

  // History state
  const [predictionHistory, setPredictionHistory] = useState([]);
  const [healthAssessments, setHealthAssessments] = useState([]);

  // Health analytics state
  const [healthInsights, setHealthInsights] = useState(null);

  const [upload] = useUpload();

  const handlePatientDataChange = (field, value) => {
    setPatientData((prev) => ({ ...prev, [field]: value }));
  };

  const handleChatFinish = useCallback((message) => {
    setChatMessages((prev) => [
      ...prev,
      { role: "assistant", content: message },
    ]);
    setStreamingMessage("");
    setChatLoading(false);
  }, []);

  const handleStreamResponse = useHandleStreamResponse({
    onChunk: setStreamingMessage,
    onFinish: handleChatFinish,
  });

  const handleChatSubmit = useCallback(
    async (messages = null) => {
      const messagesToSend = messages || [
        ...chatMessages,
        { role: "user", content: chatInput },
      ];

      if (!messagesToSend.length || chatLoading) return;
      const userMessages = messagesToSend.filter((msg) => msg.role === "user");
      if (userMessages.length === 0) return;

      setChatLoading(true);
      setStreamingMessage("");
      if (!messages) {
        setChatMessages(messagesToSend);
        setChatInput("");
      }

      try {
        const response = await fetch("/api/health-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: messagesToSend,
            patientId: currentPatient?.id,
            sessionId:
              chatSessionId ||
              `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          }),
        });

        if (!response.ok) throw new Error(`Chat request failed`);
        handleStreamResponse(response);
      } catch (error) {
        console.error("Chat error:", error);
        setChatLoading(false);
        setStreamingMessage("");
        setChatMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "Sorry, I encountered an error. Please try again.",
          },
        ]);
      }
    },
    [chatMessages, chatInput, chatLoading, currentPatient, chatSessionId, handleStreamResponse]
  );

  const handlePatientSubmit = useCallback(async () => {
    if (!patientData.name) return;
    try {
      const response = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patientData),
      });

      if (response.ok) {
        const { patient } = await response.json();
        setCurrentPatient(patient);
        const welcomeMessages = [
          {
            role: "user",
            content: `Hello, I'm ${patient.name}, ${patient.age ? `${patient.age} years old` : ""}. I'd like to discuss my health for a brain health assessment.`,
          },
        ];
        setChatMessages(welcomeMessages);
        setChatSessionId(`session_${Date.now()}`);
        setTimeout(() => handleChatSubmit(welcomeMessages), 500);
      }
    } catch (error) {
      console.error("Error creating patient:", error);
    }
  }, [patientData, handleChatSubmit]);

  const loadPredictionHistory = useCallback(async () => {
    if (!currentPatient) return;
    try {
      const response = await fetch(`/api/predictions?patientId=${currentPatient.id}`);
      if (response.ok) {
        const { predictions } = await response.json();
        setPredictionHistory(predictions);
      }
    } catch (error) {
      console.error("Error loading history:", error);
    }
  }, [currentPatient]);

  const loadHealthAssessments = useCallback(async () => {
    if (!currentPatient) return;
    try {
      const response = await fetch(`/api/health-assessment?patientId=${currentPatient.id}`);
      if (response.ok) {
        const { assessments } = await response.json();
        setHealthAssessments(assessments);
      }
    } catch (error) {
      console.error("Error loading assessments:", error);
    }
  }, [currentPatient]);

  const handleImageUpload = useCallback(
    async (file) => {
      if (!currentPatient) {
        alert("Please create a patient profile first");
        return;
      }
      setSelectedImage(file);
      setLoading(true);
      try {
        const { url } = await upload({ file });
        const response = await fetch("/api/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageUrl: url, patientData: currentPatient }),
        });
        if (!response.ok) throw new Error("Prediction failed");
        const result = await response.json();
        setPrediction(result);
        await fetch("/api/predictions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: currentPatient.id,
            imageUrl: url,
            predictionResult: result,
            confidenceScore: result.confidence,
            hasTumor: result.hasTumor,
            riskLevel: result.riskLevel,
          }),
        });
        loadPredictionHistory();
      } catch (error) {
        console.error("Prediction error:", error);
      } finally {
        setLoading(false);
      }
    },
    [upload, currentPatient, loadPredictionHistory]
  );

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    if (e.dataTransfer.files?.length > 0) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  }, [handleImageUpload]);

  const handleDragOver = useCallback((e) => e.preventDefault(), []);

  const generateHealthInsights = useCallback(() => {
    const insights = {
      riskScore: Math.floor(Math.random() * 40) + 30,
      lifestyleFactors: [
        { factor: "Diet", score: 75, status: "good" },
        { factor: "Exercise", score: 60, status: "fair" },
        { factor: "Sleep", score: 85, status: "excellent" },
        { factor: "Stress", score: 45, status: "poor" },
      ],
      recommendations: [
        "Maintain regular exercise routine",
        "Consider stress management techniques",
        "Continue healthy sleep habits",
      ],
    };
    setHealthInsights(insights);
  }, []);

  const downloadReport = useCallback(async () => {
    if (!prediction) return;
    const response = await fetch("/api/generate-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prediction,
        patientData: currentPatient,
        healthInsights,
        imageUrl: selectedImage ? URL.createObjectURL(selectedImage) : null,
      }),
    });
    if (response.ok) {
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `medical-report-${currentPatient?.name || "patient"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    }
  }, [prediction, currentPatient, healthInsights, selectedImage]);
  
  useEffect(() => {
    if (currentPatient) {
      loadPredictionHistory();
      loadHealthAssessments();
    }
  }, [currentPatient, loadPredictionHistory, loadHealthAssessments]);

  return {
    // State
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
    // Setters
    setActiveTab,
    setDarkMode,
    setChatInput,
    // Handlers
    handlePatientDataChange,
    handlePatientSubmit,
    handleImageUpload,
    handleChatSubmit,
    handleDrop,
    handleDragOver,
    generateHealthInsights,
    downloadReport,
  };
}
