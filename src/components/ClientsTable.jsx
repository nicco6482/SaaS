import { Pencil, Trash2 } from 'lucide-react';
import Badge from './Badge';

export default function ClientsTable({ clients }) {
  if (!clients.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 bg-white dark:bg-slate-900 text-center text-slate-500 dark:text-slate-300">
        Aún no hay clientes cargados.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-card">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-300">
          <tr>
            <th className="text-left px-5 py-3 font-medium">Empresa</th>
            <th className="text-left px-5 py-3 font-medium hidden md:table-cell">Contacto</th>
            <th className="text-left px-5 py-3 font-medium hidden lg:table-cell">Correo</th>
            <th className="text-left px-5 py-3 font-medium">Estado</th>
            <th className="text-right px-5 py-3 font-medium">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition">
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-brand/10 text-brand font-semibold flex items-center justify-center">
                    {client.company.slice(0, 1)}
                  </span>
                  <span className="font-semibold">{client.company}</span>
                </div>
              </td>
              <td className="px-5 py-4 hidden md:table-cell">{client.contact}</td>
              <td className="px-5 py-4 hidden lg:table-cell text-slate-500 dark:text-slate-400">{client.email}</td>
              <td className="px-5 py-4">
                <Badge label={client.status} />
              </td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-2">
                  <button type="button" className="h-8 w-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center" aria-label={`Editar ${client.company}`}>
                    <Pencil size={15} />
                  </button>
                  <button type="button" className="h-8 w-8 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 flex items-center justify-center" aria-label={`Eliminar ${client.company}`}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
