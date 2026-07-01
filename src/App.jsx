import { useState, useRef } from "react";

import Home from "./pages/Home";
import Karute from "./pages/Karute";
import Result from "./pages/Result";
import Chat from "./pages/Chat";
import Menu from "./pages/Menu";
import List from "./pages/List";

export default function App() {
  const [page, setPage] = useState("home");

  const [role, setRole] = useState("");
  const [userName, setUserName] = useState("");
  const [careLog, setCareLog] = useState({});
  const [messages, setMessages] = useState([]);

  const [showMenu, setShowMenu] = useState(false);
  const pressTimer = useRef(null);

  const handlePressStart = () => {
    if (page !== "home") return;
    pressTimer.current = setTimeout(() => {
      setShowMenu(true);
    }, 800);
  };

  const handlePressEnd = () => {
    clearTimeout(pressTimer.current);
  };

  return (
    <div style={{ position: "relative" }}>
      {page === "home" && (
        <>
          <div
            onMouseDown={handlePressStart}
            onMouseUp={handlePressEnd}
            onTouchStart={handlePressStart}
            onTouchEnd={handlePressEnd}
            style={{
              position: "absolute",
              top: 0,
              width: "100%",
              height: 60,
              zIndex: 10,
            }}
          />

          <div
            onClick={() => setShowMenu(true)}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              fontSize: 20,
              cursor: "pointer",
              zIndex: 20,
            }}
          >
            ●
          </div>
        </>
      )}

      {page === "home" && (
        <Home
          setPage={setPage}
          setRole={setRole}
          setUserName={setUserName}
        />
      )}

      {page === "karute" && (
        <Karute
          setPage={setPage}
          userName={userName}
          setCareLog={setCareLog}
        />
      )}

      {page === "chat" && (
        <Chat
          setPage={setPage}
          userName={userName}
          careLog={careLog}
          messages={messages}
          setMessages={setMessages}
        />
      )}

      {page === "result" && (
        <Result
          setPage={setPage}
          userName={userName}
          careLog={careLog}
          messages={messages}
        />
      )}

      {page === "list" && <List setPage={setPage} />}

      {showMenu && (
        <Menu
          setPage={setPage}
          setShow={setShowMenu}
        />
      )}
    </div>
  );
}