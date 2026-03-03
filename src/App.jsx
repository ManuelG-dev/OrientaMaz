import { useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hola 👋 Soy OrientaMaz. Estoy aquí para ayudarte a elegir tu carrera." }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", text: input }]);
    setInput("");

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "Estoy analizando tu perfil..." }
      ]);
    }, 800);
  };

  const quickOption = (text) => {
    setInput(text);
  };

  return (
    <div className="app-container">
      
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>OrientaMaz</h2>

        <button onClick={() => quickOption("Quiero hacer un test vocacional")}>
          🎯 Test Vocacional
        </button>

        <button onClick={() => quickOption("Ver todas las carreras disponibles")}>
          📚 Ver Carreras
        </button>

        <button onClick={() => quickOption("Qué carreras tienen más campo laboral")}>
          💼 Campo Laboral
        </button>

        <button onClick={() => quickOption("Plan de estudios de informática")}>
          🧠 Plan de Estudios
        </button>
      </div>

      {/* CHAT SECTION */}
      <div className="chat-section">
        <h1>OrientaMaz</h1>

        <div className="chat-box">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.role === "user" ? "user" : "bot"}`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Pregunta lo que quieras..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>➤</button>
        </div>
      </div>

    </div>
  );
}

export default App;