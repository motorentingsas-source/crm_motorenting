'use client';

import RoleGuard from '@/auth/roleGuard';
import { Roles } from '@/config/roles';
import useDistributors from '@/lib/api/hooks/useDistributors';
import DistributorForm from '@/components/dashboard/form/distributorForm';

export default function NewDistributor() {
  const { createDistributor, loading } = useDistributors();

  return (
    <RoleGuard allowedRoles={[Roles.SUPER_ADMIN]}>
      <DistributorForm
        mode="create"
        loading={loading}
        initialData={{ name: '', isActive: true }}
        onSubmit={(data) => createDistributor(data)}
      />
    </RoleGuard>
  );
}
