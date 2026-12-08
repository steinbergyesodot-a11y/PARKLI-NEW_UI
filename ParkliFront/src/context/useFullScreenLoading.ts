import { useEffect } from 'react';
import { useLoading } from './LoadingContext';

/** Shows the full-screen loading overlay while `active` is true. */
export const useFullScreenLoading = (active: boolean, message?: string) => {
  const { showLoading, hideLoading } = useLoading();

  useEffect(() => {
    if (!active) return;
    showLoading(message);
    return hideLoading;
  }, [active, message, showLoading, hideLoading]);
};
