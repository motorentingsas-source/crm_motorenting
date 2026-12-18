'use client';

import { useCallback, useEffect, useState } from 'react';
import { PlusIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import RoleGuard from '@/auth/roleGuard';
import LoadingOverlay from '@/components/ui/LoadingOverlay';
import AlertModal from '@/components/dashboard/modals/alertModal';
import { Roles } from '@/config/roles';
import useDistributors from '@/lib/api/hooks/useDistributors';
import { formatEnumText } from '@/lib/api/utils/utils';

export default function Distributors() {
  const { getDistributors, deleteDistributor, updateDistributor, loading } =
    useDistributors();

  const [distributors, setDistributors] = useState([]);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [confirm, setConfirm] = useState(null); // distribuidor a desactivar

  const fetchDistributors = useCallback(async () => {
    try {
      const res = await getDistributors();
      setDistributors(res?.data || []);
    } catch (err) {
      setAlert({ type: 'error', message: err.message });
    }
  }, [getDistributors]);

  useEffect(() => {
    fetchDistributors();
  }, [fetchDistributors]);

  const handleDeactivate = async () => {
    const target = confirm;
    setConfirm(null);
    try {
      const res = await deleteDistributor(target.id);
      setAlert({ type: 'success', message: res?.message || 'Distribuidor desactivado.' });
      fetchDistributors();
    } catch (err) {
      setAlert({ type: 'error', message: err.message });
    }
  };

  const handleActivate = async (dist) => {
    try {
      await updateDistributor(dist.id, { isActive: true });
      setAlert({ type: 'success', message: 'Distribuidor activado.' });
      fetchDistributors();
    } catch (err) {
      setAlert({ type: 'error', message: err.message });
    }
  };

  return (
    <RoleGuard allowedRoles={[Roles.SUPER_ADMIN]}>
      <div className="w-full p-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
            Distribuidores
          </h1>

          <Link
            href="/CRM/dashboard/distributors/new"
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            <PlusIcon className="w-4 h-4" />
            Agregar distribuidor
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow relative overflow-hidden">
          <LoadingOverlay show={loading} text="Cargando distribuidores..." />

          <div className="relative overflow-x-auto scroll-dark">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">N.º de clientes</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {distributors.length === 0 && !loading && (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-center text-gray-400">
                      No hay distribuidores registrados.
                    </td>
                  </tr>
                )}

                {distributors.map((dist) => (
                  <tr key={dist.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {formatEnumText(dist.name, 'uppercase') || dist.name}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          dist.isActive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-200 text-gray-600'
                        }`}
                      >
                        {dist.isActive ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {dist.customersCount ?? 0}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/CRM/dashboard/distributors/edit/${dist.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-100 transition"
                        >
                          <PencilSquareIcon className="w-4 h-4" />
                          Editar
                        </Link>

                        {dist.isActive ? (
                          <button
                            onClick={() => setConfirm(dist)}
                            className="inline-flex items-center rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 transition cursor-pointer"
                          >
                            Desactivar
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivate(dist)}
                            className="inline-flex items-center rounded-lg border border-green-200 px-3 py-1.5 text-xs text-green-700 hover:bg-green-50 transition cursor-pointer"
                          >
                            Activar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Confirmación de desactivación */}
      {confirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Desactivar distribuidor
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              ¿Seguro que deseas desactivar{' '}
              <strong>{formatEnumText(confirm.name, 'uppercase') || confirm.name}</strong>?
              Dejará de aparecer en los selectores, pero se conservará en los{' '}
              {confirm.customersCount ?? 0} cliente(s) que ya lo tienen.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setConfirm(null)}
                className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-100 transition cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeactivate}
                className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm hover:bg-red-700 transition cursor-pointer"
              >
                Desactivar
              </button>
            </div>
          </div>
        </div>
      )}

      <AlertModal
        type={alert.type}
        message={alert.message}
        onClose={() => setAlert({ type: '', message: '' })}
      />
    </RoleGuard>
  );
}
