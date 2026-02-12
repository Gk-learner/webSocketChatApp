import { useEffect, useState } from "react";
import { socket } from "./socket";

function App() {
 const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    socket.connect();

    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
      socket.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() !== "") {
      const messageData = {
        user: username,
        text: message,
        time: new Date().toLocaleTimeString(),
      };

      socket.emit("send_message", messageData);
      setMessage("");
    }
  };
if (!joined) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Enter Chat with WebSockets</h2>
        <input
        style={{ marginRight: 10 , textTransform: 'capitalize', }}
          placeholder="Enter username..."
          value={username}
          onChange={(e) => setUsername(e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1))}
        />
        <button onClick={() => setJoined(true)}>Join</button>
      </div>
    );
  }
  return (
     <div style={{ padding: 20 }}>
      <h2>WebSocket Chat</h2>

      <div style={{ marginBottom: 10 }}>
        Logged in as: <strong>{username}</strong>
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={sendMessage}>Send</button>

      <div style={{ marginTop: 20 }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ marginBottom: 10 }}>
            <strong>{msg.user}</strong> ({msg.time}):
            <div>{msg.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
