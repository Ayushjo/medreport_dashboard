import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ChatMessage = ({ message, isUser, timestamp, medicalData, isTyping = false }) => {
  const messageVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  const typingVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };

  if (isTyping) {
    return (
      <motion.div
        variants={typingVariants}
        initial="hidden"
        animate="visible"
        className="flex items-start space-x-3 mb-6"
      >
        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
          <Icon name="Bot" size={16} color="white" />
        </div>
        <div className="bg-card border border-border rounded-lg px-4 py-3 max-w-3xl">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-sm text-muted-foreground">AI is analyzing...</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={messageVariants}
      initial="hidden"
      animate="visible"
      className={`flex items-start space-x-3 mb-6 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
    >
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-primary' : 'bg-accent'
      }`}>
        <Icon name={isUser ? "User" : "Bot"} size={16} color="white" />
      </div>
      <div className={`max-w-3xl ${isUser ? 'text-right' : ''}`}>
        <div className={`rounded-lg px-4 py-3 ${
          isUser 
            ? 'bg-primary text-primary-foreground ml-auto' 
            : 'bg-card border border-border text-foreground'
        }`}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
          
          {medicalData && medicalData?.length > 0 && !isUser && (
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Activity" size={16} className="text-accent" />
                <span className="text-sm font-medium text-foreground">Referenced Medical Data</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {medicalData?.map((item, index) => (
                  <div key={index} className="bg-muted rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-foreground">{item?.parameter}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item?.status === 'Normal' ?'bg-success text-success-foreground' 
                          : item?.status === 'High' ?'bg-error text-error-foreground' :'bg-warning text-warning-foreground'
                      }`}>
                        {item?.status}
                      </span>
                    </div>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-sm font-semibold text-foreground">{item?.value}</span>
                      <span className="text-xs text-muted-foreground">{item?.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className={`flex items-center space-x-2 mt-2 text-xs text-muted-foreground ${
          isUser ? 'justify-end' : 'justify-start'
        }`}>
          <span>{timestamp}</span>
          {!isUser && (
            <>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Icon name="Shield" size={12} />
                <span>AI Assistant</span>
              </span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ChatMessage;