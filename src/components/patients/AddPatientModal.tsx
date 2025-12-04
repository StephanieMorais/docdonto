"use client";
import { Dispatch, SetStateAction } from "react";

interface AddPatientModalProps {
  onClose: () => void;
}

export default function AddPatientModal({ onClose }: AddPatientModalProps) {
  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-[750px] max-h-[90vh] overflow-y-auto shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Novo Paciente
        </h2>

        {/* FORM */}
        <form className="grid grid-cols-2 gap-4">

          {/* Informações pessoais */}
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">Nome completo</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">CPF</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">Data de nascimento</span>
            <input type="date" className="input-base" />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">Estado civil</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1 col-span-2">
            <span className="text-sm font-medium text-gray-600">Profissão</span>
            <input type="text" className="input-base" />
          </label>

          {/* Contato */}
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">Telefone</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">E-mail</span>
            <input type="email" className="input-base" />
          </label>

          {/* Endereço */}
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">CEP</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">Cidade</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">UF</span>
            <input type="text" className="input-base" />
          </label>

          <label className="flex flex-col gap-1 col-span-2">
            <span className="text-sm font-medium text-gray-600">Endereço</span>
            <input type="text" className="input-base" />
          </label>

        </form>

        {/* FOOTER BUTTONS */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border text-gray-600 hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white"
          >
            Salvar Paciente
          </button>
        </div>
      </div>
    </div>
  );
}
