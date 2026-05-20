import React, { useRef, useEffect } from 'react';
import { Send, Square } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  onStop: () => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  input,
  setInput,
  onSubmit,
  isLoading,
  onStop,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        onSubmit(e);
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-6 pt-2">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-card/80 backdrop-blur-md border border-border rounded-2xl shadow-xl focus-within:ring-1 focus-within:ring-primary/50 transition-all duration-300"
      >
        <form onSubmit={onSubmit} className="flex items-end gap-2 p-2 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your legal question or request a summary..."
            className="flex-1 max-h-[200px] bg-transparent text-textMain placeholder-textMuted/60 resize-none outline-none py-3 px-4 text-base leading-relaxed"
            rows={1}
            disabled={isLoading}
          />
          <div className="absolute right-2 bottom-2 flex items-center gap-2">
            {isLoading ? (
              <button
                type="button"
                onClick={onStop}
                className="p-2.5 rounded-xl bg-card hover:bg-border text-textMuted transition-colors border border-border"
              >
                <Square size={18} className="fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2.5 rounded-xl bg-primary hover:bg-primaryHover text-background disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg shadow-primary/20"
              >
                <Send size={18} />
              </button>
            )}
          </div>
        </form>
      </motion.div>
      <div className="text-center mt-3 text-xs text-textMuted/60 font-medium">
        Legal Guidance can make mistakes. Consider verifying important information with a human lawyer.
      </div>
    </div>
  );
};
