import DashboardLayout from "@/components/layout/DashboardLayout";
import KpiCard from "@/components/dashboard/KpiCard";
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments";
import PrescriptionSummary from "@/components/dashboard/PrescriptionSummary";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* KPIS */}
        <div className="grid grid-cols-4 gap-4">
          <KpiCard title="Pacientes" value={128} />
          <KpiCard title="Agendamentos" value={14} />
          <KpiCard title="Receituários" value={12} />
          <KpiCard title="Orçamentos Pendentes" value={6} />
        </div>

          <div className="text-blue-600 text-3xl">Tailwind funcionando ✔️</div>
        {/* SECTIONS */}
        <div className="grid grid-cols-2 gap-6">
          <UpcomingAppointments />
          <PrescriptionSummary />
        </div>
      </div>
    </DashboardLayout>
  );
}
