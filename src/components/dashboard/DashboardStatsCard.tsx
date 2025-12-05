interface Props {
  title: string;
  total: string;
  crescimento: string;
  comparativo: string;
}

export function DashboardStatsCard({ title, total, crescimento, comparativo }: Props) {
  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>

      <p className="text-3xl font-bold">{total}</p>

      <p className="text-green-600 text-sm">
        Crescimento mensal: {crescimento}
      </p>

      <p className={`text-sm ${Number(comparativo) >= 0 ? "text-green-600" : "text-red-600"}`}>
        Comparado ao mês anterior: {comparativo}
      </p>
    </div>
  );
}
