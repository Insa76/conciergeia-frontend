import { useState } from "react";
import ProductGrid from "../../components/pos/ProductGrid";
import CartPanel from "../../components/pos/CartPanel";
import WristbandScanner from "../../components/pos/WristbandScanner";
import StaffHeader from "../../layout/StaffHeader";
import api from "../../api/api";
import "./POS.css";


type CartItem = {
  id: number;
  name: string;
  price: number;
  qty: number;
};

type Guest = {
  id: number;
  name: string;
  room: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
};


export default function POSPage() {

  const [uid, setUID] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [guest, setGuest] = useState<Guest | null>(null);


  /* ========================= */
  const handleScan = async (scannedUID: string) => {
    try {
      const res = await api.get(`/guest/by-wristband/${scannedUID}`);

      setUID(scannedUID);
      setGuest(res.data);

    } catch {
      alert("Pulsera no registrada");
    }
  };


  const addToCart = (product: Product) => {
    const exists = cart.find(p => p.id === product.id);

    if (exists) {
      setCart(cart.map(p =>
        p.id === product.id ? { ...p, qty: p.qty + 1 } : p
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };


  const clear = () => {
    setCart([]);
    setUID(null);
    setGuest(null);
  };


  const charge = async () => {
    if (!uid || cart.length === 0) return;

    setLoading(true);

    try {
      const { data } = await api.post("/pos/charge", {
        uid,
        items: cart
      });

      alert(`Cobrado $${data.total} a Habitación ${data.room}`);
      clear();

    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="pos-layout">

      <div className="left">
        <WristbandScanner onScan={handleScan} />

        {guest && (
          <div className="guest-badge">
            Hab {guest.room} — {guest.name}
          </div>
        )}

        <ProductGrid onAdd={addToCart} />
      </div>

      <CartPanel
        cart={cart}
        onCharge={charge}
        onClear={clear}
        loading={loading}
      />

    </div>
  );
}
