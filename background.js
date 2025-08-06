// Background script for handling API calls
class LLMService {
    constructor() {
      this.apiKey = null;
      this.baseUrl = 'https://api.openai.com/v1/chat/completions';
      this.loadApiKey();
    }
  
    async loadApiKey() {
      const result = await chrome.storage.sync.get(['openai_api_key']);
      this.apiKey = result.openai_api_key;
    }
  
    async saveApiKey(apiKey) {
      await chrome.storage.sync.set({ openai_api_key: apiKey });
      this.apiKey = apiKey;
    }
  
    async explainText(text) {
      if (!this.apiKey) {
        throw new Error('API key not configured. Please set your OpenAI API key in the extension popup.');
      }
  
      const isWord = text.split(' ').length === 1;
      
      const prompt = isWord 
        ? `Define the word "${text}" and provide a clear, concise explanation. Include:
           1. The meaning/definition
           2. Part of speech
           3. A simple example sentence
           
           Keep the response under 100 words and make it easy to understand.`
        : `Explain this sentence or phrase: "${text}"
           
           Provide:
           1. What it means in simple terms
           2. Any important context or nuances
           3. A rephrased version if helpful
           
           Keep the response under 150 words and make it easy to understand.`;
  
      try {
        const response = await fetch(this.baseUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: 'You are a helpful reading assistant. Provide clear, concise explanations that help improve reading comprehension and vocabulary. Be friendly and educational.'
              },
              {
                role: 'user',
                content: prompt
              }
            ],
            max_tokens: 200,
            temperature: 0.7
          })
        });
  
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error?.message || `API request failed: ${response.status}`);
        }
  
        const data = await response.json();
        return data.choices[0]?.message?.content || 'No explanation available.';
      } catch (error) {
        console.error('LLM API Error:', error);
        throw error;
      }
    }
  }
  
  // Initialize the service
  const llmService = new LLMService();
  
  // Handle messages from content script
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'explainText') {
      llmService.explainText(request.text)
        .then(explanation => {
          sendResponse({ success: true, explanation });
        })
        .catch(error => {
          sendResponse({ success: false, error: error.message });
        });
      
      // Return true to indicate we'll respond asynchronously
      return true;
    }
    
    if (request.action === 'saveApiKey') {
      llmService.saveApiKey(request.apiKey)
        .then(() => {
          sendResponse({ success: true });
        })
        .catch(error => {
          sendResponse({ success: false, error: error.message });
        });
      
      return true;
    }
    
    if (request.action === 'getApiKey') {
      chrome.storage.sync.get(['openai_api_key']).then(result => {
        sendResponse({ success: true, apiKey: result.openai_api_key || '' });
      });
      
      return true;
    }
  });