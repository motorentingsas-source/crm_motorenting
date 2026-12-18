'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import RoleGuard from '@/auth/roleGuard';
import { Roles } from '@/config/roles';
import useDistributors from '@/lib/api/hooks/useDistributors';
import DistributorForm from '@/components/dashboard/form/distributorForm';
import AlertModal from '@/components/dashboard/modals/alertModal';

export default function EditDistributor() {
  const { getDistributorById, updateDistributor, loading } = useDistributors();
  const { id } = useParams();
  const [distributor, setDistributor] = useState(null);
  const [alert, setAlert] = useState({ type: '', message: '', url: '' });

  const fetchDistributor = useCallback(async () => {
    try {
      const { data } = await getDistributorById(Number(id));
      setDistributor(data);
    } catch (err) {
      setAlert({
        type: 'warning',
        message: err.message || 'No se pudo cargar el distribuidor',
        url: '/CRM/dashboard/distributors',
      });
    }
  }, [getDistributorById, id]);

  useEffect(() => {
    if (id) fetchDistributor();
  }, [id, fetchDistributor]);

  return (
    <RoleGuard allowedRoles={[Roles.SUPER_ADMIN]}>
      {distributor ? (
        <DistributorForm
          mode="edit"
          loading={loading}
          initialData={{ name: distributor.name, isActive: distributor.isActive }}
          onSubmit={(data) => updateDistributor(Number(id), data)}
        />
      ) : (
        <AlertModal
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert({ type: '', message: '', url: '' })}
          url={alert.url}
        />
      )}
    </RoleGuard>
  );
}
