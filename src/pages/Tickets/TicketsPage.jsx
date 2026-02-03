import { useEffect, useState } from "react";
import api from "../../api/api";
import StaffHeader from "../../layout/StaffHeader";

export default function TicketsPage(){

  const [tickets,setTickets]=useState([]);

  const load=()=>api.get("/tickets").then(r=>setTickets(r.data));

  useEffect(()=>{ load(); },[]);

  const update = async(id,status)=>{
    await api.post(`/tickets/${id}/status`,{status});
    load();
  };

  return (
    <div className="page">

      <h2>Tickets mantenimiento</h2>

      {tickets.map(t=>(
        <div key={t.id} className="card">

          Hab {t.room} — {t.type}

          <select
            value={t.status}
            onChange={e=>update(t.id,e.target.value)}
          >
            <option value="open">Abierto</option>
            <option value="in-progress">En progreso</option>
            <option value="done">Resuelto</option>
          </select>

        </div>
      ))}

    </div>
  );
}
