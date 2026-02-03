import { useState } from "react";
import api from "../../api/api";
import "./assistant.css";

export default function AssistantWidget() {

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const send = async () => {
    if (!input) return;

    const userMsg = { from: "user", text: input };
    setMessages(m => [...m, userMsg]);

    const res = await api.post("/assistant/ask", { message: input });

    setMessages(m => [...m, userMsg, { from:"bot", text: res.data.reply }]);

    setInput("");
  };

  return (
    <div className="assistant">

      <button
        className="assistant-fab"
        onClick={() => setOpen(!open)}
      >
        🤖
      </button>

      {open && (
        <div className="assistant-box">

          <div className="assistant-messages">
            {messages.map((m,i)=>(
              <div key={i} className={`msg ${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="assistant-input">
            <input
              value={input}
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter" && send()}
              placeholder="Preguntame algo..."
            />
          </div>

        </div>
      )}
    </div>
  );
}
