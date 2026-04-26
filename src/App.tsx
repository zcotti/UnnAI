import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.scss";
import { Sidebar, ThemeToggle } from "./components";
import { useChats } from "./hooks";
import { NewChatPage, SpacesPage } from "./pages";

function App() {
  const {
    activeChat,
    activeChatId,
    chats,
    createNewChat,
    isAnswering,
    selectChat,
    sendMessage,
  } = useChats();

  return (
    <Router>
      <div className="app-container">
        <Sidebar
          chats={chats}
          activeChatId={activeChatId}
          onNewChat={createNewChat}
          onSelectChat={selectChat}
        />

        <main className="main-content">
          <ThemeToggle />
          <Routes>
            <Route
              path="/"
              element={
                <NewChatPage
                  messages={activeChat?.messages ?? []}
                  isAnswering={isAnswering}
                  onSend={sendMessage}
                />
              }
            />
            <Route
              path="/new-chat"
              element={
                <NewChatPage
                  messages={activeChat?.messages ?? []}
                  isAnswering={isAnswering}
                  onSend={sendMessage}
                />
              }
            />
            <Route path="/spaces" element={<SpacesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
