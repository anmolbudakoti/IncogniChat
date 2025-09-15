import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";
import MessageFrom from "../components/MessageFrom";
import UsernameModal from "../components/UsernameModal";
import { useState } from "react";
import { useSocket } from "../hooks/useSocket";

export default function ChatScreen() {
  const { socket, isConnected } = useSocket(import.meta.env.VITE_SOCKET_URL || 'https://incogni-chat-nine.vercel.app');
  const [username, setUsername] = useState<string>('');
  const [isJoined, setIsJoined] = useState(false);
  const [, setShowModal] = useState(false);

  // Show modal when connected but not joined
  const shouldShowModal = isConnected && !isJoined;

  const handleUsernameSubmit = (name: string) => {
    if (socket && name.trim()) {
      setUsername(name.trim());
      socket.emit("join", name.trim());
      setIsJoined(true);
      setShowModal(false);
    }
  };

  if (!socket || !isConnected) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="text-center">
          <div className="w-8 h-8 sm:w-10 sm:h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-base sm:text-lg text-gray-600">Connecting to server...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <UsernameModal
        isOpen={shouldShowModal}
        onSubmit={handleUsernameSubmit}
      />
      
      {isJoined ? (
        <div className="flex h-screen">
          {/* Desktop Layout - User List Sidebar */}
          <div className="hidden lg:flex lg:flex-col lg:w-80 xl:w-96 bg-white/80 backdrop-blur-sm border-r border-gray-200/50">
            <div className="flex-1 overflow-hidden">
              <UserList socket={socket} />
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Chat Header */}
            <div className="bg-white/90 backdrop-blur-md border-b border-gray-200/50 p-2 sm:p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
                  <h1 className="text-lg sm:text-xl font-bold text-gray-800 truncate">Socket Chat</h1>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-500 flex-shrink-0">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></div>
                  <span className="hidden sm:inline">Connected as</span>
                  <span className="truncate max-w-24 sm:max-w-none">{username}</span>
                </div>
              </div>
            </div>

            {/* Mobile User List */}
            <div className="lg:hidden bg-white/70 backdrop-blur-sm border-b border-gray-200/30">
              <div className="max-h-32 overflow-y-auto">
                <UserList socket={socket} />
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-hidden">
              <ChatWindow socket={socket} username={username} />
            </div>

            {/* Message Input */}
            <div className="bg-white/90 backdrop-blur-md border-t border-gray-200/50 p-2 sm:p-4">
              <MessageFrom socket={socket} username={username} />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-screen px-4">
          <div className="text-center space-y-3 sm:space-y-4">
            <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center">
              <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-lg sm:text-xl font-medium text-gray-600">Preparing your chat experience...</p>
          </div>
        </div>
      )}
    </div>
  );
}
