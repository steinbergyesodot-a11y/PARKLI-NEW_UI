import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { LoadingIndicator } from '../components/primitives/LoadingIndicator';

interface LoadingContextType {
  isLoading: boolean;
  showLoading: (message?: string) => void;
  hideLoading: () => void;
}

const LoadingContext = createContext<LoadingContextType | null>(null);

export const LoadingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [message, setMessage] = useState<string | null>(null);
  const isLoading = message !== null;

  const showLoading = useCallback((text: string = 'Loading…') => {
    setMessage(text);
  }, []);

  const hideLoading = useCallback(() => {
    setMessage(null);
  }, []);

  return (
    <LoadingContext.Provider value={{ isLoading, showLoading, hideLoading }}>
      {children}

      {isLoading && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-surface-base">
          <LoadingIndicator variant="page" message={message} />
        </div>
      )}
    </LoadingContext.Provider>
  );
};

export const useLoading = (): LoadingContextType => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};
