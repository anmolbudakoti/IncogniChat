import React, { useEffect, useState } from "react";
import { Socket } from "socket.io-client";

interface UserListProps {
  socket: Socket;
}

// Function to generate avatar initials
const getInitials = (name: string) => {
  return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

// Function to generate consistent colors for users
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

export default function UserList({ socket }: UserListProps) {
  const [users, setUsers] = useState<string[]>([]);

  useEffect(() => {
    if (!socket) return;

    const handleUserList = (usersList: string[]) => {
      setUsers(usersList);
    };

    socket.on("userList", handleUserList);

    return () => {
      socket.off("userList", handleUserList);
    };
  }, [socket]);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-2 pb-1 sm:p-4 sm:pb-2 lg:p-6 lg:pb-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-800 sm:text-lg lg:text-xl">
            Online Users
          </h3>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs sm:text-sm font-medium text-gray-600">{users.length}</span>
          </div>
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto px-1 sm:px-2 lg:px-4">
        {users.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-24 sm:h-32 text-center px-2">
            <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-6 sm:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
              </svg>
            </div>
            <p className="text-xs sm:text-sm text-gray-500">Waiting for users...</p>
          </div>
        ) : (
          <div className="space-y-1 sm:space-y-2 pb-2 sm:pb-4">
            {users.map((user, index) => (
              <div
                key={index}
                className="group flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-all duration-200 hover:shadow-sm border border-transparent hover:border-gray-200/50"
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-gradient-to-br ${getUserColor(user)} rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200`}>
                  <span className="text-white font-semibold text-xs sm:text-sm lg:text-base">
                    {getInitials(user)}
                  </span>
                </div>

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-1 sm:space-x-2">
                    <p className="text-xs sm:text-sm lg:text-base font-medium text-gray-800 truncate">
                      {user}
                    </p>
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-400 rounded-full flex-shrink-0"></div>
                  </div>
                  <p className="text-xs text-gray-500 hidden sm:block">Active now</p>
                </div>

                {/* Hover indicator - hidden on mobile */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:block">
                  <div className="w-1 h-6 sm:h-8 bg-gradient-to-b from-indigo-400 to-purple-500 rounded-full"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Stats - Desktop only */}
      <div className="hidden lg:block p-4 pt-2 border-t border-gray-200/50">
        <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>{users.length} online</span>
          </div>
          <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
          <span>Real-time chat</span>
        </div>
      </div>
    </div>
  );
}
