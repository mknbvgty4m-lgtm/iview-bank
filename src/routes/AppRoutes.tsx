import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const Customer360Page = lazy(() => import('../features/customer360/pages/Customer360Page'));

export const AppRoutes = () => (
  <Suspense fallback={<div>Loading page...</div>}>
    <Routes>
      <Route path="/" element={<Navigate to="/customer-360" replace />} />
      <Route path="/customer-360" element={<Customer360Page />} />
      <Route path="*" element={<Navigate to="/customer-360" replace />} />
    </Routes>
  </Suspense>
);
