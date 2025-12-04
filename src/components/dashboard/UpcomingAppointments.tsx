export default function UpcomingAppointments() {
  const appointments = [
    { name: "Ana Souza", date: "12/08/2025", time: "14:00h" },
    { name: "Pedro Lima", date: "13/08/2025", time: "10:30h" },
  ];

  return (
    <div className="bg-white shadow rounded-xl p-4 border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Próximos Atendimentos</h3>

      <ul className="space-y-2">
        {appointments.map((item, index) => (
          <li key={index} className="flex items-center justify-between border-b last:border-none pb-2">
            <span className="font-medium">{item.name}</span>
            <span className="text-sm text-gray-600">{item.date} às {item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
