"use client";
import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import AddPatientModal from "@/components/patients/AddPatientModal";


export default function PatientsPage() {
  const [isFilterOpen, setFilterOpen] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-700">Pacientes</h1>

        <div className="flex gap-3">
          <button
            onClick={() => setFilterOpen(true)}
            className="border px-4 py-2 rounded-md hover:bg-gray-50"
          >
            🔍 Filtros
          </button>

          <button
            onClick={() => setModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            + Novo Paciente
          </button>
        </div>
      </div>

      {/* TABELA */}
      <div className="bg-white border rounded-lg p-4 shadow-sm">
        <p>Tabela virá aqui...</p>
      </div>

      {/* MODAL NOVO PACIENTE */}
      {isModalOpen && <AddPatientModal onClose={() => setModalOpen(false)} />}

      {/* SIDEBAR FILTRO */}
      {isFilterOpen && (
        <div className="fixed inset-0 bg-black/30 flex justify-end">
          <aside className="bg-white h-full w-[350px] p-6">
            <h2 className="text-lg font-semibold mb-4">Filtros</h2>

            <p>Campos do filtro virão aqui...</p>

            <button
              className="mt-4 bg-gray-600 text-white w-full py-2 rounded-md"
              onClick={() => setFilterOpen(false)}
            >
              Fechar filtro
            </button>
          </aside>
        </div>
      )}
    </DashboardLayout>
  );
}
