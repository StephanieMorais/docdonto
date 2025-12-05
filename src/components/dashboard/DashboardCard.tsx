interface Props {
  title: string;
  value: string;
}

export function DashboardCard({ title, value }: Props) {
  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm">
      <h3 className="text-sm text-gray-500">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}
