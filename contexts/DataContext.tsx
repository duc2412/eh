'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { InteriorStyle, ArchitectureType, CompanyInfo, ProjectCategory } from '@/types';
import { getInteriorStyles, getArchitectureTypes, getCompanyInfo, getProjectCategories } from '@/lib/client-data-service';

interface DataContextType {
  interiorStyles: InteriorStyle[];
  architectureTypes: ArchitectureType[];
  companyInfo: CompanyInfo | null;
  projectCategories: ProjectCategory[];
  loading: boolean;
  error: string | null;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DataContextType>({
    interiorStyles: [],
    architectureTypes: [],
    companyInfo: null,
    projectCategories: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      try {
        const [styles, types, info, categories] = await Promise.all([
          getInteriorStyles(),
          getArchitectureTypes(),
          getCompanyInfo(),
          getProjectCategories(),
        ]);

        if (mounted) {
          setData({
            interiorStyles: styles,
            architectureTypes: types,
            companyInfo: info,
            projectCategories: categories,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (mounted) {
          setData(prev => ({
            ...prev,
            loading: false,
            error: err instanceof Error ? err.message : 'Failed to load data',
          }));
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
