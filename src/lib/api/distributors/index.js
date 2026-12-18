// @/lib/api/distributors
import apiFetch from '../auth/client';

/** Listado completo (incluye inactivos y nº de clientes). Solo SUPER_ADMIN. */
export async function getDistributors(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.set(key, String(value));
    }
  });
  const qs = query.toString();
  return apiFetch(`/distributors${qs ? `?${qs}` : ''}`);
}

/** Distribuidores activos para los selectores del CRM. */
export async function getActiveDistributors() {
  return apiFetch('/distributors/active');
}

export async function getDistributorById(id) {
  return apiFetch(`/distributors/${id}`);
}

export async function createDistributor(dto) {
  return apiFetch('/distributors', {
    method: 'POST',
    body: JSON.stringify(dto),
  });
}

export async function updateDistributor(id, dto) {
  const { id: _id, createdAt, updatedAt, customersCount, ...clean } = dto;
  return apiFetch(`/distributors/${id}`, {
    method: 'PUT',
    body: JSON.stringify(clean),
  });
}

/** Borrado lógico (desactivar). */
export async function deleteDistributor(id) {
  return apiFetch(`/distributors/${id}`, { method: 'DELETE' });
}
