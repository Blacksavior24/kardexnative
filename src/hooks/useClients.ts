import { useCallback, useEffect, useState } from 'react';
import type { Client, ClientFilters, CreateClientDto } from '../types/client';
import { listClients, createClient } from '../api/clients.api';
import { unwrap } from '../api/client';

export function useClients(filters?: ClientFilters) {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await listClients(filters);
      setClients(unwrap(result));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar clientes');
    } finally {
      setLoading(false);
    }
  }, [filters?.search]);

  useEffect(() => {
    reload();
  }, [reload]);

  const addClient = useCallback(
    async (dto: CreateClientDto) => {
      const result = await createClient(dto);
      const created = unwrap(result);
      await reload();
      return created;
    },
    [reload],
  );

  return { clients, loading, error, reload, addClient };
}
