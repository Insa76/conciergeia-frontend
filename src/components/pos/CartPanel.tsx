import { useState } from "react";
import { useToast } from "../../components/ui/ToastProvider";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import EmptyState from "../../components/ui/EmptyState";

export default function CartPanel({
  cart,
  onCharge,
  onClear,
  loading
}: any) {

  const toast = useToast();

  const [confirmOpen, setConfirmOpen] = useState(false);

  const total = cart.reduce(
    (acc: number, i: any) => acc + i.price * i.qty,
    0
  );

  /* =========================
     acciones
  ========================== */

  const handleCharge = async () => {
    await onCharge();
    toast.show("Pago registrado");
  };

  const handleClear = () => {
    setConfirmOpen(true);
  };

  const confirmClear = () => {
    onClear();
    setConfirmOpen(false);
    toast.show("Venta cancelada", "info");
  };

  /* ========================= */

  return (
    <>
      <div className="cart card">

        <h2>Cuenta</h2>

        <div className="items">

          {cart.length === 0 && (
            <EmptyState text="Sin productos agregados" />
          )}

          {cart.map((item: any, i: number) => (
            <div key={i} className="item kiosk-row">

              <span>
                {item.name} x{item.qty}
              </span>

              <strong>
                ${(item.price * item.qty).toFixed(2)}
              </strong>

            </div>
          ))}

        </div>

        <div className="total">
          Total: ${total.toFixed(2)}
        </div>

        {/* botones grandes táctiles */}
        <button
          className="charge kiosk-btn kiosk-btn-big btn btn-primary"
          onClick={handleCharge}
          disabled={loading}
        >
          {loading ? "Cobrando..." : "CO‍BRAR"}
        </button>

        <button
          className="clear kiosk-btn btn btn-danger"
          onClick={handleClear}
        >
          Cancelar venta
        </button>

      </div>

      <ConfirmDialog
        open={confirmOpen}
        text="¿Cancelar venta actual?"
        onConfirm={confirmClear}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
