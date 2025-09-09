import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles,
  Target,
  ArrowRight
} from 'lucide-react';
import { chatbotResponses, creativeTemplates } from '../data/mockData';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hi there! I'm your campaign assistant. I'm here to help you create amazing ads that drive results for your business. What type of business are you promoting?",
      timestamp: new Date(),
      suggestions: ['Restaurant/Cafe', 'Retail Store', 'Service Provider', 'Fitness/Wellness', 'Healthcare', 'Beauty/Salon']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addBotMessage = (text, suggestions = [], delay = 1000) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        type: 'bot',
        text,
        timestamp: new Date(),
        suggestions
      }]);
      setIsTyping(false);
    }, delay);
  };

  const addUserMessage = (text) => {
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      type: 'user',
      text,
      timestamp: new Date()
    }]);
  };

  const handleBusinessTypeResponse = (businessType) => {
    const businessTypeMap = {
      'Restaurant/Cafe': 'restaurant',
      'Retail Store': 'retail',
      'Service Provider': 'service',
      'Fitness/Wellness': 'gym',
      'Healthcare': 'service',
      'Beauty/Salon': 'service'
    };

    const mappedType = businessTypeMap[businessType] || 'service';
    const response = chatbotResponses.businessTypes[mappedType];
    
    addBotMessage(response, ['Show me examples', 'What makes this template effective?', 'How do I customize it?']);
  };

  const handleTemplateQuestion = (question) => {
    if (question.includes('examples')) {
      const templates = Object.keys(creativeTemplates).slice(0, 3);
      addBotMessage(
        `Here are some popular templates I'd recommend:\n\n${templates.map(t => `• ${t}`).join('\n')}\n\nWould you like to see specific examples from any of these?`,
        templates
      );
    } else if (question.includes('effective')) {
      addBotMessage(
        "Great question! Our templates are effective because they:\n\n• Use proven headlines that grab attention\n• Include clear value propositions\n• Have strong calls-to-action\n• Are optimized for your business type\n\nShall we start customizing one for your business?",
        ['Yes, let\'s start', 'Tell me more about customization', 'Show me success stories']
      );
    } else if (question.includes('customize')) {
      addBotMessage(
        "Customization is easy! I'll guide you through:\n\n1. Choosing the right headline for your business\n2. Crafting a compelling description\n3. Selecting the perfect call-to-action\n4. Setting up targeting options\n\nReady to create your first ad?",
        ['Create my ad now', 'I need more help', 'Show me the campaign builder']
      );
    }
  };

  const processMessage = (message) => {
    const lowerMessage = message.toLowerCase();

    // Business type detection
    if (lowerMessage.includes('restaurant') || lowerMessage.includes('cafe') || lowerMessage.includes('food')) {
      handleBusinessTypeResponse('Restaurant/Cafe');
    } else if (lowerMessage.includes('retail') || lowerMessage.includes('store') || lowerMessage.includes('shop')) {
      handleBusinessTypeResponse('Retail Store');
    } else if (lowerMessage.includes('service') || lowerMessage.includes('consultant') || lowerMessage.includes('repair')) {
      handleBusinessTypeResponse('Service Provider');
    } else if (lowerMessage.includes('gym') || lowerMessage.includes('fitness') || lowerMessage.includes('yoga')) {
      handleBusinessTypeResponse('Fitness/Wellness');
    } else if (lowerMessage.includes('doctor') || lowerMessage.includes('clinic') || lowerMessage.includes('health')) {
      handleBusinessTypeResponse('Healthcare');
    } else if (lowerMessage.includes('salon') || lowerMessage.includes('beauty') || lowerMessage.includes('hair')) {
      handleBusinessTypeResponse('Beauty/Salon');
    }
    // Template questions
    else if (lowerMessage.includes('example') || lowerMessage.includes('template')) {
      handleTemplateQuestion(message);
    } else if (lowerMessage.includes('effective') || lowerMessage.includes('work')) {
      handleTemplateQuestion(message);
    } else if (lowerMessage.includes('customize') || lowerMessage.includes('edit')) {
      handleTemplateQuestion(message);
    }
    // Campaign creation
    else if (lowerMessage.includes('create') || lowerMessage.includes('start') || lowerMessage.includes('build')) {
      addBotMessage(
        "Perfect! I'll help you create a campaign that gets results. Let me guide you through our easy step-by-step process:\n\n✨ First, we'll set up your campaign basics\n🎯 Then choose the perfect template\n📝 Customize your ad copy\n🚀 Launch and start getting customers!\n\nShall we begin?",
        ['Yes, let\'s do this!', 'I have questions first', 'Show me campaign builder']
      );
    }
    // Help and support
    else if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
      addBotMessage(
        "I'm here to help! I can assist you with:\n\n• Choosing the right campaign template\n• Writing effective ad copy\n• Setting up targeting options\n• Optimizing your budget\n• Understanding performance metrics\n\nWhat would you like help with?",
        ['Choose template', 'Write ad copy', 'Set budget', 'Understand metrics']
      );
    }
    // General conversation
    else {
      const randomResponse = chatbotResponses.helpfulTips[Math.floor(Math.random() * chatbotResponses.helpfulTips.length)];
      addBotMessage(
        `${randomResponse}\n\nIs there something specific you'd like help with for your campaign?`,
        ['Create new campaign', 'Choose template', 'Get help with targeting', 'Budget advice']
      );
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    addUserMessage(inputValue);
    processMessage(inputValue);
    setInputValue('');
  };

  const handleSuggestionClick = (suggestion) => {
    addUserMessage(suggestion);
    
    // Handle specific suggestions
    if (suggestion.includes('Create my ad') || suggestion.includes('let\'s do this') || suggestion.includes('campaign builder')) {
      addBotMessage(
        "Awesome! I'm redirecting you to our campaign builder where I'll guide you through each step. You'll have your campaign running in just a few minutes! 🚀",
        []
      );
      // In a real app, this would navigate to the campaign form
      setTimeout(() => {
        window.location.href = '#/campaign/new';
      }, 2000);
    } else if (creativeTemplates[suggestion]) {
      const template = creativeTemplates[suggestion];
      addBotMessage(
        `Great choice! The ${suggestion} template is perfect for businesses like yours. Here's what makes it special:\n\n${template.description}\n\nHere's a sample ad:\n\n"${template.examples[0].headline}"\n${template.examples[0].description}\n\nReady to customize this for your business?`,
        ['Yes, customize it', 'Show other templates', 'Create campaign now']
      );
    } else {
      processMessage(suggestion);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px] shadow-2xl">
      <Card className="h-full flex flex-col">
        <CardHeader className="bg-blue-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-white text-base">Campaign Assistant</CardTitle>
                <p className="text-blue-100 text-xs">Here to help you create amazing ads</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white hover:bg-opacity-20"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-center space-x-2 mb-1 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {message.type === 'bot' && (
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-blue-600" />
                      </div>
                    )}
                    <span className="text-xs text-gray-500">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {message.type === 'user' && (
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-gray-600" />
                      </div>
                    )}
                  </div>
                  
                  <div
                    className={`rounded-lg px-3 py-2 ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  </div>

                  {/* Suggestions */}
                  {message.suggestions && message.suggestions.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {message.suggestions.map((suggestion, idx) => (
                        <Button
                          key={idx}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="mr-2 mb-1 text-xs h-7"
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="bg-gray-100 rounded-lg px-3 py-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t p-4">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1"
              />
              <Button onClick={handleSendMessage} size="sm">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Chatbot;