'use client';

import { useCallback, useState } from 'react';
import {
  getDistributors,
  getActiveDistributors,
  getDistributorById,
  createDistributor,
  updateDistributor,
  deleteDistributor,
} from '../distributors';

export default function useDistributors() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const wrap = useCallback(async (fn, ...args) => {
    setLoading(true);
    setError(null);
    try {
      return await fn(...args);
    } catch (err) {
      setError(err.message || 'Error en operación');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getDistributors: useCallback((params) => wrap(getDistributors, params), [wrap]),
    getActiveDistributors: useCallback(() => wrap(getActiveDistributors), [wrap]),
    getDistributorById: useCallback((id) => wrap(getDistributorById, id), [wrap]),
    createDistributor: useCallback((dto) => wrap(createDistributor, dto), [wrap]),
    updateDistributor: useCallback(
      (id, dto) => wrap(updateDistributor, id, dto),
      [wrap]
    ),
    deleteDistributor: useCallback((id) => wrap(deleteDistributor, id), [wrap]),
    loading,
    error,
  };
}
