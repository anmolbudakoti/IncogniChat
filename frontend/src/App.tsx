import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ChatScreen from "./pages/ChatScreen";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ChatScreen />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
