import GuestsList from "./components/GuestsList";
import "./Checkout.css";

export default function CheckoutPage() {
  return (
    <div className="checkout-page">
      <h2>Checkout huéspedes</h2>
      <GuestsList />
    </div>
  );
}
