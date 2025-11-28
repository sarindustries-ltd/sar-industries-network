import React, { useState, useRef, useEffect } from 'react';
import { chatWithCopilot } from '../../services/geminiService';
import { Send, Bot, User, Sparkles, StopCircle, CornerDownLeft } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const AiCopilot: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am your NexusAI Copilot. I can help you analyze data, draft emails, or troubleshoot system issues. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Filter messages to create history context (exclude the very latest user message to match "history" concept if needed, 
    // but geminiService takes the whole history including previous turns)
    const history = messages.map(m => ({ role: m.role, content: m.content }));
    const responseText = await chatWithCopilot(userMsg.content, history);

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsTyping(false);
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl animate-fade-in relative">
      {/* Header */}
      <div className="p-5 border-b border-white/5 bg-gray-900/50 backdrop-blur-xl flex items-center justify-between z-10">
        <div className="flex items-center space-x-4">
          <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20">
            <Bot size={22} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white tracking-tight text-lg">Nexus Copilot</h3>
            <p className="text-xs text-green-400 flex items-center font-medium mt-0.5">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online & Ready
            </p>
          </div>
        </div>
        <button 
          onClick={() => setMessages([messages[0]])}
          className="text-xs bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-4 py-2 rounded-lg border border-white/5 transition-all font-medium"
        >
          Clear Conversation
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-gradient-to-b from-gray-900/50 to-gray-950/50 scroll-smooth">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}
          >
            <div className={`flex max-w-[85%] lg:max-w-[70%] gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`
                flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-1 shadow-lg
                ${msg.role === 'user' ? 'bg-gray-700' : 'bg-gradient-to-br from-indigo-600 to-purple-700'}
              `}>
                {msg.role === 'user' ? <User size={16} className="text-gray-300" /> : <Sparkles size={16} className="text-white" />}
              </div>
              
              <div className="flex flex-col gap-1">
                <div className={`
                  p-5 rounded-2xl text-[15px] leading-relaxed shadow-lg backdrop-blur-sm border
                  ${msg.role === 'user' 
                    ? 'bg-gray-800 text-white rounded-tr-none border-gray-700' 
                    : 'bg-white/5 text-gray-100 rounded-tl-none border-white/5 bg-gradient-to-br from-white/10 to-transparent'}
                `}>
                  {msg.content}
                </div>
                <div className={`text-[10px] text-gray-500 font-medium ${msg.role === 'user' ? 'text-right pr-1' : 'text-left pl-1'}`}>
                  {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start animate-fade-in">
             <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-none p-4 ml-14 flex items-center space-x-2">
               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
               <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-5 bg-gray-900/80 backdrop-blur-xl border-t border-white/5 z-10">
        <form onSubmit={handleSend} className="relative max-w-5xl mx-auto">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Copilot regarding your data or operations..."
            className="w-full bg-gray-950/80 border border-gray-700 text-white rounded-2xl pl-5 pr-14 py-4 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 shadow-inner placeholder:text-gray-600 transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:scale-105 active:scale-95"
            aria-label="Send message"
          >
            {isTyping ? <StopCircle size={20} /> : <Send size={20} />}
          </button>
          
          <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden md:flex items-center text-gray-600 pointer-events-none">
             <span className="text-xs mr-1">Return to send</span>
             <CornerDownLeft size={12} />
          </div>
        </form>
        <div className="text-center mt-3">
          <p className="text-[10px] text-gray-500 font-medium">NexusAI can make mistakes. Consider checking important information.</p>
        </div>
      </div>
    </div>
  );
};