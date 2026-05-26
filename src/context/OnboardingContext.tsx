import React, { createContext, useContext, useMemo, useState } from 'react';
import type {
  OnboardingCategoryDraft,
  OnboardingProductDraft,
  OnboardingClientDraft,
  OnboardingSupplierDraft,
} from '../types/onboarding';
import { generateId } from '../utils/format';

interface OnboardingContextValue {
  categories: OnboardingCategoryDraft[];
  products: OnboardingProductDraft[];
  clients: OnboardingClientDraft[];
  suppliers: OnboardingSupplierDraft[];
  addCategory: (nombre: string) => void;
  removeCategory: (tempId: string) => void;
  addProduct: (product: Omit<OnboardingProductDraft, 'tempId'>) => void;
  removeProduct: (tempId: string) => void;
  addClient: (client: Omit<OnboardingClientDraft, 'tempId'>) => void;
  removeClient: (tempId: string) => void;
  addSupplier: (supplier: Omit<OnboardingSupplierDraft, 'tempId'>) => void;
  removeSupplier: (tempId: string) => void;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<OnboardingCategoryDraft[]>([]);
  const [products, setProducts] = useState<OnboardingProductDraft[]>([]);
  const [clients, setClients] = useState<OnboardingClientDraft[]>([]);
  const [suppliers, setSuppliers] = useState<OnboardingSupplierDraft[]>([]);

  const value = useMemo(
    () => ({
      categories,
      products,
      clients,
      suppliers,
      addCategory: (nombre: string) => {
        setCategories(prev => [
          ...prev,
          { tempId: generateId(), nombre: nombre.trim() },
        ]);
      },
      removeCategory: (tempId: string) => {
        setCategories(prev => prev.filter(c => c.tempId !== tempId));
        setProducts(prev =>
          prev.map(p =>
            p.categoryTempId === tempId ? { ...p, categoryTempId: undefined } : p,
          ),
        );
      },
      addProduct: (product: Omit<OnboardingProductDraft, 'tempId'>) => {
        setProducts(prev => [...prev, { ...product, tempId: generateId() }]);
      },
      removeProduct: (tempId: string) => {
        setProducts(prev => prev.filter(p => p.tempId !== tempId));
      },
      addClient: (client: Omit<OnboardingClientDraft, 'tempId'>) => {
        setClients(prev => [...prev, { ...client, tempId: generateId() }]);
      },
      removeClient: (tempId: string) => {
        setClients(prev => prev.filter(c => c.tempId !== tempId));
      },
      addSupplier: (supplier: Omit<OnboardingSupplierDraft, 'tempId'>) => {
        setSuppliers(prev => [...prev, { ...supplier, tempId: generateId() }]);
      },
      removeSupplier: (tempId: string) => {
        setSuppliers(prev => prev.filter(s => s.tempId !== tempId));
      },
    }),
    [categories, products, clients, suppliers],
  );

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  );
}

export function useOnboardingDraft() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboardingDraft requiere OnboardingProvider');
  }
  return ctx;
}
