import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/api";
import GuestHeader from "../components/GuestHeader";

export default function GuestConcierge(){

  const { room } = useParams();

  const [quick,setQuick]=useState([]);
  const [msgs,setMsgs]=useState([]);
  const [text,setText]=useState("");

  /* quick actions */
  useEffect(()=>{
    api
      .get(`/concierge/quick/${room}`)
      .then(r=>setQuick(r.data))
      .catch(()=>setQuick([]));
  },[room]);


  const ask = async (msg=text) => {

    if(!msg.trim()) return;

    const res = await api.post(`/ai/chat/${room}`, {
      message: msg
    });

    setMsgs(m=>[
      ...m,
      {from:"guest",text:msg},
      {from:"bot",text:res.data.reply}
    ]);

    setText("");
  };


  return (
    <div className="card">

      <GuestHeader title="Asistente IA" />

      {/* quick buttons */}
      <div className="kiosk-grid">
        {quick.map(q=>(
          <button
            key={q.id}
            className="product-btn"
            onClick={()=>ask(q.label)}   // 🔥 envía directo
          >
            {q.label}
          </button>
        ))}
      </div>


      {/* chat */}
      <div style={{marginTop:20}}>
        {msgs.map((m,i)=>(
          <div key={i} className={`msg ${m.from}`}>
            {m.text}
          </div>
        ))}
      </div>


      <input
        value={text}
        onChange={e=>setText(e.target.value)}
        onKeyDown={e=>e.key==="Enter" && ask()}
        placeholder="Escribí tu consulta..."
      />

    </div>
  );
}
