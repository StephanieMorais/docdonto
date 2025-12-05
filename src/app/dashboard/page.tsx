import { ConsultaCard } from "@/components/dashboard/ConsultaCard";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { DashboardStatsCard } from "@/components/dashboard/DashboardStatsCard";
import { ProximaConsultaCard } from "@/components/dashboard/ProximaConsultaCard";

export default function DashboardPage() {
  return (
    <div className="space-y-8 p-6">

      {/* ===== CARDS SUPERIORES (4 COLS) ===== */}
      <div className="grid grid-cols-4 gap-6">
        <DashboardCard title="Agenda" value="12" />
        <DashboardCard title="Receituário" value="32" />
        <DashboardCard title="Orçamentos" value="18" />
        
        <DashboardStatsCard 
          title="Pacientes"
          total="142"
          crescimento="+12"
          comparativo="+8"
        />
      </div>

      {/* ===== GRID INFERIOR 2/3 + 1/3 ===== */}
      <div className="grid grid-cols-3 gap-6">
        
        {/* ÚLTIMAS CONSULTAS — ocupa 2 colunas */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4 col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Últimas consultas</h2>
            <button className="text-blue-600 hover:underline">
              Ver todos &gt;
            </button>
          </div>

          <div className="space-y-3">
            <ConsultaCard />
            <ConsultaCard />
            <ConsultaCard />
          </div>
        </div>

        {/* PRÓXIMAS CONSULTAS — ocupa 1 coluna */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold">Próximas consultas</h2>

          <div className="space-y-3">
            <ProximaConsultaCard />
            <ProximaConsultaCard />
            <ProximaConsultaCard />
          </div>
        </div>

      </div>

    </div>
  );
}
