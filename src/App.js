import React, { useState, useRef, useEffect } from 'react';
import { Send, Download, FileText, Loader2, Trash2 } from 'lucide-react';

const App = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [presentation, setPresentation] = useState(null);
  const [apiKey, setApiKey] = useState('');
  const [showApiInput, setShowApiInput] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const callGeminiAPI = async (prompt, context = '') => {
    const fullPrompt = context 
      ? `${context}\n\nUser request: ${prompt}\n\nProvide an updated JSON structure for the presentation.`
      : `Create a PowerPoint presentation about: ${prompt}\n\nProvide a JSON structure with the following format:
{
  "title": "Presentation Title",
  "slides": [
    {
      "title": "Slide Title",
      "content": ["Point 1", "Point 2", "Point 3"]
    }
  ]
}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: fullPrompt }]
          }]
        })
      }
    );

    if (!response.ok) {
      throw new Error('API request failed. Check your API key.');
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error('Failed to parse AI response');
  };

  const generatePPTXBlob = (pptData) => {
    const pptContent = {
      title: pptData.title,
      slides: pptData.slides,
      metadata: {
        generatedAt: new Date().toISOString(),
        totalSlides: pptData.slides.length
      }
    };
    
    return new Blob([JSON.stringify(pptContent, null, 2)], { 
      type: 'application/json' 
    });
  };

  const handleSubmit = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const context = presentation 
        ? `Current presentation: ${JSON.stringify(presentation)}`
        : '';
      
      const pptData = await callGeminiAPI(input, context);
      
      setPresentation(pptData);
      
      const aiMessage = {
        role: 'assistant',
        content: presentation 
          ? `I've updated your presentation "${pptData.title}" with ${pptData.slides.length} slides.`
          : `I've created a presentation "${pptData.title}" with ${pptData.slides.length} slides.`,
        presentation: pptData
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: `Error: ${error.message}. Please check your API key and try again.`
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const downloadPresentation = () => {
    if (!presentation) return;
    
    const blob = generatePPTXBlob(presentation);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${presentation.title.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearChat = () => {
    if (window.confirm('Clear all messages and start over?')) {
      setMessages([]);
      setPresentation(null);
    }
  };

  if (showApiInput) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <div className="inline-block p-4 bg-indigo-100 rounded-full mb-4">
              <FileText className="w-12 h-12 text-indigo-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              AI PowerPoint Generator
            </h1>
            <p className="text-gray-600">
              Enter your Gemini API key to get started
            </p>
          </div>
          
          <div className="space-y-4">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && apiKey.trim() && setShowApiInput(false)}
              placeholder="Enter Gemini API Key"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none transition"
            />
            <button
              onClick={() => apiKey.trim() && setShowApiInput(false)}
              disabled={!apiKey.trim()}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              Continue
            </button>
          </div>
          
          <p className="text-xs text-gray-500 mt-6 text-center">
            Get your API key from{' '}
            <a 
              href="https://makersuite.google.com/app/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              Google AI Studio
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <FileText className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                AI PowerPoint Generator
              </h1>
              <p className="text-sm text-gray-500">
                Create and edit presentations with AI
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            {presentation && (
              <button
                onClick={downloadPresentation}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                title="Download presentation"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
            )}
            {messages.length > 0 && (
              <button
                onClick={clearChat}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                title="Clear chat"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="max-w-4xl mx-auto space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <div className="inline-block p-6 bg-white rounded-2xl shadow-lg mb-6">
                    <FileText className="w-16 h-16 text-indigo-600 mx-auto" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    Create Your First Presentation
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Describe what you want and I'll generate it for you
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {[
                      'Create a presentation about artificial intelligence',
                      'Make a sales pitch for a SaaS product',
                      'Create a marketing strategy presentation',
                      'Generate a business plan overview'
                    ].map((example, i) => (
                      <button
                        key={i}
                        onClick={() => setInput(example)}
                        className="p-3 bg-white rounded-lg shadow hover:shadow-md transition text-left text-sm text-gray-700 hover:bg-indigo-50"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-2xl rounded-2xl px-6 py-4 ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white shadow-md text-gray-800'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white shadow-md rounded-2xl px-6 py-4 flex items-center gap-3">
                    <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                    <span className="text-gray-600">Generating presentation...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="border-t border-gray-200 bg-white p-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    presentation
                      ? 'Ask to edit or update your presentation...'
                      : 'Describe the presentation you want to create...'
                  }
                  disabled={loading}
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none disabled:bg-gray-100 transition"
                />
                <button
                  onClick={handleSubmit}
                  disabled={!input.trim() || loading}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition flex items-center gap-2"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {presentation && (
          <div className="w-96 bg-white border-l border-gray-200 overflow-y-auto">
            <div className="p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">
                Presentation Preview
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                  <h3 className="font-bold text-indigo-900 text-lg">
                    {presentation.title}
                  </h3>
                  <p className="text-sm text-indigo-600 mt-1">
                    {presentation.slides.length} slides
                  </p>
                </div>

                {presentation.slides.map((slide, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded">
                        SLIDE {idx + 1}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      {slide.title}
                    </h4>
                    <ul className="space-y-1">
                      {slide.content.map((point, pointIdx) => (
                        <li
                          key={pointIdx}
                          className="text-sm text-gray-600 flex gap-2"
                        >
                          <span className="text-indigo-600">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;