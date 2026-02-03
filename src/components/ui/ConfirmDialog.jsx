export default function ConfirmDialog({ open, text, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <p>{text}</p>

        <div className="buttons">
          <button className="btn btn-danger" onClick={onConfirm}>
            Confirmar
          </button>
          <button onClick={onCancel}>
            Cancelar
          </button>
        </div>

      </div>
    </div>
  );
}
