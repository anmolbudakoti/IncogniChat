import React, { useEffect, useState, useRef } from 'react';
import { Socket } from 'socket.io-client';

interface Message {
  username: string;
  text: string;
  type: 'message' | 'system';
  timestamp: string;
}

interface ChatWindowProps {
  socket: Socket;
  username: string;
}

// Helper function to format time
const formatTime = (timestamp: string) => {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
};

// Helper function to get user avatar color
const getUserColor = (name: string) => {
  const colors = [
    'from-pink-400 to-pink-600',
    'from-purple-400 to-purple-600', 
    'from-indigo-400 to-indigo-600',
    'from-blue-400 to-blue-600',
    'from-green-400 to-green-600',
    'from-yellow-400 to-yellow-600',
    'from-red-400 to-red-600',
    'from-teal-400 to-teal-600'
  ];
  
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

// Helper function to get initials
const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

export default function ChatWindow({ socket, username }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!socket) return;

    const handleUserJoined = (user: string) => {
      setMessages(prev => [...prev, {
        username: 'System',
        text: `${user} joined the chat`,
        type: 'system',
        timestamp: new Date().toISOString()
      }]);
    };

    const handleUserLeft = (user: string) => {
      setMessages(prev => [...prev, {
        username: 'System',
        text: `${user} left the chat`,
        type: 'system',
        timestamp: new Date().toISOString()
      }]);
    };

    const handleChatMessage = (message: { username: string; text: string }) => {
      setMessages(prev => [...prev, {
        username: message.username,
        text: message.text,
        type: 'message',
        timestamp: new Date().toISOString()
      }]);
    };

    socket.on("userJoined", handleUserJoined);
    socket.on("userLeft", handleUserLeft);
    socket.on("chatMessage", handleChatMessage);

    return () => {
      socket.off("userJoined", handleUserJoined);
      socket.off("userLeft", handleUserLeft);
      socket.off("chatMessage", handleChatMessage);
    };
  }, [socket]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-50/50 to-white/30">
      {/* Messages Container */}
      <div
        ref={chatRef}
        className="flex-1 overflow-y-auto px-2 sm:px-4 lg:px-6 py-3 sm:py-6 space-y-3 sm:space-y-4 scroll-smooth"
      >
        {messages.length === 0 ? (
          // Empty state
          <div className="flex flex-col items-center justify-center h-full text-center space-y-3 sm:space-y-4 px-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
              <svg className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div>
              <p className="text-base sm:text-lg font-semibold text-gray-600 mb-1">Start the conversation!</p>
              <p className="text-xs sm:text-sm text-gray-500">Send a message to get the chat going</p>
            </div>
          </div>
        ) : (
          // Messages
          messages.map((message, index) => {
            if (message.type === 'system') {
              return (
                <div key={index} className="flex justify-center">
                  <div className="bg-gray-100/80 backdrop-blur-sm text-gray-600 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium flex items-center space-x-2 max-w-xs sm:max-w-md">
                    <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                    <span className="truncate">{message.text}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:inline">{formatTime(message.timestamp)}</span>
                  </div>
                </div>
              );
            }

            const isOwnMessage = message.username === username;
            
            return (
              <div key={index} className={`flex items-start space-x-2 sm:space-x-3 ${isOwnMessage ? 'flex-row-reverse space-x-reverse' : ''}`}>
                {/* Avatar - only show for others' messages */}
                {!isOwnMessage && (
                  <div className={`flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br ${getUserColor(message.username)} rounded-full flex items-center justify-center shadow-sm`}>
                    <span className="text-white font-semibold text-xs">
                      {getInitials(message.username)}
                    </span>
                  </div>
                )}

                {/* Message bubble */}
                <div className={`max-w-[75%] sm:max-w-xs lg:max-w-md xl:max-w-lg ${isOwnMessage ? 'ml-6 sm:ml-12' : 'mr-6 sm:mr-12'}`}>
                  {/* Username and time */}
                  <div className={`flex items-center mb-1 space-x-1 sm:space-x-2 ${isOwnMessage ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <span className="text-xs font-semibold text-gray-600 truncate">
                      {isOwnMessage ? 'You' : message.username}
                    </span>
                    <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:inline">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>

                  {/* Message bubble */}
                  <div className={`p-2 sm:p-3 rounded-2xl shadow-sm ${
                    isOwnMessage
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-br-md'
                      : 'bg-white border border-gray-200/50 text-gray-800 rounded-bl-md'
                  }`}>
                    <p className="text-sm leading-relaxed break-words">{message.text}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
