'use client';

import { useEffect, useState } from 'react';
import BtnClean from '@/components/dashboard/buttons/clear';
import BtnSave from '@/components/dashboard/buttons/save';
import BtnReturn from '@/components/dashboard/buttons/return';
import AlertModal from '@/components/dashboard/modals/alertModal';

export default function DistributorForm({
  initialData,
  onSubmit,
  loading,
  mode = 'create',
}) {
  const [formData, setFormData] = useState({ name: '', isActive: true });
  const [alert, setAlert] = useState({ type: '', message: '', url: '' });

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'isActive' ? value === 'true' : value,
    }));
  };

  const handleReset = () => setFormData(initialData || { name: '', isActive: true });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = (formData.name || '').trim();
    if (!name) {
      setAlert({ type: 'error', message: 'El nombre es obligatorio.' });
      return;
    }

    try {
      await onSubmit({ name, isActive: formData.isActive ?? true });
      setAlert({
        type: 'success',
        message:
          mode === 'create'
            ? 'Distribuidor creado correctamente.'
            : 'Distribuidor actualizado correctamente.',
        url: '/CRM/dashboard/distributors',
      });
    } catch (err) {
      setAlert({
        type: 'error',
        message: err.message || 'Error al guardar el distribuidor.',
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8 mt-6 border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">
        {mode === 'create' ? 'Crear Distribuidor Nuevo' : 'Editar Distribuidor'}
      </h2>

      <p className="text-sm text-gray-500 mb-6">
        {mode === 'create'
          ? 'Registre un nuevo distribuidor para poder asignarlo a los clientes.'
          : 'Actualice el nombre o el estado del distribuidor. Al renombrarlo, el cambio se aplica también a los clientes que ya lo tenían.'}
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label
              htmlFor="name"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Nombre
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name || ''}
              onChange={handleChange}
              placeholder="Ej: DIGIMOTOS_SAS"
              className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm shadow-sm
                focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              required
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="isActive"
              className="text-sm font-medium text-gray-700 mb-1"
            >
              Estado
            </label>
            <select
              id="isActive"
              name="isActive"
              value={String(formData.isActive ?? true)}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm shadow-sm
                focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
            >
              <option value="true">ACTIVO</option>
              <option value="false">INACTIVO</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end mt-6 gap-3">
          <BtnReturn route="/CRM/dashboard/distributors" />
          {mode === 'create' && <BtnClean handleReset={handleReset} />}
          <BtnSave disabled={loading} />
        </div>
      </form>

      <AlertModal
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: '', message: '', url: '' })}
        url={alert.url}
      />
    </div>
  );
}
