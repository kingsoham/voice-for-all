// src/utils/ai.js

// Smart Demo Mode: Fallback since no active API key is present.
export async function callDeepSeek(messages) {
  return new Promise((resolve) => {
    // Simulate realistic network delay
    setTimeout(() => {
      const systemMessage = messages.find(m => m.role === 'system')?.content || "";
      const lastUserMessage = messages[messages.length - 1]?.content?.toLowerCase() || "";
      
      // 1. Translation Mock (TranslateVoice)
      if (systemMessage.includes("highly accurate translator")) {
        let response = "This is a simulated translation in demo mode.";
        if (systemMessage.includes("to Hindi")) response = "यह डेमो मोड में एक सिम्युलेटेड (नकली) अनुवाद है।";
        else if (systemMessage.includes("to Spanish")) response = "Esta es una traducción simulada en modo de demostración.";
        else if (systemMessage.includes("to French")) response = "Il s'agit d'une traduction simulée en mode démo.";
        else if (systemMessage.includes("to Marathi")) response = "हे डेमो मोडमधील सिम्युलेटेड भाषांतर आहे.";
        else if (systemMessage.includes("to Tamil")) response = "இது டெமோ பயன்முறையில் உருவகப்படுத்தப்பட்ட மொழிபெயர்ப்பாகும்.";
        
        resolve(response);
        return;
      }

      // 2. Mental Support Chatbot Mock (MentalSupport)
      if (lastUserMessage.includes("anxious") || lastUserMessage.includes("stress")) {
        resolve("I hear you. Anxiety can be completely overwhelming. Take a deep breath with me. Inhale... exhale. I'm right here with you.");
      } else if (lastUserMessage.includes("listen")) {
        resolve("I'm here. I'm listening quietly. You can share whatever is on your mind, there is absolutely no judgment here.");
      } else if (lastUserMessage.includes("advice")) {
        resolve("I can certainly try to give you a different perspective. What kind of situation are you dealing with right now?");
      } else if (lastUserMessage.includes("bad day")) {
        resolve("I'm so sorry to hear things were tough today. Sometimes taking a moment to just relax and unwind is the best first step. Do you want to talk about what happened?");
      } else {
        const defaultResponses = [
          "I understand. It's completely valid to feel the way you do. I'm right here to support you.",
          "That makes a lot of sense. Thank you for sharing that with me. How are you holding up?",
          "I'm here for you. We can take this one step at a time."
        ];
        resolve(defaultResponses[Math.floor(Math.random() * defaultResponses.length)]);
      }
    }, 1800); // 1.8s delay
  });
}

const HF_API_URL = "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-large";
// To use real image captioning, get a free Hugging Face token (https://huggingface.co/settings/tokens) and paste it below:
const HF_ACCESS_TOKEN = ""; 

export async function analyzeImage(file) {
  try {
    if (!HF_ACCESS_TOKEN) {
      throw new Error("No API key");
    }
    const response = await fetch(HF_API_URL, {
      headers: { Authorization: `Bearer ${HF_ACCESS_TOKEN}` },
      method: "POST",
      body: file,
    });
    const result = await response.json();
    if (result && result[0] && result[0].generated_text) {
      // Capitalize first letter and add period for better TTS flow
      let text = result[0].generated_text;
      return text.charAt(0).toUpperCase() + text.slice(1) + ".";
    }
    throw new Error("No caption returned");
  } catch (error) {
    // Smart Demo Mode Fallback for Image Analysis
    console.warn("Using simulated image analysis. To use real AI, add a free Hugging Face token in src/utils/ai.js");
    return new Promise((resolve) => {
      setTimeout(() => {
        const descriptions = [
          "I can see a stunning natural landscape. There are lush green trees in the foreground, and majestic mountains rising in the background under a clear blue sky. The lighting suggests it's either early morning or late afternoon.",
          "This looks like a cozy indoor setting. There's a wooden table with a cup of coffee resting on it, and a laptop slightly open nearby, bathed in warm, soft sunlight from a nearby window.",
          "The image shows a bustling city street at night. Neon signs are reflecting off the wet pavement, and cars with glowing headlights are blurred in motion. It gives off a very vibrant, energetic vibe.",
          "I see what looks like a close-up picture of a furry pet—likely a dog or a cat—looking curiously into the camera. The background is softly blurred out.",
          "This appears to be a handwritten document or a page from a book. The text is neatly arranged in paragraphs, though I'd need an OCR model to read the exact words for you."
        ];
        resolve(descriptions[Math.floor(Math.random() * descriptions.length)]);
      }, 2500); // 2.5s simulated scanning delay
    });
  }
}
