interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md px-4 py-6 border-r border-gray-200">
        <h2 className="text-2xl font-bold mb-10 text-blue-600 tracking-tight">
          DocDonto
        </h2>
          <nav className="flex flex-col gap-3">
            <a href="/dashboard" className="hover:bg-blue-50 px-3 py-2 rounded-md font-medium text-gray-700 hover:text-blue-600">
              Dashboard
            </a>

            <a href="/patients" className="hover:bg-blue-50 px-3 py-2 rounded-md font-medium text-gray-700 hover:text-blue-600">
              Pacientes
            </a>

            <a href="/agenda" className="hover:bg-blue-50 px-3 py-2 rounded-md font-medium text-gray-700 hover:text-blue-600">
              Agenda
            </a>
            
            <a href="/receituario" className="hover:bg-blue-50 px-3 py-2 rounded-md font-medium text-gray-700 hover:text-blue-600">
              Receituário
            </a>

            <a href="/orcamento" className="hover:bg-blue-50 px-3 py-2 rounded-md font-medium text-gray-700 hover:text-blue-600">
              Orçamentos
            </a>
          </nav>
      </aside>


      {/* Conteúdo */}
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  );
}
