import { useEffect, useState } from "react";
import api from "../../api/api";
import StaffHeader from "../../layout/StaffHeader";

export default function HousekeepingPage(){

  const [rooms,setRooms]=useState([]);

  const load = () =>
    api.get("/rooms").then(r=>setRooms(r.data));

  useEffect(()=>{ load(); },[]);

  const update = async(id,status)=>{
    await api.post(`/rooms/${id}/status`,{status});
    load();
  };

  const statuses = ["dirty","cleaning","ready"];

  return (
    <div>

      <StaffHeader title="Housekeeping" />

      <div className="kiosk-grid">

        {statuses.map(s=>(
          <div key={s} className="card">

            <h3>{s.toUpperCase()}</h3>

            {rooms
              .filter(r=>r.status===s)
              .map(r=>(
                <button
                  key={r.id}
                  className="product-btn"
                  onClick={()=>update(
                    r.id,
                    s==="dirty" ? "cleaning" :
                    s==="cleaning" ? "ready" : "free"
                  )}
                >
                  Hab {r.number}
                </button>
              ))
            }

          </div>
        ))}

      </div>
    </div>
  );
}
