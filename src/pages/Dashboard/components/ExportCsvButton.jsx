import { useState } from "react";
import api from "../../../api/api";
import { useToast } from "../../../components/ui/ToastProvider";

export default function ExportCsvButton() {
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const download = async () => {
    try {
      setLoading(true);

      const res = await api.get("/reports/sales-csv", {
        responseType: "blob"
      });

      // nombre con fecha automática
      const today = new Date().toISOString().slice(0, 10);

      const url = window.URL.createObjectURL(new Blob([res.data]));

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `ventas-${today}.csv`);

      document.body.appendChild(link);
      link.click();
      link.remove();

      toast.show("CSV descargado correctamente");

    } catch (err) {
      console.error(err);
      toast.show("Error exportando CSV", "error");
    }

    setLoading(false);
  };

  return (
    <button
      onClick={download}
      disabled={loading}
      className="btn btn-primary"
    >
      {loading ? "Generando..." : "Exportar CSV"}
    </button>
  );
}
