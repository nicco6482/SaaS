import { useState } from 'react';
import { Plus } from 'lucide-react';
import ClientsTable from '../components/ClientsTable';
import Modal from '../components/Modal';
import PageHeader from '../components/PageHeader';

const initialForm = { company: '', contact: '', email: '', status: 'Prospecto' };

export default function ClientsPage({ clients, setClients }) {
  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState(initialForm);

  const onSubmit = (e) => {
    e.preventDefault();
    setClients((prev) => [{ id: Date.now(), ...form }, ...prev]);
    setForm(initialForm);
    setOpenModal(false);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Clientes"
        description="Gestión centralizada de cuentas, contactos y estado comercial."
        meta={`${clients.length} registros`}
        action={(
          <button
            type="button"
            onClick={() => setOpenModal(true)}
            className="h-11 px-5 rounded-xl bg-brand text-white font-semibold inline-flex items-center gap-2 hover:brightness-110 transition"
          >
            <Plus size={16} /> Nuevo cliente
          </button>
        )}
      />
      <ClientsTable clients={clients} />
      <Modal open={openModal} title="Crear cliente" onClose={() => setOpenModal(false)}>
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            required
            placeholder="Empresa"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
          />
          <input
            required
            placeholder="Persona de contacto"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
          />
          <input
            required
            type="email"
            placeholder="Correo electrónico"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent"
          >
            <option>Prospecto</option>
            <option>Activo</option>
            <option>Inactivo</option>
          </select>
          <button type="submit" className="w-full h-11 rounded-xl bg-brand text-white font-semibold">
            Guardar cliente
          </button>
        </form>
      </Modal>
    </div>
  );
}
