import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { motion } from 'framer-motion';
import { Scale, User } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content }) => {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "flex w-full py-6 px-4 md:px-8",
        isUser ? "bg-background" : "bg-card/30 border-y border-border/50"
      )}
    >
      <div className="max-w-4xl mx-auto flex w-full gap-4 md:gap-6">
        <div className="flex-shrink-0 mt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center">
              <User size={18} className="text-textMuted" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center shadow-[0_0_15px_rgba(200,162,123,0.3)]">
              <Scale size={18} className="text-primary" />
            </div>
          )}
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="font-medium text-sm text-textMuted mb-1">
            {isUser ? 'You' : 'Legal Guidance'}
          </div>
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content || "..."}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
