import { useEffect, useState } from "react";
import api from "../../api/api";

/* componentes viejos (los mantenemos) */
import StatCard from "../../components/dashboard/StatCard";
import TopProducts from "../../components/dashboard/TopProducts";
import RecentTransactions from "../../components/dashboard/RecentTransactions";

/* nuevos */
import ExportCsvButton from "./components/ExportCsvButton";
import InsightsCard from "./components/InsightsCard";
import SmartStatsGrid from "./components/SmartStatsGrid";
import Skeleton from "../../components/ui/Skeleton";

import "../../components/dashboard/Dashboard.css";

export default function DashboardPage() {

  const [ordersStats, setOrdersStats] = useState(null);
  const [insightsData, setInsightsData] = useState(null);

  /* =========================
     LOAD DATA
  ========================= */

  useEffect(() => {

    const load = async () => {
      try {

        /* pedidos del día (para tablas viejas) */
        const ordersRes = await api.get("/pos/today");
        const orders = ordersRes.data;

        const total = orders.reduce((a, o) => a + Number(o.total), 0);
        const count = orders.length;
        const avg = count ? Math.round(total / count) : 0;

        setOrdersStats({ total, count, avg, orders });

        /* insights IA nuevos */
        const insightsRes = await api.get("/insights/today");
        setInsightsData(insightsRes.data);

      } catch (err) {
        console.error(err);
      }
    };

    load();

  }, []);

  /* =========================
     LOADING
  ========================= */

  if (!ordersStats || !insightsData) {
    return (
      <div className="page">
        <Skeleton height={180} />
        <Skeleton height={260} />
      </div>
    );
  }

  /* =========================
     UI
  ========================= */

  return (
    <div className="page fade-in">

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2 style={{ fontSize: 22 }}>Dashboard</h2>
        <ExportCsvButton />
      </div>


      {/* ===== NUEVO GRID INTELIGENTE (IA) ===== */}
      <SmartStatsGrid stats={insightsData} />

      <InsightsCard insights={insightsData.insights} />


      {/* ===== MÉTRICAS CLÁSICAS (compatibilidad) ===== */}
      <div className="stats-grid">

        <StatCard title="Ventas hoy" value={`$${ordersStats.total}`} />
        <StatCard title="Transacciones" value={ordersStats.count} />
        <StatCard title="Ticket promedio" value={`$${ordersStats.avg}`} />

      </div>


      {/* ===== TABLAS ===== */}
      <div className="bottom-grid">

        <TopProducts orders={ordersStats.orders} />
        <RecentTransactions orders={ordersStats.orders} />

      </div>

    </div>
  );
}
