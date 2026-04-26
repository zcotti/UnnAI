import "./App.css";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SpacesPage } from "./pages/Spaces/SpacesPage";
import { NewChatPage } from "./pages/NewChatPage/NewChatPage";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<NewChatPage />} />
            <Route path="/new-chat" element={<NewChatPage />} />
            <Route path="/spaces" element={<SpacesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
