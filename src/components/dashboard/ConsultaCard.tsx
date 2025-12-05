export function ConsultaCard() {
  return (
    <div className="border rounded-lg p-4 flex flex-col">
      <div className="flex justify-between">
        <p className="font-medium">P0001 - Fulano de Tal</p>
        <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">Alta</span>
      </div>

      <p className="text-xs text-gray-500">Cadastro 06/11/2025</p>

      <div className="flex gap-4 text-xs mt-1">
        <span>Consultas: 4</span>
        <span>Receitas: 2</span>
        <span>Dentistas: 1</span>
      </div>
    </div>
  );
}
