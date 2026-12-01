import { useContext } from 'react';
import { AppContext, SectionContext } from '../context/contextObject';

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useSection() {
  const ctx = useContext(SectionContext);
  if (!ctx) throw new Error('useSection must be used within AppProvider');
  return ctx;
}
