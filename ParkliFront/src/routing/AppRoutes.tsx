import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router';
import { ROUTE_REGISTRY } from './registry';
import { useFullScreenLoading } from '../context/useFullScreenLoading';
// import { useAuth } from '../hooks/useAuth';

const RouteLoading: React.FC = () => {
  useFullScreenLoading(true);
  return null;
};

export const AppRoutes: React.FC = () => {

  // const { isAuthenticated } = useAuth();
  
  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes>
        {Object.entries(ROUTE_REGISTRY).map(([key, config]) => {
          const Component = config.component;
          
          return (
            <Route
              key={key}
              path={config.path}
              element={<Component />}
            />
          );
        })}
      </Routes>
    </Suspense>
  );
};