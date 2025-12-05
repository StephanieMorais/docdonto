export function ProximaConsultaCard() {
  return (
    <div className="flex items-center justify-between border rounded-lg p-4">

      <div className="flex flex-col">
        <span className="font-medium">Maria Aparecida</span>
        <span className="text-xs text-gray-500">Implante molar superior</span>
      </div>

      <div className="text-right text-xs text-gray-600">
        <p>Hoje, 17:30</p>
        <span className="text-orange-500 font-medium">🔶 Média</span>
        <p className="flex justify-end items-center gap-1">
          ⏱ 1h
        </p>
      </div>
    </div>
  );
}
