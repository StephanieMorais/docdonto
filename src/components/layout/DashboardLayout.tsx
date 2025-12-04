import Link from "next/link";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-60 bg-white border-r p-5">
        <h2 className="font-bold text-xl text-gray-700 mb-6">DocDonto</h2>

        <nav className="space-y-3">
          <Link href="/dashboard" className="block text-gray-700 hover:text-blue-600">
            Dashboard
          </Link>

          <Link href="/patients" className="block text-gray-700 hover:text-blue-600">
            Pacientes
          </Link>

          <Link href="/calendar" className="block text-gray-700 hover:text-blue-600">
            Agenda
          </Link>

          <Link href="/prescription" className="block text-gray-700 hover:text-blue-600">
            Receituário
          </Link>

          <Link href="/quote" className="block text-gray-700 hover:text-blue-600">
            Orçamento
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        {children}
      </main>

    </div>
  );
}
