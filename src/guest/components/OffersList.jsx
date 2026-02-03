import { useEffect, useState } from "react";
import api from "../../api/api";

export default function OffersList({ room }){

  const [offers,setOffers]=useState([]);

  useEffect(()=>{
    api.get(`/offers/room/${room}`).then(r=>setOffers(r.data));
  },[room]);

  if(!offers.length) return null;

  return (
    <div style={{marginBottom:20}}>

      {offers.map((o,i)=>(
        <div key={i} className="card" style={{marginBottom:10}}>
          ✨ {o.title}
          <button className="kiosk-btn">{o.action}</button>
        </div>
      ))}

    </div>
  );
}
