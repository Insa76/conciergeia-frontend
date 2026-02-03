import { useEffect, useState } from "react";
import api from "../../api/api";

export default function StaffInbox(){

  const [rooms,setRooms]=useState([]);

  useEffect(()=>{
    api.get("/chat/staff").then(r=>setRooms(r.data));
  },[]);

  return (
    <div className="card">
      <h3>Mensajes huéspedes</h3>

      {rooms.map(r=>(
        <a key={r.room} href={`/g/${r.room}/chat`}>
          Hab {r.room}
        </a>
      ))}
    </div>
  );
}
