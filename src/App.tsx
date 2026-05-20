import React, { useState, useRef, useEffect } from 'react';
import { Scale, BookOpen, Clock, FileText, Menu, X } from 'lucide-react';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import type { Message } from './types/chat';
import { sendChatMessage } from './services/api';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const assistantId = (Date.now() + 1).toString();
    setMessages((prev) => [
      ...prev,
      { id: assistantId, role: 'assistant', content: '' },
    ]);

    try {
      await sendChatMessage([...messages, userMessage], (chunk) => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId
              ? { ...msg, content: msg.content + chunk }
              : msg
          )
        );
      });
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? { ...msg, content: 'Error communicating with Legal Guidance. Please ensure the backend is running.' }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleStop = () => {
    setIsLoading(false);
  };

  const suggestPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden selection:bg-primary/30">

      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>


      <div
        className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-card border-r border-border transition-transform duration-300 ease-in-out transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } flex flex-col`}
      >
        <div className="p-6 flex items-center justify-between border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/50 flex items-center justify-center shadow-[0_0_15px_rgba(200,162,123,0.2)]">
              <Scale className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl text-textMain tracking-tight">Legal Guidance</h1>
              <p className="text-xs text-primary font-medium tracking-wider uppercase">AI Advisor</p>
            </div>
          </div>
          <button 
            className="md:hidden text-textMuted hover:text-textMain"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          <div>
            <h2 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
              <Clock size={14} /> Recent Chats
            </h2>
            <div className="space-y-1">
              {messages.length === 0 ? (
                <div className="text-sm text-textMuted/50 px-2 italic">No recent chats</div>
              ) : (
                <button className="w-full text-left px-3 py-2 text-sm text-textMain hover:bg-border/50 rounded-lg truncate transition-colors">
                  {messages[0].content}
                </button>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-textMuted uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
              <BookOpen size={14} /> Quick Actions
            </h2>
            <div className="space-y-2">
              <button 
                onClick={() => suggestPrompt("Summarize the landmark Supreme Court case Kesavananda Bharati v. State of Kerala (1973).")}
                className="w-full flex items-start gap-3 p-3 rounded-xl border border-border/50 hover:bg-border/30 hover:border-primary/30 transition-all text-left group"
              >
                <div className="mt-0.5 p-1.5 rounded-md bg-card border border-border group-hover:border-primary/50 transition-colors">
                  <FileText size={16} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium text-textMain mb-1">Case Summarization</div>
                  <div className="text-xs text-textMuted">Get concise summaries of landmark judgments.</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border/50">
          <button 
            onClick={() => { setMessages([]); setInput(''); }}
            className="w-full py-2.5 px-4 bg-background hover:bg-border border border-border rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            New Conversation
          </button>
        </div>
      </div>


      <div className="flex-1 flex flex-col h-full min-w-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-card/30 via-background to-background relative">

        <header className="h-16 flex items-center justify-between px-4 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 text-textMuted hover:text-textMain hover:bg-border/50 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <span className="font-medium text-sm text-textMuted hidden sm:inline-block">Indian Legal Assistant Model</span>
          </div>
        </header>


        <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(200,162,123,0.15)]"
              >
                <Scale className="text-primary w-10 h-10" />
              </motion.div>
              <h2 className="font-serif text-3xl font-bold text-textMain mb-3 tracking-tight">How can I help you today?</h2>
              <p className="text-textMuted text-center max-w-md mb-8">
                I am your Legal Guidance assistant. I can answer questions about the Constitution, IPC, or summarize legal cases.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
                {[
                  "What are the fundamental rights guaranteed by the Indian Constitution?",
                  "Explain the key differences between murder and culpable homicide.",
                  "What is the procedure for filing a Public Interest Litigation (PIL)?",
                  "Summarize the recent amendments to the Information Technology Act."
                ].map((prompt, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                    onClick={() => suggestPrompt(prompt)}
                    className="p-4 rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-primary/30 text-left text-sm text-textMuted hover:text-textMain transition-all text-balance"
                  >
                    "{prompt}"
                  </motion.button>
                ))}
              </div>
            </div>
          ) : (
            <div className="pb-4">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
              ))}
              <div ref={messagesEndRef} className="h-4" />
            </div>
          )}
        </div>


        <div className="pt-2 bg-gradient-to-t from-background via-background to-transparent">
          <ChatInput
            input={input}
            setInput={setInput}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            onStop={handleStop}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
