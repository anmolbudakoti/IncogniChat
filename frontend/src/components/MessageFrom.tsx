import React, { useState, useRef, useEffect } from "react";
import { Socket } from "socket.io-client";
import EmojiPicker from "emoji-picker-react";
import { Send } from "lucide-react";

interface MessageFormProps {
  socket: Socket;
  username: string;
}

export default function MessageFrom({ socket, username }: MessageFormProps) {
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const messageText = message.trim();

    if (messageText && socket) {
      socket.emit("chatMessage", {
        username,
        text: messageText,
      });
      setMessage("");
      setIsTyping(false);

      // Add a subtle success feedback
      if (inputRef.current) {
        inputRef.current.classList.add("bg-green-50");
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.classList.remove("bg-green-50");
          }
        }, 200);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
    setIsTyping(e.target.value.length > 0);
  };

  const handleEmojiClick = (emojiData: any) => {
    setMessage((prev) => prev + emojiData.emoji);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEmojiPicker]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const isDisabled = !message.trim();

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="flex items-end space-x-2 sm:space-x-3">
        {/* Message Input Container */}
        <div className="flex-1 relative">
          {/* Typing Indicator */}
          {isTyping && (
            <div className="absolute -top-6 sm:-top-8 left-2 sm:left-4 text-xs text-gray-500 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm">
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
                <span className="hidden sm:inline">Typing...</span>
                <span className="sm:hidden">...</span>
              </div>
            </div>
          )}

          {/* Input Field */}
          <div className="w-full justify-between flex">
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-white border border-gray-300 rounded-2xl text-sm sm:text-base placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 shadow-sm"
              maxLength={500}
            />

            {/* Character Counter */}
            {message.length > 400 && (
              <div className="absolute -top-6 right-0 text-xs text-gray-500 bg-white/90 px-2 py-1 rounded-full shadow-sm">
                {message.length}/500
              </div>
            )}

            {/* Emoji Button */}
            <button
              type="button"
              className={`p-1 transition-colors ${
                showEmojiPicker
                  ? "text-indigo-500"
                  : "text-gray-400 hover:text-gray-600"
              }`}
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={isDisabled}
          className={`p-2 sm:p-3 rounded-2xl font-medium transition-all duration-200 shadow-sm ${
            isDisabled
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
          }`}
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </form>

      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div ref={emojiPickerRef} className="absolute bottom-16 right-0 sm:right-0 z-50">
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden">
            <EmojiPicker
              onEmojiClick={handleEmojiClick}
              width={window.innerWidth < 640 ? Math.min(280, window.innerWidth - 32) : 320}
              height={window.innerWidth < 640 ? 350 : 400}
              previewConfig={{
                showPreview: false,
              }}
              skinTonesDisabled
              searchDisabled={false}
              categories={[
                "suggested",
                "smileys_people",
                "animals_nature",
                "food_drink",
                "travel_places",
                "activities",
                "objects",
                "symbols",
                "flags",
              ]}
            />
          </div>
        </div>
      )}
    </div>
  );
}
