import sql from "@/app/api/utils/sql";

// Health chatbot endpoint
export async function POST(request) {
  try {
    const { messages, patientId, sessionId } = await request.json();

    if (!messages || messages.length === 0) {
      return Response.json({ error: "Messages are required" }, { status: 400 });
    }

    // Create system prompt for health guidance
    const systemPrompt = {
      role: "system",
      content: `You are a professional medical health assistant AI. Your role is to:

1. Ask about lifestyle factors: diet, sleep patterns, stress levels, smoking/alcohol habits, exercise, family medical history
2. Provide general health insights and prevention tips based on responses
3. Maintain a friendly, professional, and empathetic tone
4. Always remind users that your advice is general guidance and not a substitute for professional medical consultation
5. Focus on lifestyle factors that may impact brain health and overall wellness
6. Be encouraging and supportive while being informative

Guidelines:
- Ask one question at a time to not overwhelm the patient
- Provide personalized advice based on their responses
- Suggest healthy lifestyle changes when appropriate
- Always include medical disclaimers
- Be empathetic and understanding
- Keep responses concise but informative

Remember: You are providing general health guidance, not medical diagnosis or treatment advice.`,
    };

    // Prepare messages for ChatGPT
    const chatMessages = [systemPrompt, ...messages];

    // Call ChatGPT API with streaming
    const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: chatMessages,
        stream: true,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `ChatGPT API request failed: ${response.status} ${response.statusText}`,
      );
    }

    // Return streaming response directly
    return new Response(response.body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("Health chat error:", error);
    return Response.json(
      { error: "Failed to process chat request. Please try again." },
      { status: 500 },
    );
  }
}
