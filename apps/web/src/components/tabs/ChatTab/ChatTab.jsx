import ChatInterface from "./ChatInterface";
import HealthInsightsPanel from "./HealthInsightsPanel";

export default function ChatTab(props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <ChatInterface
        messages={props.chatMessages}
        streamingMessage={props.streamingMessage}
        loading={props.chatLoading}
        input={props.chatInput}
        onInputChange={props.setChatInput}
        onSubmit={props.handleChatSubmit}
        currentPatient={props.currentPatient}
        darkMode={props.darkMode}
      />
      <HealthInsightsPanel
        chatMessages={props.chatMessages}
        onGenerateInsights={props.generateHealthInsights}
        healthInsights={props.healthInsights}
        darkMode={props.darkMode}
      />
    </div>
  );
}
