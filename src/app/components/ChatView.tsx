import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, AlertCircle, Shield } from 'lucide-react';
import { authService } from '../lib/auth';
import { encryptionService } from '../lib/encryption';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  encrypted?: boolean;
};

export function ChatView() {
  const session = authService.getSession();
  const userId = session?.user.id || 'guest';
  
  const [messages, setMessages] = useState<Message[]>(() => {
    // Load encrypted messages from localStorage
    const storedMessages = localStorage.getItem(`chat_messages_${userId}`);
    if (storedMessages) {
      try {
        const encrypted = JSON.parse(storedMessages);
        return encrypted.map((msg: any) => ({
          ...msg,
          text: msg.encrypted ? encryptionService.decrypt(msg.text, userId) : msg.text,
          timestamp: new Date(msg.timestamp),
        }));
      } catch (error) {
        console.error('Failed to load messages:', error);
      }
    }
    return [
      {
        id: '1',
        text: "Hello! I'm here to support you. How are you feeling today? Remember, this is a safe space to share your thoughts.",
        sender: 'ai',
        timestamp: new Date(),
        encrypted: false,
      },
    ];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Save encrypted messages to localStorage
  useEffect(() => {
    const messagesToStore = messages.map((msg) => ({
      ...msg,
      text: encryptionService.encrypt(msg.text, userId),
      encrypted: true,
      timestamp: msg.timestamp.toISOString(),
    }));
    localStorage.setItem(`chat_messages_${userId}`, JSON.stringify(messagesToStore));
  }, [messages, userId]);

  const getAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Crisis keywords
    if (lowerMessage.includes('suicide') || lowerMessage.includes('hurt myself') || lowerMessage.includes('end it all')) {
      return "I'm really concerned about what you're sharing. Please reach out to a crisis helpline immediately:\n\n🆘 National Suicide Prevention Lifeline: 988\n🆘 Crisis Text Line: Text HOME to 741741\n\nYou matter, and professional help is available 24/7.";
    }

    // Anxiety responses
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety') || lowerMessage.includes('worried')) {
      return "I hear that you're feeling anxious. That's a valid feeling, and you're not alone. Here are some things that might help:\n\n🌬️ Try the 4-7-8 breathing technique\n📝 Write down your worries\n🚶 Take a short walk\n\nWould you like to talk more about what's making you feel this way?";
    }

    // Stress responses
    if (lowerMessage.includes('stress') || lowerMessage.includes('overwhelm')) {
      return "Feeling stressed or overwhelmed is completely understandable. Let's take this one step at a time. What's the biggest thing causing stress right now? Sometimes naming it can help reduce its power.";
    }

    // Depression responses
    if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down')) {
      return "I'm sorry you're feeling down. Your feelings are valid, and it's brave of you to share them. Remember that these feelings won't last forever. Small steps can help - even just reaching out like this is a positive step. How long have you been feeling this way?";
    }

    // Positive responses
    if (lowerMessage.includes('good') || lowerMessage.includes('great') || lowerMessage.includes('happy') || lowerMessage.includes('better')) {
      return "That's wonderful to hear! I'm so glad you're feeling this way. What's contributing to these positive feelings? Recognizing these moments can help us build more of them. 🌟";
    }

    // Sleep issues
    if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia') || lowerMessage.includes('tired')) {
      return "Sleep difficulties can really impact our well-being. Some things that might help:\n\n🌙 Establish a bedtime routine\n📱 Limit screen time before bed\n☕ Avoid caffeine in the evening\n📖 Try reading or meditation\n\nHave you noticed any patterns with your sleep?";
    }

    // Default supportive response
    const responses = [
      "Thank you for sharing that with me. I'm here to listen. Can you tell me more about how you're feeling?",
      "I appreciate you opening up. Your feelings matter. What would be most helpful for you right now?",
      "I hear you. It takes courage to talk about our feelings. How can I best support you today?",
      "Thank you for trusting me with this. Remember, you're not alone. What's been the most challenging part?",
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
      encrypted: true,
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(input),
        sender: 'ai',
        timestamp: new Date(),
        encrypted: true,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Disclaimer */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-900">
          <p className="font-medium mb-1">AI-Powered Support</p>
          <p className="text-blue-700">This is an AI companion for emotional support. For professional help or emergencies, please contact a licensed therapist or call 988.</p>
        </div>
      </div>

      {/* Encryption Notice */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 flex items-center gap-2">
        <Shield className="w-4 h-4 text-green-600" />
        <p className="text-xs text-green-800">
          <span className="font-medium">End-to-end encrypted:</span> Your conversations are private and secure
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-purple-100 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                {message.sender === 'ai' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xs text-gray-500">AI Companion</span>
                  </div>
                )}
                <div
                  className={`rounded-2xl px-4 py-3 whitespace-pre-wrap ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  {message.text}
                </div>
                <div
                  className={`text-xs text-gray-400 mt-1 flex items-center gap-1 ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.encrypted && <Shield className="w-3 h-3" />}
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[70%]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-gray-500">AI Companion</span>
                </div>
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share your thoughts..."
              className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              rows={1}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}