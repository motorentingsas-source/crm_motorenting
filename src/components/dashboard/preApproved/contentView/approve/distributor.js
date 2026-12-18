'use client';

import { useEffect, useState } from 'react';
import { DISTRIBUTORS_LIST } from '@/lib/api/listData/distributors';
import { getActiveDistributors } from '@/lib/api/distributors';
import { formatEnumText } from '@/lib/api/utils/utils';

export default function Distributor({ distributor, errors, setDistributor }) {
  // Lista base estática como respaldo; se reemplaza por el catálogo activo
  // en cuanto responde la API.
  const [options, setOptions] = useState(DISTRIBUTORS_LIST);

  useEffect(() => {
    let active = true;
    getActiveDistributors()
      .then((res) => {
        const names = (res?.data || []).map((d) => d.name);
        if (active && names.length) setOptions(names);
      })
      .catch(() => {
        // Si falla la API, se mantiene la lista estática de respaldo.
      });
    return () => {
      active = false;
    };
  }, []);

  // Garantiza que el valor ya guardado siga visible aunque el distribuidor
  // haya sido desactivado (no se pierde la selección del cliente).
  const finalOptions =
    distributor && !options.includes(distributor)
      ? [distributor, ...options]
      : options;

  return (
    <section>
      <h2 className="text-lg font-semibold mb-2">Distribuidor</h2>
      <select
        value={distributor}
        onChange={(e) => setDistributor(e.target.value)}
        className={`w-full px-4 py-2 rounded-xl border text-sm shadow-sm
                focus:outline-none focus:ring-2 transition ${
                  errors.distributor
                    ? 'border-red-500 focus:ring-red-400'
                    : 'border-gray-200 focus:ring-orange-500 focus:border-orange-500'
                }`}
      >
        <option value="">Seleccione un distribuidor</option>
        {finalOptions.map((d) => (
          <option key={d} value={d}>
            {formatEnumText(d, 'uppercase')}
          </option>
        ))}
      </select>
    </section>
  );
}
