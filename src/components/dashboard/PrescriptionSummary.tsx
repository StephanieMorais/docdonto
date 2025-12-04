export default function PrescriptionSummary() {
  const total = 12;

  return (
    <div className="bg-white shadow rounded-xl p-4 border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">Receituários Emitidos</h3>
      <p className="text-4xl font-bold text-green-700">{total}</p>
      <p className="text-sm text-gray-600 mt-2">Nos últimos 30 dias</p>
    </div>
  );
}
