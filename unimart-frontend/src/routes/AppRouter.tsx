import { createBrowserRouter } from 'react-router-dom';
import React, { Suspense } from 'react';
import { ProtectedRoute } from './ProtectedRoute';

const ListingsPage = React.lazy(() => import('../features/listings/pages/ListingsPage'));
const ListingDetailsPage = React.lazy(() => import('../features/listings/pages/ListingDetailsPage'));
const ListingFormPage = React.lazy(() => import('../features/listings/pages/ListingFormPage'));
const OrderReviewPage = React.lazy(() => import('../features/reviews/pages/OrderReviewPage'));
const LoginPage = React.lazy(() => import('../features/auth/pages/LoginPage'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <ListingsPage />
      </Suspense>
    ),
  },
  {
    path: '/listings/new',
    element: (
      <ProtectedRoute>
        <Suspense fallback={<div>Loading...</div>}>
          <ListingFormPage />
        </Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: '/listings/:id',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <ListingDetailsPage />
      </Suspense>
    ),
  },
  {
    path: '/listings/:id/edit',
    element: (
      <ProtectedRoute>
        <Suspense fallback={<div>Loading...</div>}>
          <ListingFormPage />
        </Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: '/my/listings',
    element: (
      <ProtectedRoute>
        <Suspense fallback={<div>Loading...</div>}>
          <ListingsPage /> {/* Simplification for lab scope */}
        </Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: '/orders/:orderId/review',
    element: (
      <ProtectedRoute>
        <Suspense fallback={<div>Loading...</div>}>
          <OrderReviewPage />
        </Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: '/login',
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        <LoginPage />
      </Suspense>
    ),
  },
]);
