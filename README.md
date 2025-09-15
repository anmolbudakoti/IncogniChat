# Socket Chat App 💬

A real-time chat application built with React (TypeScript) frontend and Node.js backend using Socket.IO for WebSocket communication.

## 🚀 Features

- **Real-time messaging** - Instant message delivery using WebSockets
- **User management** - See who's online in real-time
- **Join/Leave notifications** - Get notified when users join or leave
- **Responsive design** - Clean and functional UI
- **TypeScript support** - Full type safety on frontend
- **Separated architecture** - Independent frontend and backend services

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.IO** - Real-time communication
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Socket.IO Client** - WebSocket client
- **React Router** - Navigation
- **Tailwind CSS** - Styling framework

## 📁 Project Structure

```
Socket-chat-app/
├── backend/                 # Node.js backend
│   ├── node_modules/
│   ├── .env                # Environment variables
│   ├── package.json        # Backend dependencies
│   └── server.js          # Express + Socket.IO server
│
├── frontend/               # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── ChatWindow.tsx
│   │   │   ├── MessageFrom.tsx
│   │   │   └── UserList.tsx
│   │   ├── hooks/          # Custom hooks
│   │   │   └── useSocket.ts
│   │   ├── pages/          # Page components
│   │   │   └── ChatScreen.tsx
│   │   ├── App.tsx         # Main App component
│   │   ├── App.css         # Styles
│   │   └── main.tsx        # Entry point
│   ├── .env                # Frontend environment variables
│   ├── package.json        # Frontend dependencies
│   └── vite.config.ts      # Vite configuration
│
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **pnpm**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Socket-chat-app
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   # or if using pnpm
   pnpm install
   ```

### Environment Configuration

#### Backend (.env)
Create `backend/.env`:
```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

#### Frontend (.env)
Create `frontend/.env`:
```env
VITE_SOCKET_URL=http://localhost:3000
```

### Running the Application

#### Option 1: Start Both Services Separately

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Server will run on `http://localhost:3000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

#### Option 2: Start Backend in Development Mode
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### 🌐 Usage

1. Open your browser and navigate to `http://localhost:5173`
2. Enter your username when prompted
3. Start chatting with other users in real-time!
4. Open multiple browser tabs/windows to simulate multiple users

## 🔧 Available Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🏗️ Architecture

### Backend (server.js)
- **Express server** setup with HTTP
- **Socket.IO** integration with CORS configuration
- **User management** using Set data structure
- **Event handlers** for:
  - User join/leave
  - Message broadcasting
  - User list updates

### Frontend Components

#### ChatScreen (Main Page)
- Manages socket connection using custom hook
- Handles user authentication (username prompt)
- Renders all chat components

#### useSocket (Custom Hook)
- Manages Socket.IO connection lifecycle
- Provides connection status
- Handles reconnection logic

#### ChatWindow
- Displays chat messages and notifications
- Auto-scrolls to latest messages
- Handles different message types

#### UserList
- Shows currently online users
- Updates in real-time

#### MessageFrom
- Controlled form for sending messages
- Handles message submission

## 🔒 Security Features

- **CORS protection** - Configurable allowed origins
- **Input validation** - Message trimming and validation
- **Environment variables** - Sensitive configuration externalized

## 🐛 Troubleshooting

### Common Issues

1. **"Connecting..." shows indefinitely**
   - Ensure backend server is running on port 3000
   - Check that `VITE_SOCKET_URL` matches backend URL
   - Check browser console for connection errors

2. **Port 3000 already in use**
   - Kill existing processes on port 3000
   - Or change PORT in `backend/.env`

3. **CORS errors**
   - Verify `CORS_ORIGIN` in backend `.env` matches frontend URL
   - Check that both servers are running

4. **Messages not sending**
   - Check browser console for errors
   - Verify socket connection is established
   - Check backend logs

## 🔄 Development Workflow

1. **Making Changes**
   - Backend: Server auto-restarts with `npm run dev`
   - Frontend: Hot reload with Vite

2. **Adding Features**
   - New socket events: Add to both backend server and frontend components
   - New UI components: Create in `frontend/src/components/`
   - New pages: Add to `frontend/src/pages/`

## 📝 API Documentation

### Socket Events

#### Client → Server
- `join` - User joins chat with username
- `chatMessage` - Send chat message `{username, text}`

#### Server → Client
- `userJoined` - New user joined `username`
- `userLeft` - User left `username`
- `userList` - Updated user list `string[]`
- `chatMessage` - New message `{username, text}`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Chatting! 🎉**